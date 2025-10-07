'use client';

import Header from '../../components/Header';
import Footer from '../../components/Footer';
import ChatBot from '../../components/ChatBot';

const successStories = [
  {
    id: 1,
    name: "Aminata Traoré",
    previousJob: "Étudiante en Marketing",
    currentJob: "Responsable Marketing Digital",
    company: "Orange Côte d'Ivoire",
    salary: "1,200,000 FCFA",
    timeToJob: "3 semaines",
    image: "https://readdy.ai/api/search-image?query=Young%20African%20professional%20woman%20in%20business%20attire%20smiling%20confidently%20in%20modern%20office%2C%20successful%20marketing%20professional%2C%20bright%20office%20environment%2C%20professional%20headshot%20style&width=300&height=300&seq=success1&orientation=squarish",
    story: "Grâce à Job & Career, j'ai pu créer un CV professionnel qui m'a permis de décrocher mon premier emploi dans une grande entreprise. Les conseils reçus m'ont aidé à préparer mon entretien.",
    testimonial: "Job & Career a transformé ma recherche d'emploi. En 3 semaines, j'avais mon poste de rêve !",
    skills: ["Marketing Digital", "Réseaux Sociaux", "Analytics"],
    before: "Diplômée sans expérience professionnelle",
    after: "Responsable Marketing dans une multinationale"
  },
  {
    id: 2,
    name: "Kouassi Jean-Baptiste",
    previousJob: "Développeur Junior",
    currentJob: "Lead Developer",
    company: "TechCorp Abidjan",
    salary: "1,800,000 FCFA",
    timeToJob: "2 mois",
    image: "https://readdy.ai/api/search-image?query=Young%20African%20male%20software%20developer%20in%20casual%20business%20attire%20working%20on%20computer%2C%20confident%20tech%20professional%2C%20modern%20startup%20office%20environment%2C%20professional%20portrait&width=300&height=300&seq=success2&orientation=squarish",
    story: "Les formations techniques proposées par Job & Career m'ont permis de monter en compétences rapidement. J'ai pu négocier un meilleur salaire grâce aux conseils reçus.",
    testimonial: "De junior à lead developer en 2 mois ! Les formations m'ont donné l'expertise nécessaire.",
    skills: ["React", "Node.js", "Leadership"],
    before: "Développeur junior avec un salaire de base",
    after: "Lead Developer avec une équipe de 5 personnes"
  },
  {
    id: 3,
    name: "Fatoumata Koné",
    previousJob: "Assistante Administrative",
    currentJob: "Directrice des Ressources Humaines",
    company: "Groupe NSIA",
    salary: "2,500,000 FCFA",
    timeToJob: "6 mois",
    image: "https://readdy.ai/api/search-image?query=Confident%20African%20female%20HR%20director%20in%20professional%20business%20suit%2C%20executive%20office%20setting%2C%20leadership%20presence%2C%20corporate%20professional%20headshot%20style&width=300&height=300&seq=success3&orientation=squarish",
    story: "Job & Career m'a accompagnée dans ma reconversion professionnelle. Les formations en management m'ont préparée à mon nouveau rôle de directrice.",
    testimonial: "Une reconversion réussie grâce à l'accompagnement personnalisé de Job & Career.",
    skills: ["Management", "RH", "Leadership"],
    before: "Assistante administrative cherchant une évolution",
    after: "Directrice RH dans une institution financière"
  },
  {
    id: 4,
    name: "Alassane Ouattara",
    previousJob: "Sans emploi",
    currentJob: "Chef de Projet",
    company: "Bolloré Transport",
    salary: "1,500,000 FCFA",
    timeToJob: "4 mois",
    image: "https://readdy.ai/api/search-image?query=Professional%20African%20male%20project%20manager%20in%20business%20attire%20in%20logistics%20office%2C%20confident%20executive%20presence%2C%20modern%20corporate%20environment%2C%20business%20portrait&width=300&height=300&seq=success4&orientation=squarish",
    story: "Après 8 mois de chômage, Job & Career m'a redonné confiance. Leurs conseils et formations m'ont permis de décrocher un poste de chef de projet.",
    testimonial: "De chômeur à chef de projet ! Job & Career a changé ma vie professionnelle.",
    skills: ["Gestion de Projet", "Logistique", "Leadership"],
    before: "8 mois de chômage après licenciement",
    after: "Chef de projet dans une multinationale"
  },
  {
    id: 5,
    name: "Adjoua Bamba",
    previousJob: "Étudiante en Finance",
    currentJob: "Analyste Financier Senior",
    company: "Société Générale CI",
    salary: "1,400,000 FCFA",
    timeToJob: "1 mois",
    image: "https://readdy.ai/api/search-image?query=Young%20African%20female%20financial%20analyst%20in%20professional%20banking%20environment%2C%20confident%20business%20woman%20at%20desk%20with%20financial%20documents%2C%20corporate%20bank%20office&width=300&height=300&seq=success5&orientation=squarish",
    story: "Les formations en finance de Job & Career ont complété mon cursus universitaire. J'ai pu intégrer directement une banque internationale à la sortie de mes études.",
    testimonial: "Un démarrage de carrière exceptionnel grâce aux formations spécialisées.",
    skills: ["Analyse Financière", "Comptabilité", "Risk Management"],
    before: "Étudiante en fin de cursus",
    after: "Analyste senior dans une banque internationale"
  },
  {
    id: 6,
    name: "Yao Koffi",
    previousJob: "Agriculteur",
    currentJob: "Entrepreneur Agritech",
    company: "KoffiTech Solutions",
    salary: "3,000,000+ FCFA",
    timeToJob: "1 an",
    image: "https://readdy.ai/api/search-image?query=Successful%20African%20entrepreneur%20in%20smart%20casual%20attire%20with%20agricultural%20technology%20background%2C%20confident%20startup%20founder%2C%20innovative%20agritech%20business%20environment&width=300&height=300&seq=success6&orientation=squarish",
    story: "Les formations en entrepreneuriat m'ont permis de transformer mon activité agricole traditionnelle en startup tech. Aujourd'hui, j'emploie 15 personnes.",
    testimonial: "De l'agriculture traditionnelle à l'entrepreneuriat tech, un parcours incroyable !",
    skills: ["Entrepreneuriat", "AgriTech", "Innovation"],
    before: "Agriculteur traditionnel avec revenus irréguliers",
    after: "CEO d'une startup AgriTech avec 15 employés"
  }
];

