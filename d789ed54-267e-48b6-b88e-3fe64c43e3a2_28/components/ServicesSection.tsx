'use client';

import Link from 'next/link';

const services = [
  {
    icon: "ri-briefcase-line",
    title: "Recherche d'emploi",
    description: "Explorez des milliers d'offres d'emploi dans tous les secteurs en Côte d'Ivoire",
    link: "/emplois",
    color: "bg-blue-50 text-blue-600"
  },
  {
    icon: "ri-graduation-cap-line",
    title: "Formations certifiantes",
    description: "Accédez à des formations académiques et professionnelles de qualité",
    link: "/formations",
    color: "bg-green-50 text-green-600"
  },
  {
    icon: "ri-file-text-line",
    title: "Création de CV",
    description: "Créez un CV professionnel avec nos templates modernes et téléchargez-le en PDF",
    link: "/cv-builder",
    color: "bg-purple-50 text-purple-600"
  },
  {
    icon: "ri-book-line",
    title: "Bibliothèque",
    description: "Commandez livres, ouvrages et supports de formation pour votre développement",
    link: "/bibliotheque",
    color: "bg-orange-50 text-orange-600"
  },
  {
    icon: "ri-lightbulb-line",
    title: "Conseils carrière",
    description: "Bénéficiez des conseils d'experts pour votre développement professionnel",
    link: "/conseils",
    color: "bg-red-50 text-red-600"
  },
  {
    icon: "ri-building-line",
    title: "Espace recruteur",
    description: "Publiez vos offres d'emploi et gérez vos candidatures efficacement",
    link: "/recruteur",
    color: "bg-teal-50 text-teal-600"
  }
];

export default function ServicesSection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Nos services pour votre réussite professionnelle
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Job & Career vous accompagne à chaque étape de votre parcours professionnel avec des services gratuits et adaptés au marché ivoirien
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Link key={index} href={service.link}>
              <div className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow p-8 cursor-pointer group h-full">
                <div className={`w-16 h-16 ${service.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <i className={`${service.icon} text-2xl w-8 h-8 flex items-center justify-center`}></i>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
                <div className="mt-4 flex items-center text-teal-600 font-medium group-hover:translate-x-2 transition-transform">
                  <span>En savoir plus</span>
                  <i className="ri-arrow-right-line ml-2 w-4 h-4 flex items-center justify-center"></i>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}