
'use client';

import { useState } from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import ChatBot from '../../components/ChatBot';

const jobs = [
  {
    id: 1,
    title: "Développeur Full Stack",
    company: "TechCorp Abidjan",
    location: "Abidjan, Plateau",
    salary: "800,000 - 1,200,000 FCFA",
    type: "CDI",
    category: "Informatique",
    logo: "https://readdy.ai/api/search-image?query=Modern%20technology%20company%20logo%2C%20professional%20corporate%20identity%2C%20clean%20minimalist%20design%2C%20blue%20and%20white%20colors%2C%20tech%20industry%20branding%2C%20simple%20geometric%20shapes%20representing%20innovation%20and%20digital%20solutions&width=80&height=80&seq=job1&orientation=squarish",
    description: "Nous recherchons un développeur full stack expérimenté pour rejoindre notre équipe dynamique.",
    requirements: ["3+ ans d'expérience", "React/Node.js", "Base de données"],
    posted: "Il y a 2 jours"
  },
  {
    id: 2,
    title: "Responsable Marketing Digital",
    company: "Groupe NSIA",
    location: "Abidjan, Cocody",
    salary: "600,000 - 900,000 FCFA",
    type: "CDI",
    category: "Marketing",
    logo: "https://readdy.ai/api/search-image?query=Financial%20services%20company%20logo%2C%20professional%20banking%20and%20insurance%20brand%20identity%2C%20elegant%20design%20with%20gold%20and%20blue%20colors%2C%20trustworthy%20corporate%20image%2C%20classic%20business%20aesthetic&width=80&height=80&seq=job2&orientation=squarish",
    description: "Poste de responsable marketing digital dans une grande institution financière ivoirienne.",
    requirements: ["5+ ans d'expérience", "Digital Marketing", "Analytics"],
    posted: "Il y a 1 jour"
  },
  {
    id: 3,
    title: "Comptable Senior",
    company: "Cabinet Expertise CI",
    location: "Abidjan, Marcory",
    salary: "500,000 - 700,000 FCFA",
    type: "CDI",
    category: "Finance",
    logo: "https://readdy.ai/api/search-image?query=Accounting%20firm%20professional%20logo%2C%20expertise%20and%20trust%20in%20financial%20services%2C%20green%20and%20gray%20color%20scheme%2C%20calculator%20and%20graph%20elements%2C%20clean%20professional%20design%20representing%20reliability&width=80&height=80&seq=job3&orientation=squarish",
    description: "Cabinet comptable recherche un comptable senior pour renforcer son équipe.",
    requirements: ["DESCF/Master", "3+ ans d'expérience", "Sage/Ciel"],
    posted: "Il y a 3 jours"
  },
  {
    id: 4,
    title: "Chef de Projet",
    company: "Orange Côte d'Ivoire",
    location: "Abidjan, Plateau",
    salary: "1,000,000 - 1,500,000 FCFA",
    type: "CDI",
    category: "Management",
    logo: "https://readdy.ai/api/search-image?query=Telecommunications%20company%20logo%20design%2C%20orange%20and%20white%20corporate%20colors%2C%20modern%20connectivity%20and%20communication%20theme%2C%20professional%20telecom%20brand%20identity%2C%20dynamic%20and%20innovative%20visual&width=80&height=80&seq=job4&orientation=squarish",
    description: "Leader télécoms recherche chef de projet pour accompagner sa croissance.",
    requirements: ["PMP/Prince2", "5+ ans d'expérience", "Télécoms"],
    posted: "Il y a 1 jour"
  },
  {
    id: 5,
    title: "Ingénieur Commercial",
    company: "Bolloré Transport",
    location: "Abidjan, Treichville",
    salary: "700,000 - 1,000,000 FCFA",
    type: "CDI",
    category: "Commercial",
    logo: "https://readdy.ai/api/search-image?query=Transport%20and%20logistics%20company%20logo%2C%20blue%20corporate%20identity%2C%20shipping%20and%20transportation%20industry%20branding%2C%20professional%20business%20design%20with%20modern%20typography%20and%20clean%20aesthetics&width=80&height=80&seq=job5&orientation=squarish",
    description: "Groupe international de transport recrute ingénieur commercial.",
    requirements: ["Ingénieur", "3+ ans commercial", "Logistique"],
    posted: "Il y a 4 jours"
  },
  {
    id: 6,
    title: "Assistante de Direction",
    company: "Société Générale CI",
    location: "Abidjan, Plateau",
    salary: "400,000 - 600,000 FCFA",
    type: "CDI",
    category: "Administration",
    logo: "https://readdy.ai/api/search-image?query=International%20bank%20logo%20design%2C%20red%20and%20black%20corporate%20colors%2C%20professional%20banking%20brand%20identity%2C%20trustworthy%20financial%20institution%20visual%2C%20classic%20and%20elegant%20design%20approach&width=80&height=80&seq=job6&orientation=squarish",
    description: "Banque internationale recherche assistante de direction bilingue.",
    requirements: ["Bac+3", "Bilingue", "Suite Office"],
    posted: "Il y a 2 jours"
  }
];

const categories = ["Tous", "Informatique", "Finance", "Marketing", "Commercial", "Management", "Administration"];
const locations = ["Toutes les villes", "Abidjan", "Bouaké", "Yamoussoukro", "Korhogo", "San-Pédro"];
const jobTypes = ["Tous les types", "CDI", "CDD", "Stage", "Freelance"];

