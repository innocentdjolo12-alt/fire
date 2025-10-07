'use client';

import { useState } from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import ChatBot from '../../components/ChatBot';

const books = [
  {
    id: 1,
    title: "Guide de l'Entretien d'Embauche",
    author: "Marie Kouassi",
    category: "Développement Personnel",
    type: "Livre",
    price: "15,000 FCFA",
    image: "https://readdy.ai/api/search-image?query=Professional%20interview%20guide%20book%20cover%20in%20French%2C%20career%20development%20book%20for%20African%20job%20market%2C%20clean%20modern%20book%20design%20with%20business%20theme%2C%20professional%20colors%20and%20typography&width=300&height=400&seq=book1&orientation=portrait",
    description: "Guide complet pour réussir vos entretiens d'embauche avec des conseils pratiques adaptés au marché ivoirien.",
    pages: 150,
    language: "Français",
    bestseller: true
  },
  {
    id: 2,
    title: "Formation Excel Avancé",
    author: "Tech Academy CI",
    category: "Informatique",
    type: "Clé USB",
    price: "25,000 FCFA",
    image: "https://readdy.ai/api/search-image?query=USB%20drive%20with%20Excel%20training%20content%2C%20professional%20computer%20training%20materials%2C%20modern%20tech%20educational%20product%2C%20blue%20and%20green%20colors%20representing%20digital%20learning&width=300&height=400&seq=usb1&orientation=portrait",
    description: "Formation complète Excel avec exercices pratiques, macros et tableaux de bord. Plus de 50 heures de contenu vidéo.",
    duration: "50 heures",
    language: "Français",
    bestseller: false
  },
  {
    id: 3,
    title: "Entrepreneuriat en Afrique",
    author: "Alassane Dramane Ouattara",
    category: "Business",
    type: "Livre",
    price: "20,000 FCFA",
    image: "https://readdy.ai/api/search-image?query=African%20entrepreneurship%20book%20cover%2C%20business%20development%20in%20Africa%2C%20professional%20book%20design%20with%20African%20colors%2C%20inspiring%20business%20success%20theme&width=300&height=400&seq=book2&orientation=portrait",
    description: "Les clés du succès entrepreneurial en Afrique avec des études de cas d'entrepreneurs ivoiriens.",
    pages: 280,
    language: "Français",
    bestseller: true
  },
  {
    id: 4,
    title: "Comptabilité SYSCOHADA",
    author: "Cabinet Expert CI",
    category: "Finance",
    type: "Livre",
    price: "30,000 FCFA",
    image: "https://readdy.ai/api/search-image?query=SYSCOHADA%20accounting%20book%20cover%2C%20West%20African%20accounting%20standards%2C%20professional%20finance%20textbook%2C%20formal%20business%20education%20design%20with%20green%20and%20gold%20colors&width=300&height=400&seq=book3&orientation=portrait",
    description: "Manuel complet de comptabilité selon les normes SYSCOHADA avec exercices corrigés.",
    pages: 450,
    language: "Français",
    bestseller: false
  },
  {
    id: 5,
    title: "Formation Marketing Digital",
    author: "Digital School Abidjan",
    category: "Marketing",
    type: "Clé USB",
    price: "35,000 FCFA",
    image: "https://readdy.ai/api/search-image?query=Digital%20marketing%20training%20USB%20drive%2C%20social%20media%20and%20online%20marketing%20course%20materials%2C%20modern%20tech%20educational%20product%20with%20vibrant%20digital%20colors&width=300&height=400&seq=usb2&orientation=portrait",
    description: "Formation complète en marketing digital : SEO, réseaux sociaux, publicité en ligne. 40 heures de formation.",
    duration: "40 heures",
    language: "Français",
    bestseller: true
  },
  {
    id: 6,
    title: "Leadership et Management",
    author: "Dr. Fatou Bamba",
    category: "Management",
    type: "Livre",
    price: "18,000 FCFA",
    image: "https://readdy.ai/api/search-image?query=Leadership%20and%20management%20book%20cover%2C%20African%20business%20leadership%2C%20professional%20development%20book%20with%20inspiring%20design%2C%20corporate%20colors%20and%20professional%20typography&width=300&height=400&seq=book4&orientation=portrait",
    description: "Développez vos compétences de leader avec des techniques de management adaptées au contexte africain.",
    pages: 200,
    language: "Français",
    bestseller: false
  },
  {
    id: 7,
    title: "Gestion de Projet Agile",
    author: "PMI Côte d'Ivoire",
    category: "Management",
    type: "Clé USB",
    price: "40,000 FCFA",
    image: "https://readdy.ai/api/search-image?query=Agile%20project%20management%20training%20USB%2C%20professional%20project%20management%20course%20materials%2C%20modern%20business%20education%20product%20with%20blue%20and%20orange%20colors&width=300&height=400&seq=usb3&orientation=portrait",
    description: "Formation certifiante en gestion de projet agile avec outils pratiques et méthodologies Scrum.",
    duration: "35 heures",
    language: "Français",
    bestseller: true
  },
  {
    id: 8,
    title: "Droit du Travail Ivoirien",
    author: "Maître Adjoua Koffi",
    category: "Juridique",
    type: "Livre",
    price: "25,000 FCFA",
    image: "https://readdy.ai/api/search-image?query=Ivorian%20labor%20law%20book%20cover%2C%20legal%20textbook%20for%20Ivory%20Coast%20employment%20law%2C%20professional%20juridical%20book%20design%20with%20formal%20colors%20and%20legal%20symbols&width=300&height=400&seq=book5&orientation=portrait",
    description: "Guide pratique du droit du travail en Côte d'Ivoire avec jurisprudences et cas pratiques.",
    pages: 320,
    language: "Français",
    bestseller: false
  }
];