const stats = [
  { number: "2,847", label: "Candidats placés", icon: "ri-user-star-line" },
  { number: "89%", label: "Taux de réussite", icon: "ri-trophy-line" },
  { number: "156", label: "Entreprises partenaires", icon: "ri-building-line" },
  { number: "45", label: "Jours moyen pour trouver", icon: "ri-calendar-line" }
];

export default function SuccessStoriesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="bg-teal-600 py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white text-center mb-6">
            Success Stories
          </h1>
          <p className="text-xl text-teal-100 text-center mb-8 max-w-3xl mx-auto">
            Découvrez les parcours inspirants de nos candidats qui ont transformé leur carrière grâce à Job & Career
          </p>
        </div>
      </div>

      <div className="bg-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className={`${stat.icon} text-teal-600 text-2xl w-8 h-8 flex items-center justify-center`}></i>
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Ils ont réussi avec Job & Career
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Ces professionnels ont transformé leur carrière grâce à nos services. Découvrez leurs parcours inspirants.
          </p>
        </div>

        <div className="space-y-12">
          {successStories.map((story, index) => (
            <div key={story.id} className={`flex flex-col lg:flex-row items-center gap-8 ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
              <div className="lg:w-1/3">
                <img 
                  src={story.image} 
                  alt={story.name}
                  className="w-80 h-80 object-cover object-top rounded-xl shadow-lg mx-auto"
                />
              </div>
              
              <div className="lg:w-2/3">
                <div className="bg-white rounded-xl shadow-lg p-8">
                  <div className="flex items-center mb-6">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">{story.name}</h3>
                      <p className="text-gray-600">{story.currentJob} chez {story.company}</p>
                    </div>
                    <div className="ml-auto text-right">
                      <div className="text-2xl font-bold text-teal-600">{story.salary}</div>
                      <div className="text-sm text-gray-500">Salaire actuel</div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="bg-blue-50 rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">Avant</div>
                      <div className="font-medium text-gray-900">{story.before}</div>
                    </div>
                    <div className="bg-green-50 rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">Après</div>
                      <div className="font-medium text-gray-900">{story.after}</div>
                    </div>
                    <div className="bg-orange-50 rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">Temps pour trouver</div>
                      <div className="font-medium text-gray-900">{story.timeToJob}</div>
                    </div>
                  </div>
                  
                  <blockquote className="text-lg text-gray-700 italic mb-6 border-l-4 border-teal-500 pl-4">
                    "{story.testimonial}"
                  </blockquote>
                  
                  <p className="text-gray-600 mb-6">{story.story}</p>
                  
                  <div className="flex flex-wrap gap-2">
                    <span className="text-sm text-gray-600 mr-2">Compétences développées :</span>
                    {story.skills.map((skill, skillIndex) => (
                      <span key={skillIndex} className="px-3 py-1 bg-teal-100 text-teal-800 text-sm rounded-full">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 bg-gradient-to-r from-teal-600 to-teal-700 rounded-xl p-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">
            Prêt à écrire votre success story ?
          </h2>
          <p className="text-xl text-teal-100 mb-8 max-w-2xl mx-auto">
            Rejoignez les milliers de professionnels qui ont transformé leur carrière avec Job & Career
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 bg-white text-teal-600 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer font-semibold whitespace-nowrap">
              Créer mon CV gratuitement
            </button>
            <button className="px-8 py-3 border-2 border-white text-white rounded-lg hover:bg-white hover:text-teal-600 transition-colors cursor-pointer font-semibold whitespace-nowrap">
              Voir les offres d'emploi
            </button>
          </div>
        </div>
      </div>

      <Footer />
      <ChatBot />
    </div>
  );
}