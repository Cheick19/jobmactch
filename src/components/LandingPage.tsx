import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  Brain, 
  Target, 
  FileSearch, 
  Zap, 
  CheckCircle, 
  Star,
  ArrowRight,
  Users,
  Award
} from 'lucide-react';

interface LandingPageProps {
  onNavigate: (screen: 'auth' | 'pricing') => void;
}

export function LandingPage({ onNavigate }: LandingPageProps) {
  const features = [
    {
      icon: <Brain className="h-6 w-6" />,
      title: "Analyse IA Avancée",
      description: "Notre intelligence artificielle analyse votre CV en profondeur et identifie les points d'amélioration."
    },
    {
      icon: <Target className="h-6 w-6" />,
      title: "Matching Intelligent",
      description: "Trouvez les offres d'emploi qui correspondent parfaitement à votre profil avec des scores de compatibilité."
    },
    {
      icon: <FileSearch className="h-6 w-6" />,
      title: "Optimisation CV",
      description: "Recevez des recommandations personnalisées pour améliorer votre CV et augmenter vos chances."
    },
    {
      icon: <Zap className="h-6 w-6" />,
      title: "Lettres Automatiques",
      description: "Générez des lettres de motivation personnalisées en quelques secondes pour chaque candidature."
    }
  ];

  const testimonials = [
    {
      name: "Marie Dupont",
      role: "Développeuse Front-end",
      content: "Grâce à CVAnalyzer, j'ai trouvé mon poste de rêve en 3 semaines. L'analyse IA m'a aidée à optimiser mon CV.",
      rating: 5
    },
    {
      name: "Thomas Martin", 
      role: "Chef de projet",
      content: "Les recommandations étaient très précises. Mon taux de réponse aux candidatures a augmenté de 300%.",
      rating: 5
    }
  ];

  const pricingFeatures = {
    free: [
      "1 analyse CV par mois",
      "Accès aux offres d'emploi de base",
      "1 lettre de motivation gratuite"
    ],
    premium: [
      "Analyses CV illimitées",
      "Accès complet aux offres premium",
      "Lettres de motivation illimitées", 
      "Score de compatibilité avancé",
      "Support prioritaire"
    ]
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b border-border bg-white/80 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-primary">CVAnalyzer</h1>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="ghost" onClick={() => onNavigate('auth')}>
                Se connecter
              </Button>
              <Button onClick={() => onNavigate('auth')}>
                Essayer gratuitement
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 lg:py-32 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-accent/10 text-accent border-accent/20">
                🚀 Nouveau : Analyse IA v2.0 disponible
              </Badge>
              <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6">
                Analyse ton CV avec l'IA et trouve ton{' '}
                <span className="text-primary">job idéal</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Optimise ton CV, découvre les meilleures opportunités et génère des lettres de motivation personnalisées en quelques clics.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" onClick={() => onNavigate('auth')} className="flex items-center gap-2">
                  Commencer gratuitement
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button size="lg" variant="outline" onClick={() => onNavigate('pricing')}>
                  Voir les tarifs
                </Button>
              </div>
              <div className="flex items-center gap-6 mt-8 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  <span>+10,000 utilisateurs</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="h-4 w-4" />
                  <span>95% de satisfaction</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1752118464988-2914fb27d0f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjByZXN1bWUlMjBDViUyMGFuYWx5c2lzfGVufDF8fHx8MTc1NjQ4Njk3MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Analyse CV avec IA"
                className="rounded-2xl shadow-2xl"
                width={600}
                height={400}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Tout ce dont tu as besoin pour décrocher ton prochain job
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Notre plateforme combine intelligence artificielle et expertise RH pour t'accompagner dans ta recherche d'emploi.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary mb-4">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Ce que disent nos utilisateurs
            </h2>
          </div>
          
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
      </section>

      {/* Pricing Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Tarification simple et transparente
            </h2>
            <p className="text-xl text-muted-foreground">
              Commence gratuitement, upgrade quand tu es prêt.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Free Plan */}
            <Card className="border-2 border-border">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Essai Gratuit</CardTitle>
                <CardDescription className="text-lg">
                  Parfait pour commencer
                </CardDescription>
                <div className="py-4">
                  <span className="text-4xl font-bold">0€</span>
                  <span className="text-muted-foreground">/mois</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {pricingFeatures.free.map((feature, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button className="w-full mt-6" onClick={() => onNavigate('auth')}>
                  Commencer gratuitement
                </Button>
              </CardContent>
            </Card>

            {/* Premium Plan */}
            <Card className="border-2 border-primary shadow-xl relative">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-accent text-white">Le plus populaire</Badge>
              </div>
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Premium</CardTitle>
                <CardDescription className="text-lg">
                  Pour les candidats sérieux
                </CardDescription>
                <div className="py-4">
                  <span className="text-4xl font-bold">19€</span>
                  <span className="text-muted-foreground">/mois</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {pricingFeatures.premium.map((feature, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button className="w-full mt-6" onClick={() => onNavigate('pricing')}>
                  Passer à Premium
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Prêt à transformer ta recherche d'emploi ?
          </h2>
          <p className="text-xl opacity-90 mb-8">
            Rejoins des milliers de candidats qui ont trouvé leur job idéal avec CVAnalyzer.
          </p>
          <Button 
            size="lg" 
            variant="secondary" 
            onClick={() => onNavigate('auth')}
            className="text-primary font-medium"
          >
            Commencer maintenant - C'est gratuit
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-xl font-bold mb-4">CVAnalyzer</h3>
            <p className="text-gray-400 mb-4">
              L'intelligence artificielle au service de ta carrière
            </p>
            <p className="text-sm text-gray-500">
              © 2024 CVAnalyzer. Tous droits réservés.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}