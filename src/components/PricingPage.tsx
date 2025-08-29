import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Switch } from './ui/switch';
import { Separator } from './ui/separator';
import { 
  CheckCircle, 
  Star, 
  Crown, 
  Zap, 
  Shield, 
  Headphones,
  FileText,
  Briefcase,
  Brain,
  Target,
  ArrowRight,
  Sparkles
} from 'lucide-react';

interface PricingPageProps {
  user?: {
    id: string;
    email: string;
    name: string;
    isPremium: boolean;
  } | null;
  onNavigate: (screen: 'auth' | 'dashboard') => void;
}

export function PricingPage({ user, onNavigate }: PricingPageProps) {
  const [isYearly, setIsYearly] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubscribe = async (plan: 'free' | 'premium') => {
    if (plan === 'free') {
      if (!user) {
        onNavigate('auth');
        return;
      }
      onNavigate('dashboard');
      return;
    }

    setIsProcessing(true);
    
    // Simulation du processus de paiement Stripe
    setTimeout(() => {
      alert('Redirection vers Stripe pour le paiement...\n\nEn production, ceci ouvrirait Stripe Checkout.');
      setIsProcessing(false);
    }, 2000);
  };

  const monthlyPrice = 19;
  const yearlyPrice = 190; // 2 mois gratuits
  const yearlyDiscount = Math.round((1 - yearlyPrice / (monthlyPrice * 12)) * 100);

  const freeFeatures = [
    { text: '1 analyse CV par mois', included: true },
    { text: 'Score de compatibilité de base', included: true },
    { text: '1 lettre de motivation gratuite', included: true },
    { text: 'Accès aux offres publiques', included: true },
    { text: 'Support par email', included: true },
    { text: 'Analyses CV illimitées', included: false },
    { text: 'Offres d\'emploi premium', included: false },
    { text: 'Lettres de motivation illimitées', included: false },
    { text: 'Score de compatibilité avancé', included: false },
    { text: 'Analytics détaillés', included: false },
    { text: 'Support prioritaire', included: false },
    { text: 'Suggestions d\'amélioration IA', included: false }
  ];

  const premiumFeatures = [
    { text: 'Analyses CV illimitées', included: true },
    { text: 'Score de compatibilité avancé', included: true },
    { text: 'Lettres de motivation illimitées', included: true },
    { text: 'Accès à toutes les offres premium', included: true },
    { text: 'Analytics et métriques détaillés', included: true },
    { text: 'Suggestions d\'amélioration IA', included: true },
    { text: 'Templates de CV optimisés', included: true },
    { text: 'Alertes d\'offres personnalisées', included: true },
    { text: 'Export PDF des analyses', included: true },
    { text: 'Support prioritaire 24/7', included: true },
    { text: 'Accès aux nouvelles fonctionnalités', included: true },
    { text: 'Coaching carrière mensuel', included: true }
  ];

  const testimonials = [
    {
      name: 'Sarah L.',
      role: 'Product Manager',
      content: 'Grâce à Premium, j\'ai trouvé mon poste idéal en 3 semaines. Les analyses IA sont précises !',
      rating: 5
    },
    {
      name: 'Marc D.',
      role: 'Développeur Senior',
      content: 'Les lettres de motivation générées m\'ont fait gagner des heures. Investissement rentabilisé dès la première candidature.',
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-accent/5">
      {/* Header */}
      <div className="bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold text-primary">CVAnalyzer</h1>
            <div className="flex items-center gap-4">
              {user ? (
                <Button variant="ghost" onClick={() => onNavigate('dashboard')}>
                  Retour au dashboard
                </Button>
              ) : (
                <Button variant="ghost" onClick={() => onNavigate('auth')}>
                  Se connecter
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-accent/10 text-accent border-accent/20">
            <Sparkles className="h-3 w-3 mr-1" />
            Tarification simple et transparente
          </Badge>
          <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Choisissez le plan qui vous convient
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Commencez gratuitement et passez à Premium quand vous êtes prêt à accélérer votre recherche d'emploi
          </p>

          {/* Annual/Monthly Toggle */}
          <div className="flex items-center justify-center gap-4 mb-12">
            <span className={`text-sm ${!isYearly ? 'font-medium text-foreground' : 'text-muted-foreground'}`}>
              Mensuel
            </span>
            <Switch
              checked={isYearly}
              onCheckedChange={setIsYearly}
              className="data-[state=checked]:bg-accent"
            />
            <span className={`text-sm ${isYearly ? 'font-medium text-foreground' : 'text-muted-foreground'}`}>
              Annuel
            </span>
            {isYearly && (
              <Badge className="bg-green-100 text-green-700">
                Économisez {yearlyDiscount}%
              </Badge>
            )}
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto mb-20">
          {/* Free Plan */}
          <Card className="border-2 border-border relative">
            <CardHeader className="text-center pb-8">
              <CardTitle className="text-2xl mb-2">Essai Gratuit</CardTitle>
              <CardDescription className="text-lg mb-6">
                Parfait pour découvrir CVAnalyzer
              </CardDescription>
              <div className="mb-6">
                <span className="text-5xl font-bold text-foreground">0€</span>
                <span className="text-muted-foreground text-lg">/mois</span>
              </div>
              <Button 
                size="lg" 
                variant="outline" 
                className="w-full"
                onClick={() => handleSubscribe('free')}
              >
                {user ? 'Plan actuel' : 'Commencer gratuitement'}
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <h4 className="font-medium text-sm text-muted-foreground uppercase tracking-wide">
                  Fonctionnalités incluses
                </h4>
                <ul className="space-y-3">
                  {freeFeatures.map((feature, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <div className={`flex-shrink-0 ${
                        feature.included 
                          ? 'text-accent' 
                          : 'text-muted-foreground opacity-40'
                      }`}>
                        <CheckCircle className="h-5 w-5" />
                      </div>
                      <span className={`text-sm ${
                        feature.included 
                          ? 'text-foreground' 
                          : 'text-muted-foreground line-through opacity-60'
                      }`}>
                        {feature.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Premium Plan */}
          <Card className="border-2 border-primary shadow-xl relative overflow-hidden">
            {/* Popular Badge */}
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-10">
              <Badge className="bg-accent text-white px-4 py-1">
                <Crown className="h-3 w-3 mr-1" />
                Le plus populaire
              </Badge>
            </div>
            
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5"></div>
            
            <CardHeader className="text-center pb-8 relative z-10">
              <CardTitle className="text-2xl mb-2 flex items-center justify-center gap-2">
                <Star className="h-6 w-6 text-accent" />
                Premium
              </CardTitle>
              <CardDescription className="text-lg mb-6">
                Pour les candidats sérieux qui veulent des résultats
              </CardDescription>
              <div className="mb-6">
                {isYearly ? (
                  <div>
                    <div className="text-sm text-muted-foreground line-through">
                      {monthlyPrice * 12}€/an
                    </div>
                    <span className="text-5xl font-bold text-foreground">{yearlyPrice}€</span>
                    <span className="text-muted-foreground text-lg">/an</span>
                    <div className="text-sm text-accent font-medium mt-1">
                      Soit {Math.round(yearlyPrice / 12)}€/mois
                    </div>
                  </div>
                ) : (
                  <div>
                    <span className="text-5xl font-bold text-foreground">{monthlyPrice}€</span>
                    <span className="text-muted-foreground text-lg">/mois</span>
                  </div>
                )}
              </div>
              <Button 
                size="lg" 
                className="w-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90"
                onClick={() => handleSubscribe('premium')}
                disabled={isProcessing}
              >
                {isProcessing ? (
                  'Redirection vers le paiement...'
                ) : (
                  <>
                    Passer à Premium
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </>
                )}
              </Button>
              <p className="text-xs text-muted-foreground mt-2">
                Annulation possible à tout moment
              </p>
            </CardHeader>
            <CardContent className="relative z-10">
              <div className="space-y-4">
                <h4 className="font-medium text-sm text-muted-foreground uppercase tracking-wide">
                  Tout du gratuit, plus :
                </h4>
                <ul className="space-y-3">
                  {premiumFeatures.map((feature, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                      <span className="text-sm text-foreground">{feature.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Feature Highlights */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">
            Pourquoi choisir CVAnalyzer Premium ?
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Brain className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4">IA Avancée</h3>
              <p className="text-muted-foreground">
                Analyses plus poussées et recommandations personnalisées pour optimiser votre profil
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Target className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Matching Précis</h3>
              <p className="text-muted-foreground">
                Accédez aux offres premium avec des scores de compatibilité ultra-précis
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Zap className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Gain de Temps</h3>
              <p className="text-muted-foreground">
                Lettres de motivation illimitées et automatisées pour toutes vos candidatures
              </p>
            </div>
          </div>
        </div>

        {/* Testimonials */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">
            Ce que disent nos utilisateurs Premium
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-0 shadow-lg">
                <CardContent className="pt-6">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                    ))}
                  </div>
                  <blockquote className="text-base mb-4 leading-relaxed">
                    "{testimonial.content}"
                  </blockquote>
                  <div>
                    <cite className="font-medium text-foreground">{testimonial.name}</cite>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">
            Questions fréquentes
          </h2>
          
          <div className="space-y-6">
            <Card>
              <CardContent className="pt-6">
                <h4 className="font-semibold text-foreground mb-2">
                  Puis-je annuler mon abonnement à tout moment ?
                </h4>
                <p className="text-muted-foreground">
                  Oui, vous pouvez annuler votre abonnement Premium à tout moment depuis votre tableau de bord. 
                  Vous continuerez à avoir accès aux fonctionnalités Premium jusqu'à la fin de votre période de facturation.
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="pt-6">
                <h4 className="font-semibold text-foreground mb-2">
                  Y a-t-il une garantie de remboursement ?
                </h4>
                <p className="text-muted-foreground">
                  Nous offrons une garantie satisfait ou remboursé de 30 jours. 
                  Si vous n'êtes pas satisfait, nous vous rembourserons intégralement.
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="pt-6">
                <h4 className="font-semibold text-foreground mb-2">
                  Les données de mon CV sont-elles sécurisées ?
                </h4>
                <p className="text-muted-foreground">
                  Absolutely. Toutes vos données sont chiffrées et stockées de manière sécurisée. 
                  Nous respectons le RGPD et ne partageons jamais vos informations personnelles.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-20">
          <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-0">
            <CardContent className="pt-8 pb-8">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Prêt à transformer votre recherche d'emploi ?
              </h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Rejoignez les milliers de professionnels qui ont trouvé leur job idéal avec CVAnalyzer Premium
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg" 
                  onClick={() => handleSubscribe('premium')}
                  className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90"
                >
                  <Crown className="h-5 w-5 mr-2" />
                  Commencer Premium
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  onClick={() => handleSubscribe('free')}
                >
                  Essayer gratuitement
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}