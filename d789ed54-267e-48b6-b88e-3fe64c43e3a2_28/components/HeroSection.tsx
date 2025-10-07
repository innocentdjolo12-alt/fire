'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const slides = [
  {
    title: "Trouvez votre emploi idéal en Côte d'Ivoire",
    subtitle: "Connectez-vous avec les meilleures entreprises ivoiriennes et lancez votre carrière professionnelle",
    cta: "Chercher un emploi",
    ctaLink: "/emplois",
    background: "https://readdy.ai/api/search-image?query=Professional%20African%20business%20people%20in%20modern%20office%20environment%20in%20Ivory%20Coast%2C%20diverse%20team%20working%20together%2C%20modern%20corporate%20setting%2C%20clean%20professional%20atmosphere%2C%20vibrant%20colors%20representing%20success%20and%20growth%2C%20warm%20lighting%2C%20contemporary%20African%20business%20culture&width=1200&height=600&seq=hero1&orientation=landscape"
  },
  {
    title: "Formations professionnelles certifiantes",
    subtitle: "Développez vos compétences avec nos formations académiques et non-académiques adaptées au marché ivoirien",
    cta: "Voir les formations",
    ctaLink: "/formations",
    background: "https://readdy.ai/api/search-image?query=African%20students%20in%20modern%20training%20classroom%20in%20Ivory%20Coast%2C%20professional%20development%20workshop%2C%20people%20learning%20new%20skills%2C%20bright%20educational%20environment%2C%20technology%20and%20books%2C%20inspiring%20learning%20atmosphere%2C%20warm%20natural%20lighting&width=1200&height=600&seq=hero2&orientation=landscape"
  },
  {
    title: "Créez votre CV professionnel gratuitement",
    subtitle: "Utilisez nos templates modernes pour créer un CV qui vous démarque auprès des recruteurs ivoiriens",
    cta: "Créer mon CV",
    ctaLink: "/cv-builder",
    background: "https://readdy.ai/api/search-image?query=Modern%20professional%20CV%20creation%20workspace%2C%20clean%20desk%20with%20laptop%20showing%20resume%20template%2C%20professional%20documents%2C%20African%20person%20working%20on%20career%20development%2C%20bright%20organized%20office%20space%2C%20success-oriented%20environment&width=1200&height=600&seq=hero3&orientation=landscape"
  }
];

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [location, setLocation] = useState('');

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <section className="relative h-[600px] bg-gray-900 overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${slide.background})` }}
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
      ))}

      <div className="relative z-10 container mx-auto px-4 h-full flex items-center">
        <div className="w-full max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            {slides[currentSlide].title}
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl">
            {slides[currentSlide].subtitle}
          </p>

          <div className="bg-white rounded-lg p-6 mb-8 shadow-xl max-w-4xl">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Titre du poste, mots-clés..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm"
                />
              </div>
              <div className="flex-1">
                <select 
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent pr-8 text-sm"
                >
                  <option value="">Toutes les villes</option>
                  <option value="abidjan">Abidjan</option>
                  <option value="bouake">Bouaké</option>
                  <option value="yamoussoukro">Yamoussoukro</option>
                  <option value="korhogo">Korhogo</option>
                  <option value="san-pedro">San-Pédro</option>
                  <option value="daloa">Daloa</option>
                </select>
              </div>
              <Link href="/emplois">
                <button className="px-8 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors cursor-pointer whitespace-nowrap flex items-center space-x-2">
                  <i className="ri-search-line w-5 h-5 flex items-center justify-center"></i>
                  <span>Rechercher</span>
                </button>
              </Link>
            </div>
          </div>

          <Link href={slides[currentSlide].ctaLink}>
            <button className="px-8 py-4 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors cursor-pointer text-lg font-semibold whitespace-nowrap">
              {slides[currentSlide].cta}
            </button>
          </Link>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-colors cursor-pointer ${
              index === currentSlide ? 'bg-white' : 'bg-white/50'
            }`}
          />
        ))}
      </div>
    </section>
  );
}