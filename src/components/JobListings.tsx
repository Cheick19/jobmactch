import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Separator } from './ui/separator';
import { 
  Search, 
  MapPin, 
  Building, 
  Clock, 
  Star, 
  FileText, 
  Filter,
  Heart,
  ExternalLink,
  Briefcase,
  Users,
  Euro
} from 'lucide-react';

interface JobListingsProps {
  user: {
    id: string;
    email: string;
    name: string;
    isPremium: boolean;
  };
  onGenerateCoverLetter: (job: any) => void;
}

export function JobListings({ user, onGenerateCoverLetter }: JobListingsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('all');
  const [selectedCity, setSelectedCity] = useState('all');
  const [selectedSector, setSelectedSector] = useState('all');
  const [savedJobs, setSavedJobs] = useState<string[]>([]);

  // Données mockées des offres d'emploi
  const mockJobs = [
    {
      id: '1',
      title: 'Développeur React Senior',
      company: 'TechCorp',
      location: 'Paris, France',
      country: 'France',
      sector: 'Tech',
      salary: '45-55k€',
      type: 'CDI',
      posted: '2 jours',
      compatibility: 92,
      description: 'Nous recherchons un développeur React expérimenté pour rejoindre notre équipe frontend...',
      requirements: ['React', 'TypeScript', 'Node.js', 'Git'],
      isPremium: false
    },
    {
      id: '2', 
      title: 'Lead Frontend Developer',
      company: 'StartupX',
      location: 'Lyon, France',
      country: 'France',
      sector: 'Startup',
      salary: '50-65k€',
      type: 'CDI',
      posted: '1 jour',
      compatibility: 88,
      description: 'Rejoignez notre équipe et menez le développement de nos interfaces utilisateur...',
      requirements: ['React', 'Vue.js', 'Leadership', 'Scrum'],
      isPremium: true
    },
    {
      id: '3',
      title: 'Développeur Full Stack',
      company: 'InnovaCorp', 
      location: 'Marseille, France',
      country: 'France',
      sector: 'Fintech',
      salary: '40-50k€',
      type: 'CDI',
      posted: '3 jours',
      compatibility: 85,
      description: 'Poste polyvalent dans une équipe agile travaillant sur des solutions financières...',
      requirements: ['React', 'Node.js', 'PostgreSQL', 'Docker'],
      isPremium: false
    },
    {
      id: '4',
      title: 'Software Engineer',
      company: 'BigTech',
      location: 'Remote, France',
      country: 'France',
      sector: 'Tech',
      salary: '55-70k€',
      type: 'CDI',
      posted: '5 jours',
      compatibility: 90,
      description: 'Travaillez sur des projets innovants dans une entreprise leader du secteur...',
      requirements: ['React', 'Python', 'AWS', 'CI/CD'],
      isPremium: true
    },
    {
      id: '5',
      title: 'Frontend Developer Junior',
      company: 'WebAgency',
      location: 'Toulouse, France', 
      country: 'France',
      sector: 'Agency',
      salary: '32-38k€',
      type: 'CDI',
      posted: '1 semaine',
      compatibility: 75,
      description: 'Excellent poste pour débuter votre carrière dans le développement web...',
      requirements: ['HTML/CSS', 'JavaScript', 'React', 'Git'],
      isPremium: false
    },
    {
      id: '6',
      title: 'CTO Technique',
      company: 'GrowthCo',
      location: 'Nice, France',
      country: 'France', 
      sector: 'Startup',
      salary: '70-90k€',
      type: 'CDI',
      posted: '4 jours',
      compatibility: 82,
      description: 'Dirigez l\'équipe technique d\'une startup en croissance rapide...',
      requirements: ['Leadership', 'Architecture', 'React', 'Management'],
      isPremium: true
    }
  ];

  const filteredJobs = mockJobs.filter(job => {
    const matchesSearch = searchTerm === '' || 
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCountry = selectedCountry === '' || selectedCountry === 'all' || job.country === selectedCountry;
    const matchesCity = selectedCity === '' || selectedCity === 'all' || job.location.includes(selectedCity);
    const matchesSector = selectedSector === '' || selectedSector === 'all' || job.sector === selectedSector;
    
    return matchesSearch && matchesCountry && matchesCity && matchesSector;
  }).sort((a, b) => b.compatibility - a.compatibility);

  const toggleSaveJob = (jobId: string) => {
    setSavedJobs(prev => 
      prev.includes(jobId) 
        ? prev.filter(id => id !== jobId)
        : [...prev, jobId]
    );
  };

  const getCompatibilityColor = (score: number) => {
    if (score >= 85) return 'text-green-600 bg-green-100';
    if (score >= 70) return 'text-blue-600 bg-blue-100';
    return 'text-orange-600 bg-orange-100';
  };

  const getCompatibilityLabel = (score: number) => {
    if (score >= 90) return 'Excellent match';
    if (score >= 80) return 'Très compatible';
    if (score >= 70) return 'Compatible';
    return 'Partiellement compatible';
  };

  return (
    <div className="min-h-screen bg-secondary/20 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Offres d'Emploi</h1>
          <p className="text-muted-foreground">
            Découvrez les opportunités qui correspondent à votre profil
          </p>
        </div>

        {/* Search and Filters */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Filter className="h-5 w-5" />
              Recherche et Filtres
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Rechercher un poste ou entreprise"
                  className="pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              
              <Select value={selectedCountry} onValueChange={setSelectedCountry}>
                <SelectTrigger>
                  <SelectValue placeholder="Pays" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous les pays</SelectItem>
                  <SelectItem value="France">France</SelectItem>
                  <SelectItem value="Belgique">Belgique</SelectItem>
                  <SelectItem value="Suisse">Suisse</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={selectedCity} onValueChange={setSelectedCity}>
                <SelectTrigger>
                  <SelectValue placeholder="Ville" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Toutes les villes</SelectItem>
                  <SelectItem value="Paris">Paris</SelectItem>
                  <SelectItem value="Lyon">Lyon</SelectItem>
                  <SelectItem value="Marseille">Marseille</SelectItem>
                  <SelectItem value="Toulouse">Toulouse</SelectItem>
                  <SelectItem value="Nice">Nice</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={selectedSector} onValueChange={setSelectedSector}>
                <SelectTrigger>
                  <SelectValue placeholder="Secteur" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous les secteurs</SelectItem>
                  <SelectItem value="Tech">Tech</SelectItem>
                  <SelectItem value="Startup">Startup</SelectItem>
                  <SelectItem value="Fintech">Fintech</SelectItem>
                  <SelectItem value="Agency">Agence</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Results Summary */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <p className="text-sm text-muted-foreground">
              <span className="font-medium text-foreground">{filteredJobs.length}</span> offres trouvées
            </p>
            {!user.isPremium && (
              <Badge variant="outline" className="text-xs">
                {filteredJobs.filter(job => job.isPremium).length} offres Premium disponibles
              </Badge>
            )}
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Star className="h-4 w-4" />
            Triées par compatibilité
          </div>
        </div>

        {/* Job Cards */}
        <div className="space-y-4">
          {filteredJobs.map((job) => (
            <Card key={job.id} className={`transition-all hover:shadow-lg ${
              job.isPremium && !user.isPremium ? 'opacity-60' : ''
            }`}>
              <CardContent className="pt-6">
                <div className="flex flex-col lg:flex-row gap-6">
                  {/* Job Info */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-semibold text-foreground">{job.title}</h3>
                          {job.isPremium && (
                            <Badge className="bg-accent/10 text-accent border-accent/20">
                              <Star className="h-3 w-3 mr-1" />
                              Premium
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                          <div className="flex items-center gap-1">
                            <Building className="h-4 w-4" />
                            <span className="font-medium">{job.company}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            <span>{job.location}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Euro className="h-4 w-4" />
                            <span>{job.salary}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            <span>Il y a {job.posted}</span>
                          </div>
                        </div>
                      </div>
                      
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleSaveJob(job.id)}
                        className="p-2"
                      >
                        <Heart className={`h-4 w-4 ${
                          savedJobs.includes(job.id) ? 'fill-red-500 text-red-500' : 'text-muted-foreground'
                        }`} />
                      </Button>
                    </div>

                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                      {job.description}
                    </p>

                    {/* Skills */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {job.requirements.map((skill, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col sm:flex-row gap-3">
                      <Button 
                        onClick={() => onGenerateCoverLetter(job)}
                        disabled={job.isPremium && !user.isPremium}
                        className="flex items-center gap-2"
                      >
                        <FileText className="h-4 w-4" />
                        Générer lettre de motivation
                      </Button>
                      <Button 
                        variant="outline"
                        disabled={job.isPremium && !user.isPremium}
                        className="flex items-center gap-2"
                      >
                        <ExternalLink className="h-4 w-4" />
                        Voir l'offre
                      </Button>
                    </div>
                  </div>

                  <Separator orientation="vertical" className="hidden lg:block h-auto" />

                  {/* Compatibility Score */}
                  <div className="lg:w-48 flex lg:flex-col items-center lg:items-end gap-4">
                    <div className="text-center lg:text-right">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-sm font-medium text-muted-foreground">Compatibilité</span>
                      </div>
                      <div className={`inline-flex items-center gap-2 px-3 py-2 rounded-full text-sm font-medium ${getCompatibilityColor(job.compatibility)}`}>
                        <span>{job.compatibility}%</span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        {getCompatibilityLabel(job.compatibility)}
                      </p>
                    </div>
                    
                    <div className="w-full lg:w-32">
                      <Progress 
                        value={job.compatibility} 
                        className="h-2 lg:rotate-0 rotate-90 lg:w-full w-2"
                      />
                    </div>
                  </div>
                </div>

                {job.isPremium && !user.isPremium && (
                  <div className="mt-4 p-4 bg-accent/5 rounded-lg border border-accent/20">
                    <div className="flex items-center gap-3">
                      <Star className="h-5 w-5 text-accent" />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-accent">Offre Premium</p>
                        <p className="text-xs text-muted-foreground">
                          Passez à Premium pour accéder à cette offre et débloquer toutes les fonctionnalités
                        </p>
                      </div>
                      <Button size="sm" variant="outline" className="border-accent text-accent hover:bg-accent hover:text-white">
                        Upgrade
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredJobs.length === 0 && (
          <Card>
            <CardContent className="pt-6">
              <div className="text-center py-12">
                <Briefcase className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-50" />
                <h3 className="text-lg font-semibold text-foreground mb-2">Aucune offre trouvée</h3>
                <p className="text-muted-foreground mb-4">
                  Essayez d'ajuster vos critères de recherche pour voir plus d'offres
                </p>
                <Button 
                  variant="outline" 
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedCountry('all');
                    setSelectedCity('all');
                    setSelectedSector('all');
                  }}
                >
                  Réinitialiser les filtres
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Premium Upsell */}
        {!user.isPremium && filteredJobs.some(job => job.isPremium) && (
          <Card className="mt-8 border-accent/20 bg-accent/5">
            <CardContent className="pt-6">
              <div className="text-center">
                <Star className="h-12 w-12 text-accent mx-auto mb-4" />
                <h3 className="text-xl font-bold text-foreground mb-2">
                  Accédez aux offres Premium
                </h3>
                <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                  Débloquez l'accès aux meilleures opportunités d'emploi, 
                  aux analyses avancées et aux lettres de motivation illimitées
                </p>
                <Button className="bg-accent hover:bg-accent/90">
                  <Star className="h-4 w-4 mr-2" />
                  Passer à Premium - 19€/mois
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}