export default function EmploisPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tous');
  const [selectedLocation, setSelectedLocation] = useState('Toutes les villes');
  const [selectedType, setSelectedType] = useState('Tous les types');
  const [showFilters, setShowFilters] = useState(false);

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'Tous' || job.category === selectedCategory;
    const matchesLocation = selectedLocation === 'Toutes les villes' || job.location.includes(selectedLocation);
    const matchesType = selectedType === 'Tous les types' || job.type === selectedType;
    
    return matchesSearch && matchesCategory && matchesLocation && matchesType;
  });

  const handleApply = (job) => {
    const emailSubject = `Candidature pour le poste de ${job.title} - ${job.company}`;
    const emailBody = `Bonjour,

Je souhaite postuler pour le poste de ${job.title} dans votre entreprise ${job.company}.

DÉTAILS DE L'OFFRE :
- Poste: ${job.title}
- Entreprise: ${job.company}
- Lieu: ${job.location}
- Type de contrat: ${job.type}
- Salaire: ${job.salary}

Je suis très intéressé(e) par cette opportunité et j'aimerais vous faire parvenir mon CV et ma lettre de motivation.

Cordialement,
[Votre nom]

---
Candidature via Job & Career Platform
Contact: euniceyohou.aip@gmail.com
WhatsApp: +225 05 74 91 34 26`;

    const mailtoLink = `mailto:euniceyohou.aip@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
    
    // Ouvrir le client email par défaut
    window.location.href = mailtoLink;
    
    alert(`✅ Candidature envoyée !\n\n📧 Un email de candidature a été préparé pour le poste de ${job.title}\n🏢 Entreprise: ${job.company}\n👩‍💼 Contact RH: euniceyohou.aip@gmail.com\n\n💡 N'oubliez pas de joindre votre CV et votre lettre de motivation à l'email.\n\n📱 Suivi possible par WhatsApp: +225 05 74 91 34 26`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="bg-teal-600 py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white text-center mb-6">
            Offres d'emploi en Côte d'Ivoire
          </h1>
          <p className="text-xl text-teal-100 text-center mb-8 max-w-3xl mx-auto">
            Découvrez {jobs.length} offres d'emploi dans les meilleures entreprises ivoiriennes
          </p>
          
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-lg p-6 shadow-xl">
              <div className="flex flex-col md:flex-row gap-4 mb-4">
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder="Titre du poste, entreprise..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm"
                  />
                </div>
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer whitespace-nowrap flex items-center space-x-2"
                >
                  <i className="ri-filter-line w-4 h-4 flex items-center justify-center"></i>
                  <span>Filtres</span>
                </button>
              </div>
              
              {showFilters && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-gray-200">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Catégorie</label>
                    <select 
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent pr-8 text-sm"
                    >
                      {categories.map(category => (
                        <option key={category} value={category}>{category}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Ville</label>
                    <select 
                      value={selectedLocation}
                      onChange={(e) => setSelectedLocation(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent pr-8 text-sm"
                    >
                      {locations.map(location => (
                        <option key={location} value={location}>{location}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
                    <select 
                      value={selectedType}
                      onChange={(e) => setSelectedType(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent pr-8 text-sm"
                    >
                      {jobTypes.map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <p className="text-gray-600">
            {filteredJobs.length} offre{filteredJobs.length > 1 ? 's' : ''} trouvée{filteredJobs.length > 1 ? 's' : ''}
          </p>
          <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent pr-8 text-sm">
            <option>Plus récent</option>
            <option>Salaire croissant</option>
            <option>Salaire décroissant</option>
            <option>Pertinence</option>
          </select>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredJobs.map((job) => (
            <div key={job.id} className="bg-white border border-gray-200 rounded-xl hover:shadow-lg transition-shadow p-6 cursor-pointer">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <img 
                    src={job.logo} 
                    alt={job.company}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div>
                    <h3 className="font-bold text-gray-900 text-xl mb-1">
                      {job.title}
                    </h3>
                    <p className="text-gray-600 font-medium mb-1">
                      {job.company}
                    </p>
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <span className="flex items-center">
                        <i className="ri-map-pin-line w-4 h-4 flex items-center justify-center mr-1"></i>
                        {job.location}
                      </span>
                      <span className="flex items-center">
                        <i className="ri-time-line w-4 h-4 flex items-center justify-center mr-1"></i>
                        {job.posted}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-end space-y-2">
                  <span className="px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full font-medium">
                    {job.type}
                  </span>
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full font-medium">
                    {job.category}
                  </span>
                </div>
              </div>

              <p className="text-gray-700 mb-4 line-clamp-2">
                {job.description}
              </p>

              <div className="mb-4">
                <div className="flex items-center text-gray-600 mb-2">
                  <i className="ri-money-dollar-circle-line w-4 h-4 flex items-center justify-center mr-2"></i>
                  <span className="font-semibold text-gray-900">{job.salary}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {job.requirements.map((req, index) => (
                    <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                      {req}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex space-x-3">
                <button 
                  onClick={() => handleApply(job)}
                  className="flex-1 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors cursor-pointer font-medium whitespace-nowrap"
                >
                  Postuler maintenant
                </button>
                <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                  <i className="ri-heart-line w-4 h-4 flex items-center justify-center"></i>
                </button>
                <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                  <i className="ri-share-line w-4 h-4 flex items-center justify-center"></i>
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredJobs.length === 0 && (
          <div className="text-center py-16">
            <i className="ri-search-line text-6xl text-gray-300 mb-4"></i>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">Aucune offre trouvée</h3>
            <p className="text-gray-500">Essayez de modifier vos critères de recherche</p>
          </div>
        )}
      </div>

      <Footer />
      <ChatBot />
    </div>
  );
}
