import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { 
  ArrowLeft, 
  Copy, 
  Download, 
  RefreshCw, 
  Wand2, 
  FileText, 
  CheckCircle, 
  Building, 
  MapPin,
  Sparkles
} from 'lucide-react';

interface CoverLetterGeneratorProps {
  user: {
    id: string;
    email: string;
    name: string;
    isPremium: boolean;
  };
  job: {
    id: string;
    title: string;
    company: string;
    location: string;
    description: string;
    requirements: string[];
  };
  onNavigate: (screen: 'jobs') => void;
}

export function CoverLetterGenerator({ user, job, onNavigate }: CoverLetterGeneratorProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');
  const [hasGenerated, setHasGenerated] = useState(false);
  const [copied, setCopied] = useState(false);

  const generateCoverLetter = () => {
    setIsGenerating(true);
    
    // Simulation de la génération IA
    setTimeout(() => {
      const generatedLetter = `Objet : Candidature pour le poste de ${job.title}

Madame, Monsieur,

Je me permets de vous adresser ma candidature pour le poste de ${job.title} au sein de ${job.company}.

Fort de mon expérience en développement web et de ma maîtrise des technologies React, TypeScript et Node.js, je suis convaincu que mon profil correspond parfaitement aux exigences de votre offre.

Mes compétences techniques incluent :
• Développement d'applications React avec TypeScript
• Architecture et optimisation de performance
• Travail en équipe agile et méthodologie Scrum
• Maîtrise de Git et des outils de CI/CD

Ce qui m'attire particulièrement chez ${job.company}, c'est votre approche innovante et votre positionnement sur le marché. Je serais ravi de contribuer à vos projets et d'apporter ma créativité pour développer des solutions techniques de qualité.

Ma capacité d'adaptation, mon esprit d'équipe et ma passion pour les nouvelles technologies font de moi un candidat motivé pour rejoindre votre équipe à ${job.location}.

Je reste à votre disposition pour un entretien afin de vous présenter plus en détail mon parcours et mes motivations.

Dans l'attente de votre retour, je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées.

${user.name}`;

      setCoverLetter(generatedLetter);
      setHasGenerated(true);
      setIsGenerating(false);
    }, 2500);
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(coverLetter);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Erreur lors de la copie:', err);
    }
  };

  const downloadAsText = () => {
    const element = document.createElement('a');
    const file = new Blob([coverLetter], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `Lettre_motivation_${job.company}_${job.title.replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const regenerateLetter = () => {
    setCoverLetter('');
    setHasGenerated(false);
    generateCoverLetter();
  };

  return (
    <div className="min-h-screen bg-secondary/20 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <Button 
            variant="ghost" 
            onClick={() => onNavigate('jobs')}
            className="mb-4 flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour aux offres
          </Button>
          
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">
                Génération de Lettre de Motivation
              </h1>
              <p className="text-muted-foreground">
                Lettre personnalisée générée par IA pour votre candidature
              </p>
            </div>
            <Badge className="bg-accent/10 text-accent border-accent/20">
              <Sparkles className="h-3 w-3 mr-1" />
              IA Personnalisée
            </Badge>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Job Info Sidebar */}
          <div className="lg:order-2">
            <Card className="sticky top-8">
              <CardHeader>
                <CardTitle className="text-lg">Détails de l'offre</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold text-foreground">{job.title}</h4>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                    <Building className="h-4 w-4" />
                    <span>{job.company}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                    <MapPin className="h-4 w-4" />
                    <span>{job.location}</span>
                  </div>
                </div>

                <Separator />

                <div>
                  <h5 className="font-medium text-sm mb-2">Compétences requises</h5>
                  <div className="flex flex-wrap gap-2">
                    {job.requirements.map((req, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {req}
                      </Badge>
                    ))}
                  </div>
                </div>

                <Separator />

                <div>
                  <h5 className="font-medium text-sm mb-2">Description</h5>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {job.description}
                  </p>
                </div>

                {!hasGenerated && (
                  <div className="pt-4">
                    <Button 
                      onClick={generateCoverLetter}
                      disabled={isGenerating}
                      className="w-full"
                    >
                      {isGenerating ? (
                        <>
                          <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                          Génération en cours...
                        </>
                      ) : (
                        <>
                          <Wand2 className="h-4 w-4 mr-2" />
                          Générer la lettre
                        </>
                      )}
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 lg:order-1">
            {!hasGenerated && !isGenerating ? (
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center py-16">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                      <FileText className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-4">
                      Prêt à générer votre lettre de motivation ?
                    </h3>
                    <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                      Notre IA va créer une lettre personnalisée basée sur votre profil CV et les exigences de cette offre d'emploi.
                    </p>
                    <div className="space-y-4">
                      <div className="flex items-center gap-3 text-sm text-muted-foreground max-w-sm mx-auto">
                        <CheckCircle className="h-4 w-4 text-accent flex-shrink-0" />
                        <span>Analyse de votre profil CV</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm text-muted-foreground max-w-sm mx-auto">
                        <CheckCircle className="h-4 w-4 text-accent flex-shrink-0" />
                        <span>Correspondance avec l'offre d'emploi</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm text-muted-foreground max-w-sm mx-auto">
                        <CheckCircle className="h-4 w-4 text-accent flex-shrink-0" />
                        <span>Personnalisation du contenu</span>
                      </div>
                    </div>
                    <Button 
                      onClick={generateCoverLetter}
                      size="lg"
                      className="mt-8"
                    >
                      <Wand2 className="h-5 w-5 mr-2" />
                      Commencer la génération
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ) : isGenerating ? (
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center py-16">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
                      <Wand2 className="h-8 w-8 text-primary animate-spin" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-4">
                      Génération en cours...
                    </h3>
                    <p className="text-muted-foreground mb-8">
                      Notre IA analyse votre profil et personnalise votre lettre de motivation
                    </p>
                    <div className="space-y-3 max-w-xs mx-auto">
                      <div className="flex items-center gap-3 text-sm">
                        <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
                        <span className="text-muted-foreground">Analyse des compétences...</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <div className="w-2 h-2 bg-accent rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
                        <span className="text-muted-foreground">Rédaction du contenu...</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <div className="w-2 h-2 bg-accent rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
                        <span className="text-muted-foreground">Personnalisation finale...</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="h-5 w-5 text-accent" />
                      Lettre de Motivation Générée
                    </CardTitle>
                    <div className="flex items-center gap-2">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={regenerateLetter}
                      >
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Régénérer
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={copyToClipboard}
                      >
                        {copied ? (
                          <>
                            <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
                            Copié !
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4 mr-2" />
                            Copier
                          </>
                        )}
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={downloadAsText}
                      >
                        <Download className="h-4 w-4 mr-2" />
                        Télécharger
                      </Button>
                    </div>
                  </div>
                  <CardDescription>
                    Vous pouvez modifier le texte ci-dessous avant de l'utiliser
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Textarea
                    value={coverLetter}
                    onChange={(e) => setCoverLetter(e.target.value)}
                    className="min-h-[500px] font-mono text-sm leading-relaxed"
                    placeholder="Votre lettre de motivation apparaîtra ici..."
                  />
                  
                  <div className="flex flex-col sm:flex-row gap-4 mt-6">
                    <Button onClick={copyToClipboard} className="flex items-center gap-2">
                      {copied ? (
                        <>
                          <CheckCircle className="h-4 w-4 text-green-600" />
                          Copié dans le presse-papiers !
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          Copier le texte
                        </>
                      )}
                    </Button>
                    <Button variant="outline" onClick={downloadAsText} className="flex items-center gap-2">
                      <Download className="h-4 w-4" />
                      Télécharger en .txt
                    </Button>
                    <Button variant="outline" onClick={regenerateLetter} className="flex items-center gap-2">
                      <RefreshCw className="h-4 w-4" />
                      Générer une nouvelle version
                    </Button>
                  </div>

                  <div className="mt-6 p-4 bg-accent/5 rounded-lg border border-accent/20">
                    <div className="flex items-start gap-3">
                      <Sparkles className="h-5 w-5 text-accent mt-0.5" />
                      <div>
                        <h4 className="font-medium text-accent mb-1">Conseils pour votre candidature</h4>
                        <ul className="text-sm text-muted-foreground space-y-1">
                          <li>• Relisez et personnalisez davantage si nécessaire</li>
                          <li>• Adaptez le ton à la culture de l'entreprise</li>
                          <li>• Vérifiez l'orthographe avant l'envoi</li>
                          <li>• Ajoutez vos coordonnées complètes</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Usage Limit for Free Users */}
        {!user.isPremium && hasGenerated && (
          <Card className="mt-8 border-orange-200 bg-orange-50">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                  <FileText className="h-6 w-6 text-orange-600" />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-orange-800">Limite d'utilisation gratuite</h4>
                  <p className="text-sm text-orange-600 mt-1">
                    Vous avez utilisé votre génération gratuite du mois. 
                    Passez à Premium pour des générations illimitées.
                  </p>
                </div>
                <Button variant="outline" className="border-orange-300 text-orange-700 hover:bg-orange-100">
                  Passer à Premium
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}