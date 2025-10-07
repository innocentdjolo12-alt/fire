'use client';

import Link from 'next/link';

const featuredJobs = [
  {
    title: "Développeur Full Stack",
    company: "TechCorp Abidjan",
    location: "Abidjan, Plateau",
    salary: "800,000 - 1,200,000 FCFA",
    type: "CDI",
    logo: "https://readdy.ai/api/search-image?query=Modern%20technology%20company%20logo%20design%2C%20professional%20corporate%20identity%2C%20clean%20minimalist%20design%2C%20blue%20and%20white%20colors%2C%20tech%20industry%20branding%2C%20simple%20geometric%20shapes%20representing%20innovation%20and%20digital%20solutions&width=80&height=80&seq=logo1&orientation=squarish",
    posted: "Il y a 2 jours"
  },
  {
    title: "Responsable Marketing Digital",
    company: "Groupe NSIA",
    location: "Abidjan, Cocody",
    salary: "600,000 - 900,000 FCFA",
    type: "CDI",
    logo: "https://readdy.ai/api/search-image?query=Financial%20services%20company%20logo%2C%20professional%20banking%20and%20insurance%20brand%20identity%2C%20elegant%20design%20with%20gold%20and%20blue%20colors%2C%20trustworthy%20corporate%20image%2C%20classic%20business%20aesthetic&width=80&height=80&seq=logo2&orientation=squarish",
    posted: "Il y a 1 jour"
  },
  {
    title: "Comptable Senior",
    company: "Cabinet Expertise CI",
    location: "Abidjan, Marcory",
    salary: "500,000 - 700,000 FCFA",
    type: "CDI",
    logo: "https://readdy.ai/api/search-image?query=Accounting%20firm%20professional%20logo%2C%20expertise%20and%20trust%20in%20financial%20services%2C%20green%20and%20gray%20color%20scheme%2C%20calculator%20and%20graph%20elements%2C%20clean%20professional%20design%20representing%20reliability&width=80&height=80&seq=logo3&orientation=squarish",
    posted: "Il y a 3 jours"
  },
  {
    title: "Chef de Projet",
    company: "Orange Côte d'Ivoire",
    location: "Abidjan, Plateau",
    salary: "1,000,000 - 1,500,000 FCFA",
    type: "CDI",
    logo: "https://readdy.ai/api/search-image?query=Telecommunications%20company%20logo%20design%2C%20orange%20and%20white%20corporate%20colors%2C%20modern%20connectivity%20and%20communication%20theme%2C%20professional%20telecom%20brand%20identity%2C%20dynamic%20and%20innovative%20visual&width=80&height=80&seq=logo4&orientation=squarish",
    posted: "Il y a 1 jour"
  },
  {
    title: "Ingénieur Commercial",
    company: "Bolloré Transport",
    location: "Abidjan, Treichville",
    salary: "700,000 - 1,000,000 FCFA",
    type: "CDI",
    logo: "https://readdy.ai/api/search-image?query=Transport%20and%20logistics%20company%20logo%2C%20blue%20corporate%20identity%2C%20shipping%20and%20transportation%20industry%20branding%2C%20professional%20business%20design%20with%20modern%20typography%20and%20clean%20aesthetics&width=80&height=80&seq=logo5&orientation=squarish",
    posted: "Il y a 4 jours"
  },
  {
    title: "Assistante de Direction",
    company: "Société Générale CI",
    location: "Abidjan, Plateau",
    salary: "400,000 - 600,000 FCFA",
    type: "CDI",
    logo: "https://readdy.ai/api/search-image?query=International%20bank%20logo%20design%2C%20red%20and%20black%20corporate%20colors%2C%20professional%20banking%20brand%20identity%2C%20trustworthy%20financial%20institution%20visual%2C%20classic%20and%20elegant%20design%20approach&width=80&height=80&seq=logo6&orientation=squarish",
    posted: "Il y a 2 jours"
  }
];

export default function FeaturedJobs() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Offres d'emploi à la une
            </h2>
            <p className="text-xl text-gray-600">
              Découvrez les meilleures opportunités d'emploi en Côte d'Ivoire
            </p>
          </div>
          <Link href="/emplois">
            <button className="px-6 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors cursor-pointer whitespace-nowrap">
              Voir toutes les offres
            </button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredJobs.map((job, index) => (
            <div key={index} className="bg-white border border-gray-200 rounded-xl hover:shadow-lg transition-shadow p-6 cursor-pointer">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <img 
                    src={job.logo} 
                    alt={job.company}
                    className="w-12 h-12 rounded-lg object-cover"
                  />
                  <div>
                    <h3 className="font-semibold text-gray-900 text-lg">
                      {job.title}
                    </h3>
                    <p className="text-gray-600">
                      {job.company}
                    </p>
                  </div>
                </div>
                <span className="px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full font-medium">
                  {job.type}
                </span>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center text-gray-600">
                  <i className="ri-map-pin-line w-4 h-4 flex items-center justify-center mr-2"></i>
                  <span className="text-sm">{job.location}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <i className="ri-money-dollar-circle-line w-4 h-4 flex items-center justify-center mr-2"></i>
                  <span className="text-sm">{job.salary}</span>
                </div>
                <div className="flex items-center text-gray-500">
                  <i className="ri-time-line w-4 h-4 flex items-center justify-center mr-2"></i>
                  <span className="text-sm">{job.posted}</span>
                </div>
              </div>

              <div className="flex space-x-3">
                <button className="flex-1 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors cursor-pointer text-sm whitespace-nowrap">
                  Postuler
                </button>
                <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                  <i className="ri-heart-line w-4 h-4 flex items-center justify-center"></i>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}