const categories = ["Tous", "Développement Personnel", "Informatique", "Business", "Finance", "Marketing", "Management", "Juridique"];
const types = ["Tous", "Livre", "Clé USB"];

export default function Bibliotheque() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tous');
  const [selectedType, setSelectedType] = useState('Tous');
  const [showFilters, setShowFilters] = useState(false);

  const filteredBooks = books.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         book.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'Tous' || book.category === selectedCategory;
    const matchesType = selectedType === 'Tous' || book.type === selectedType;
    
    return matchesSearch && matchesCategory && matchesType;
  });

  const bestsellers = books.filter(book => book.bestseller);

  const handleOrder = (book) => {
    alert(`Commande "${book.title}" confirmée ! Vous serez contacté au +225 05 74 91 34 26 dans les 24h pour finaliser le paiement et la livraison.`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="bg-teal-600 py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white text-center mb-6">
            Bibliothèque de Formation
          </h1>
          <p className="text-xl text-teal-100 text-center mb-8 max-w-3xl mx-auto">
            Livres et supports de formation pour développer vos compétences professionnelles
          </p>
          
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-lg p-6 shadow-xl">
              <div className="flex flex-col md:flex-row gap-4 mb-4">
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder="Rechercher un livre ou une formation..."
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
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-gray-200">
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
                    <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
                    <select 
                      value={selectedType}
                      onChange={(e) => setSelectedType(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent pr-8 text-sm"
                    >
                      {types.map(type => (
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

      {bestsellers.length > 0 && (
        <div className="bg-orange-50 py-12">
          <div className="container mx-auto px-4">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Meilleures Ventes
              </h2>
              <p className="text-gray-600">
                Les ressources les plus populaires de notre bibliothèque
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {bestsellers.map((book) => (
                <div key={book.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                  <div className="relative">
                    <img 
                      src={book.image} 
                      alt={book.title}
                      className="w-full h-64 object-cover object-top"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="px-3 py-1 bg-orange-500 text-white text-xs font-bold rounded-full">
                        BESTSELLER
                      </span>
                    </div>
                    <div className="absolute top-3 right-3">
                      <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                        book.type === 'Livre' 
                          ? 'bg-blue-100 text-blue-800' 
                          : 'bg-green-100 text-green-800'
                      }`}>
                        {book.type}
                      </span>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-gray-900 text-lg mb-2 line-clamp-2">
                      {book.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-3">{book.author}</p>
                    <p className="text-gray-700 text-sm mb-4 line-clamp-3">
                      {book.description}
                    </p>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xl font-bold text-teal-600">
                        {book.price}
                      </span>
                      <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                        {book.category}
                      </span>
                    </div>
                    <button 
                      onClick={() => handleOrder(book)}
                      className="w-full px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors cursor-pointer font-medium whitespace-nowrap"
                    >
                      Commander
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-gray-900">
            Catalogue complet ({filteredBooks.length} ressources)
          </h2>
          <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent pr-8 text-sm">
            <option>Plus récent</option>
            <option>Prix croissant</option>
            <option>Prix décroissant</option>
            <option>Mieux notés</option>
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredBooks.map((book) => (
            <div key={book.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="relative">
                <img 
                  src={book.image} 
                  alt={book.title}
                  className="w-full h-64 object-cover object-top"
                />
                {book.bestseller && (
                  <div className="absolute top-3 left-3">
                    <span className="px-3 py-1 bg-orange-500 text-white text-xs font-bold rounded-full">
                      BESTSELLER
                    </span>
                  </div>
                )}
                <div className="absolute top-3 right-3">
                  <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                    book.type === 'Livre' 
                      ? 'bg-blue-100 text-blue-800' 
                      : 'bg-green-100 text-green-800'
                  }`}>
                    {book.type}
                  </span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-gray-900 text-lg mb-2 line-clamp-2">
                  {book.title}
                </h3>
                <p className="text-gray-600 text-sm mb-3">{book.author}</p>
                <p className="text-gray-700 text-sm mb-4 line-clamp-3">
                  {book.description}
                </p>
                
                <div className="space-y-2 mb-4 text-xs text-gray-600">
                  {book.pages && (
                    <div className="flex items-center">
                      <i className="ri-file-text-line w-4 h-4 flex items-center justify-center mr-2"></i>
                      <span>{book.pages} pages</span>
                    </div>
                  )}
                  {book.duration && (
                    <div className="flex items-center">
                      <i className="ri-time-line w-4 h-4 flex items-center justify-center mr-2"></i>
                      <span>{book.duration}</span>
                    </div>
                  )}
                  <div className="flex items-center">
                    <i className="ri-translate-line w-4 h-4 flex items-center justify-center mr-2"></i>
                    <span>{book.language}</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xl font-bold text-teal-600">
                    {book.price}
                  </span>
                  <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                    {book.category}
                  </span>
                </div>
                
                <div className="flex space-x-2">
                  <button 
                    onClick={() => handleOrder(book)}
                    className="flex-1 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors cursor-pointer font-medium text-sm whitespace-nowrap"
                  >
                    Commander
                  </button>
                  <button className="px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                    <i className="ri-heart-line w-4 h-4 flex items-center justify-center"></i>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredBooks.length === 0 && (
          <div className="text-center py-16">
            <i className="ri-book-line text-6xl text-gray-300 mb-4"></i>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">Aucune ressource trouvée</h3>
            <p className="text-gray-500">Essayez de modifier vos critères de recherche</p>
          </div>
        )}

        <div className="mt-12 bg-blue-50 rounded-xl p-8 text-center">
          <div className="max-w-2xl mx-auto">
            <i className="ri-information-line text-4xl text-blue-600 mb-4"></i>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Information importante
            </h3>
            <p className="text-gray-700 mb-6">
              Le paiement ne se fait pas directement sur le site. Après avoir passé votre commande, 
              vous serez contacté pour finaliser le paiement et organiser la livraison.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <div className="flex items-center space-x-2 text-gray-600">
                <i className="ri-phone-line w-5 h-5 flex items-center justify-center"></i>
                <span>+2250574913426</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-600">
                <i className="ri-mail-line w-5 h-5 flex items-center justify-center"></i>
                <span>euniceyohou.aip@gmail.com</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
      <ChatBot />
    </div>
  );
}