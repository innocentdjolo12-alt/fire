'use client';

import Header from '../../components/Header';
import Footer from '../../components/Footer';
import ChatBot from '../../components/ChatBot';

const team = [
  {
    name: "Eunice Yohou",
    role: "Fondatrice & CEO",
    description: "Experte en ressources humaines avec plus de 10 ans d\'expérience dans l\'accompagnement professionnel.",
    image: "https://static.readdy.ai/image/b776b6fd49c47b5b1971bab87bcd2ca5/beb95273b592974e02e00a641540df0d.jfif",
    email: "euniceyohou.aip@gmail.com"
  },
  {
    name: "Jean-Baptiste Kouamé",
    role: "Directeur Technique",
    description: "Ingénieur logiciel spécialisé dans le développement de plateformes RH innovantes.",
    image: "https://readdy.ai/api/search-image?query=Professional%20African%20male%20software%20engineer%2C%20technical%20director%20in%20modern%20tech%20office%2C%20experienced%20developer%20portrait%2C%20technology%20leader&width=300&height=300&seq=team2&orientation=squarish",
    email: "tech@jobcareer.ci"
  },
  {
    name: "Marie Traoré",
    role: "Responsable Formation",
    description: "Formatrice experte en développement des compétences et accompagnement des candidats.",
    image: "https://readdy.ai/api/search-image?query=Professional%20African%20female%20training%20manager%2C%20education%20specialist%20in%20modern%20classroom%2C%20confident%20professional%20development%20expert&width=300&height=300&seq=team3&orientation=squarish",
    email: "formation@jobcareer.ci"
  },
  {
    name: "Alassane Ouattara",
    role: "Partenariats Entreprises",
    description: "Responsable des relations avec les entreprises et du développement commercial.",
    image: "https://readdy.ai/api/search-image?query=Professional%20African%20male%20business%20development%20manager%2C%20corporate%20partnerships%20specialist%2C%20confident%20business%20professional%20in%20suit&width=300&height=300&seq=team4&orientation=squarish",
    email: "partenariats@jobcareer.ci"
  }
];

const stats = [
  { number: "15,000+", label: "Candidats inscrits" },
  { number: "500+", label: "Entreprises partenaires" },
  { number: "2,500+", label: "Emplois publiés" },
  { number: "1,200+", label: "Formations dispensées" }
];

const values = [
  {
    icon: "ri-heart-line",
    title: "Passion",
    description: "Nous sommes passionnés par l\'accompagnement des talents ivoiriens vers la réussite professionnelle."
  },
  {
    icon: "ri-shield-check-line",
    title: "Intégrité",
    description: "Nous agissons avec transparence et honnêteté dans toutes nos interactions."
  },
  {
    icon: "ri-lightbulb-line",
    title: "Innovation",
    description: "Nous développons continuellement de nouvelles solutions pour améliorer l\'emploi en Côte d\'Ivoire."
  },
  {
    icon: "ri-team-line",
    title: "Collaboration",
    description: "Nous croyons en la force du partenariat entre candidats, entreprises et formateurs."
  }
];

