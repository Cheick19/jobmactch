import { useState, useRef } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Separator } from './ui/separator';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  Upload, 
  FileText, 
  Brain, 
  TrendingUp, 
  Star, 
  CheckCircle, 
  AlertCircle, 
  FileUp,
  Download,
  Briefcase,
  Target,
  Zap
} from 'lucide-react';

interface DashboardProps {
  user: {
    id: string;
    email: string;
    name: string;
    isPremium: boolean;
  };
  onNavigate: (screen: 'jobs' | 'pricing') => void;
}

export function Dashboard({ user, onNavigate }: DashboardProps) {
  const [hasUploadedCV, setHasUploadedCV] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (files: FileList | null) => {
    if (files && files.length > 0) {
      const file = files[0];
      if (file.type === 'application/pdf' || 
          file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
        setIsAnalyzing(true);
        
        // Simulation de l'analyse
        setTimeout(() => {
          setIsAnalyzing(false);
          setHasUploadedCV(true);
        }, 3000);
      } else {
        alert('Veuillez uploader un fichier PDF ou DOCX');
      }
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    handleFileUpload(e.dataTransfer.files);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  // Données mockées pour l'analyse
  const analysisData = {
    score: 85,
    skills: [
      { name: 'React', level: 90, category: 'Frontend' },
      { name: 'TypeScript', level: 85, category: 'Frontend' },
      { name: 'Node.js', level: 75, category: 'Backend' },
      { name: 'Git', level: 80, category: 'Outils' },
      { name: 'Scrum', level: 70, category: 'Méthodologie' }
    ],
    recommendations: [
      { 
        type: 'improvement', 
        title: 'Ajout de mots-clés techniques',
        description: 'Votre CV manque de mots-clés spécifiques au développement web moderne'
      },
      { 
        type: 'strength', 
        title: 'Expérience bien structurée',
        description: 'Vos expériences professionnelles sont clairement présentées'
      },
      { 
        type: 'improvement', 
        title: 'Section projets personnels',
        description: 'Ajoutez une section dédiée à vos projets GitHub et réalisations'
      }
    ],
    jobMatches: 12,
    responseRate: 68
  };

  const stats = [
    {
      title: 'Score Global',
      value: hasUploadedCV ? analysisData.score : 0,
      maxValue: 100,
      icon: <Brain className="h-5 w-5" />,
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
    {
      title: 'Offres Compatibles',
      value: hasUploadedCV ? analysisData.jobMatches : 0,
      maxValue: 20,
      icon: <Briefcase className="h-5 w-5" />,
      color: 'text-accent',
      bgColor: 'bg-accent/10'
    },
    {
      title: 'Taux de Réponse',
      value: hasUploadedCV ? analysisData.responseRate : 0,
      maxValue: 100,
      icon: <TrendingUp className="h-5 w-5" />,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    }
  ];

  return (
    <div className="min-h-screen bg-secondary/20 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">
            Bonjour, {user.name} 👋
          </h1>
          <p className="text-muted-foreground mt-2">
            {hasUploadedCV 
              ? "Voici l'analyse de votre CV et vos opportunités d'amélioration"
              : "Commencez par uploader votre CV pour obtenir une analyse personnalisée"
            }
          </p>
        </div>

        {!hasUploadedCV && !isAnalyzing && (
          <div className="mb-8">
            <Card className="border-2 border-dashed border-primary/20 bg-primary/5">
              <CardContent className="pt-6">
                <div
                  className={`relative rounded-lg border-2 border-dashed p-8 text-center transition-colors ${
                    isDragging
                      ? 'border-primary bg-primary/10'
                      : 'border-muted-foreground/25 hover:border-primary hover:bg-primary/5'
                  }`}
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                >
                  <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                    <FileUp className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    Uploadez votre CV
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Glissez-déposez votre CV ou cliquez pour sélectionner un fichier
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <Button
                      onClick={() => fileInputRef.current?.click()}
                      className="flex items-center gap-2"
                    >
                      <Upload className="h-4 w-4" />
                      Sélectionner un fichier
                    </Button>
                    <div className="text-sm text-muted-foreground">
                      Formats supportés: PDF, DOCX (max 5MB)
                    </div>
                  </div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,.docx"
                    onChange={(e) => handleFileUpload(e.target.files)}
                    className="hidden"
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {isAnalyzing && (
          <div className="mb-8">
            <Card>
              <CardContent className="pt-6">
                <div className="text-center py-8">
                  <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4 animate-pulse">
                    <Brain className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Analyse en cours...</h3>
                  <p className="text-muted-foreground mb-4">
                    Notre IA analyse votre CV pour identifier vos compétences et opportunités
                  </p>
                  <Progress value={66} className="max-w-md mx-auto" />
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      {stat.title}
                    </p>
                    <p className="text-2xl font-bold text-foreground">
                      {stat.value}{stat.maxValue === 100 ? '%' : ''}
                    </p>
                  </div>
                  <div className={`p-3 rounded-full ${stat.bgColor} ${stat.color}`}>
                    {stat.icon}
                  </div>
                </div>
                {hasUploadedCV && (
                  <div className="mt-4">
                    <Progress 
                      value={(stat.value / stat.maxValue) * 100} 
                      className="h-2" 
                    />
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Profile Analysis */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-primary" />
                  Analyse de Profil
                </CardTitle>
                <CardDescription>
                  Résumé de vos compétences et recommandations d'amélioration
                </CardDescription>
              </CardHeader>
              <CardContent>
                {hasUploadedCV ? (
                  <div className="space-y-6">
                    {/* Score Global */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium">Score Global</h4>
                        <Badge variant="secondary" className="bg-primary/10 text-primary">
                          {analysisData.score}/100
                        </Badge>
                      </div>
                      <Progress value={analysisData.score} className="mb-2" />
                      <p className="text-sm text-muted-foreground">
                        Excellent profil ! Quelques ajustements peuvent encore améliorer votre score.
                      </p>
                    </div>

                    <Separator />

                    {/* Top Skills */}
                    <div>
                      <h4 className="font-medium mb-3">Compétences Principales</h4>
                      <div className="space-y-3">
                        {analysisData.skills.slice(0, 3).map((skill, index) => (
                          <div key={index}>
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-sm font-medium">{skill.name}</span>
                              <div className="flex items-center gap-2">
                                <Badge variant="outline" className="text-xs">
                                  {skill.category}
                                </Badge>
                                <span className="text-sm text-muted-foreground">
                                  {skill.level}%
                                </span>
                              </div>
                            </div>
                            <Progress value={skill.level} className="h-2" />
                          </div>
                        ))}
                      </div>
                    </div>

                    <Separator />

                    <div>
                      <Button 
                        className="w-full" 
                        onClick={() => alert('Fonctionnalité d\'amélioration CV à venir')}
                      >
                        <Zap className="h-4 w-4 mr-2" />
                        Améliorer mon CV
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                    <p className="text-muted-foreground">
                      Uploadez votre CV pour voir l'analyse détaillée
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Actions Rapides</CardTitle>
                <CardDescription>
                  Outils pour optimiser votre recherche d'emploi
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button 
                    variant="outline" 
                    className="w-full justify-start"
                    onClick={() => onNavigate('jobs')}
                  >
                    <Briefcase className="h-4 w-4 mr-3" />
                    <div className="text-left">
                      <div className="font-medium">Parcourir les offres</div>
                      <div className="text-xs text-muted-foreground">
                        {hasUploadedCV ? `${analysisData.jobMatches} offres compatibles` : 'Découvrir les opportunités'}
                      </div>
                    </div>
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    className="w-full justify-start"
                    onClick={() => alert('Fonctionnalité d\'export à venir')}
                  >
                    <Download className="h-4 w-4 mr-3" />
                    <div className="text-left">
                      <div className="font-medium">Exporter l'analyse</div>
                      <div className="text-xs text-muted-foreground">PDF détaillé</div>
                    </div>
                  </Button>
                  
                  {!user.isPremium && (
                    <Button 
                      variant="outline" 
                      className="w-full justify-start border-accent text-accent hover:bg-accent hover:text-white"
                      onClick={() => onNavigate('pricing')}
                    >
                      <Star className="h-4 w-4 mr-3" />
                      <div className="text-left">
                        <div className="font-medium">Passer à Premium</div>
                        <div className="text-xs opacity-75">Analyses illimitées + fonctionnalités avancées</div>
                      </div>
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recommendations */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-accent" />
                  Recommandations IA
                </CardTitle>
                <CardDescription>
                  Conseils personnalisés pour améliorer votre profil
                </CardDescription>
              </CardHeader>
              <CardContent>
                {hasUploadedCV ? (
                  <div className="space-y-4">
                    {analysisData.recommendations.map((rec, index) => (
                      <div key={index} className="border rounded-lg p-4">
                        <div className="flex items-start gap-3">
                          <div className={`mt-0.5 p-1 rounded-full ${
                            rec.type === 'improvement' 
                              ? 'bg-orange-100 text-orange-600' 
                              : 'bg-green-100 text-green-600'
                          }`}>
                            {rec.type === 'improvement' ? (
                              <AlertCircle className="h-4 w-4" />
                            ) : (
                              <CheckCircle className="h-4 w-4" />
                            )}
                          </div>
                          <div className="flex-1">
                            <h5 className="font-medium text-sm">{rec.title}</h5>
                            <p className="text-sm text-muted-foreground mt-1">
                              {rec.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Target className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                    <p className="text-muted-foreground">
                      L'analyse de votre CV révèlera des recommandations personnalisées
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Analytics Preview */}
            <Card>
              <CardHeader>
                <CardTitle>Aperçu Analytics</CardTitle>
                <CardDescription>
                  Visualisez vos performances de candidature
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="aspect-video bg-muted/30 rounded-lg flex items-center justify-center">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1748609160056-7b95f30041f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXNoYm9hcmQlMjBhbmFseXRpY3MlMjBjaGFydHN8ZW58MXx8fHwxNzU2NDUxNDMwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Analytics Preview"
                    className="rounded-lg object-cover opacity-60"
                    width={400}
                    height={200}
                  />
                </div>
                {hasUploadedCV ? (
                  <div className="mt-4 grid grid-cols-2 gap-4 text-center">
                    <div>
                      <p className="text-2xl font-bold text-primary">{analysisData.responseRate}%</p>
                      <p className="text-xs text-muted-foreground">Taux de réponse estimé</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-accent">{analysisData.jobMatches}</p>
                      <p className="text-xs text-muted-foreground">Offres compatibles</p>
                    </div>
                  </div>
                ) : (
                  <div className="mt-4 text-center">
                    <p className="text-sm text-muted-foreground">
                      Statistiques disponibles après analyse CV
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}