export default function AProposPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="relative bg-teal-600 py-20">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
          style={{ backgroundImage: `url(https://readdy.ai/api/search-image?query=Modern%20office%20building%20in%20Abidjan%20Ivory%20Coast%2C%20professional%20business%20district%2C%20contemporary%20architecture%2C%20African%20business%20environment%2C%20corporate%20headquarters&width=1200&height=600&seq=aboutbg&orientation=landscape)` }}
        />
        <div className="relative container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              À propos de Job & Career
            </h1>
            <p className="text-xl md:text-2xl text-teal-100 mb-8">
              La plateforme ivoirienne de référence pour l\'insertion professionnelle et le développement des compétences
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Notre Mission
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              Job & Career est né de la vision de créer un pont solide entre les demandeurs d\'emploi, 
              les formateurs et les entreprises en Côte d\'Ivoire. Notre mission est de faciliter 
              l\'insertion professionnelle en offrant une plateforme complète et gratuite qui répond 
              aux besoins spécifiques du marché du travail ivoirien.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Notre Histoire
              </h3>
              <div className="space-y-4 text-gray-600">
                <p>
                  Fondée en 2023 par Eunice Yohou, Job & Career est née du constat que de nombreux 
                  talents ivoiriens peinaient à trouver les opportunités correspondant à leurs 
                  compétences et aspirations.
                </p>
                <p>
                  Forte de son expérience en ressources humaines, notre fondatrice a décidé de 
                  créer une solution digitale innovante qui centralise les offres d\'emploi, 
                  les formations et les conseils carrière.
                </p>
                <p>
                  Aujourd\'hui, Job & Career est devenue la référence en matière d\'insertion 
                  professionnelle en Côte d\'Ivoire, avec des milliers d\'utilisateurs actifs 
                  et des centaines d\'entreprises partenaires.
                </p>
              </div>
            </div>
            
            <div>
              <img 
                src="https://readdy.ai/api/search-image?query=Professional%20team%20meeting%20in%20modern%20office%20in%20Ivory%20Coast%2C%20diverse%20African%20professionals%20collaborating%2C%20inspiring%20business%20environment%2C%20teamwork%20and%20success&width=600&height=400&seq=mission&orientation=landscape"
                alt="Notre mission"
                className="w-full h-80 object-cover object-top rounded-xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Nos Chiffres Clés
            </h2>
            <p className="text-xl text-gray-600">
              L\'impact de Job & Career sur l\'emploi en Côte d\'Ivoire
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-teal-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Nos Valeurs
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Les principes qui guident notre action quotidienne pour servir au mieux 
            la communauté professionnelle ivoirienne
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className={`${value.icon} text-2xl text-teal-600`}></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {value.title}
              </h3>
              <p className="text-gray-600">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gray-100 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Notre Équipe
            </h2>
            <p className="text-xl text-gray-600">
              Les experts passionnés qui œuvrent pour votre réussite professionnelle
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-full h-64 object-cover object-top"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">
                    {member.name}
                  </h3>
                  <p className="text-teal-600 font-medium mb-3">
                    {member.role}
                  </p>
                  <p className="text-gray-600 text-sm mb-4">
                    {member.description}
                  </p>
                  <a 
                    href={`mailto:${member.email}`}
                    className="text-teal-600 hover:text-teal-700 text-sm font-medium cursor-pointer flex items-center space-x-1"
                  >
                    <i className="ri-mail-line w-4 h-4 flex items-center justify-center"></i>
                    <span>Contacter</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-teal-600 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Notre Vision pour l\'Avenir
            </h2>
            <p className="text-xl text-teal-100 mb-8 leading-relaxed">
              Nous aspirons à devenir la référence incontournable de l\'insertion professionnelle 
              en Afrique de l\'Ouest, en accompagnant chaque talent vers son épanouissement 
              professionnel et en contribuant au développement économique de notre région.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div className="text-center">
                <div className="w-16 h-16 bg-teal-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-global-line text-2xl text-white"></i>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  Expansion Régionale
                </h3>
                <p className="text-teal-100">
                  Étendre notre impact à toute l\'Afrique de l\'Ouest
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-teal-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-rocket-line text-2xl text-white"></i>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  Innovation Continue
                </h3>
                <p className="text-teal-100">
                  Développer des outils toujours plus performants
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-teal-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-community-line text-2xl text-white"></i>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  Impact Social
                </h3>
                <p className="text-teal-100">
                  Contribuer au développement économique africain
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-teal-600 to-teal-700 rounded-2xl p-8 md:p-12 text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Rejoignez l\'Aventure Job & Career
            </h2>
            <p className="text-xl text-teal-100 mb-8">
              Que vous soyez candidat, recruteur ou formateur, nous avons hâte de vous accompagner 
              vers le succès. Ensemble, construisons l\'avenir professionnel de la Côte d\'Ivoire.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/inscription" className="px-8 py-3 bg-white text-teal-600 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer font-semibold whitespace-nowrap">
                Créer un compte
              </a>
              <a href="/contact" className="px-8 py-3 border-2 border-white text-white rounded-lg hover:bg-white hover:text-teal-600 transition-colors cursor-pointer font-semibold whitespace-nowrap">
                Nous contacter
              </a>
            </div>
          </div>
        </div>
      </div>

      <Footer />
      <ChatBot />
    </div>
  );
}
