'use client';

import { useState } from 'react';
import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import ChatBot from '../../components/ChatBot';

const articles = [
  {
    id: 1,
    title: "Comment réussir son entretien d'embauche en Côte d'Ivoire",
    excerpt: "Découvrez les techniques éprouvées pour impressionner les recruteurs ivoiriens et décrocher l'emploi de vos rêves.",
    author: "Marie Kouassi",
    category: "Entretien",
    readTime: "8 min",
    date: "15 Mars 2024",
    image: "https://readdy.ai/api/search-image?query=Professional%20job%20interview%20scene%20in%20modern%20office%20in%20Ivory%20Coast%2C%20African%20professional%20woman%20interviewing%20candidate%2C%20clean%20corporate%20environment%2C%20business%20meeting%20atmosphere&width=400&height=250&seq=article1&orientation=landscape",
    featured: true
  },
  {
    id: 2,
    title: "Rédiger un CV qui se démarque sur le marché ivoirien",
    excerpt: "Les secrets d'un CV percutant adapté aux attentes des employeurs en Côte d'Ivoire.",
    author: "Jean-Baptiste Traoré",
    category: "CV",
    readTime: "6 min",
    date: "12 Mars 2024",
    image: "https://readdy.ai/api/search-image?query=Professional%20CV%20writing%20workspace%2C%20modern%20resume%20templates%20on%20computer%20screen%2C%20clean%20desk%20with%20documents%2C%20career%20development%20tools%2C%20inspiring%20work%20environment&width=400&height=250&seq=article2&orientation=landscape",
    featured: true
  },
  {
    id: 3,
    title: "Les secteurs qui recrutent le plus en 2024",
    excerpt: "Tour d'horizon des domaines d'activité qui offrent le plus d'opportunités d'emploi cette année.",
    author: "Dr. Fatou Bamba",
    category: "Marché du travail",
    readTime: "10 min",
    date: "10 Mars 2024",
    image: "https://readdy.ai/api/search-image?query=Growing%20business%20sectors%20in%20Ivory%20Coast%2C%20modern%20office%20buildings%20and%20business%20districts%20in%20Abidjan%2C%20economic%20development%20and%20job%20opportunities%2C%20professional%20urban%20landscape&width=400&height=250&seq=article3&orientation=landscape",
    featured: false
  },
  {
    id: 4,
    title: "Négocier son salaire : stratégies et conseils",
    excerpt: "Comment aborder la question du salaire lors d'un entretien et obtenir la rémunération que vous méritez.",
    author: "Alassane Dramane",
    category: "Négociation",
    readTime: "7 min",
    date: "8 Mars 2024",
    image: "https://readdy.ai/api/search-image?query=Professional%20salary%20negotiation%20meeting%2C%20business%20people%20discussing%20compensation%20in%20modern%20office%2C%20handshake%20and%20agreement%20scene%2C%20professional%20business%20atmosphere&width=400&height=250&seq=article4&orientation=landscape",
    featured: false
  },
  {
    id: 5,
    title: "Développer son réseau professionnel en Côte d'Ivoire",
    excerpt: "L'importance du networking et comment construire un réseau solide dans votre domaine d'activité.",
    author: "Adjoua Koffi",
    category: "Networking",
    readTime: "9 min",
    date: "5 Mars 2024",
    image: "https://readdy.ai/api/search-image?query=Professional%20networking%20event%20in%20Ivory%20Coast%2C%20business%20people%20connecting%20and%20exchanging%20business%20cards%2C%20modern%20conference%20venue%2C%20professional%20networking%20atmosphere&width=400&height=250&seq=article5&orientation=landscape",
    featured: true
  },
  {
    id: 6,
    title: "Reconversion professionnelle : par où commencer ?",
    excerpt: "Guide pratique pour changer de carrière et réussir sa transition professionnelle.",
    author: "Yao Kouamé",
    category: "Carrière",
    readTime: "12 min",
    date: "3 Mars 2024",
    image: "https://readdy.ai/api/search-image?query=Career%20change%20and%20professional%20transition%20concept%2C%20person%20at%20crossroads%20making%20career%20decisions%2C%20inspiring%20transformation%20scene%2C%20professional%20development%20theme&width=400&height=250&seq=article6&orientation=landscape",
    featured: false
  },
  {
    id: 7,
    title: "Les compétences les plus recherchées en 2024",
    excerpt: "Identifiez les compétences clés à développer pour booster votre employabilité.",
    author: "Koffi Adjoumani",
    category: "Compétences",
    readTime: "8 min",
    date: "1er Mars 2024",
    image: "https://readdy.ai/api/search-image?query=In-demand%20skills%20training%20and%20professional%20development%2C%20people%20learning%20new%20technologies%20and%20skills%2C%20modern%20training%20center%2C%20skill%20development%20concept&width=400&height=250&seq=article7&orientation=landscape",
    featured: false
  },
  {
    id: 8,
    title: "Travailler à distance : avantages et défis",
    excerpt: "Tout ce qu'il faut savoir sur le télétravail et comment s'organiser efficacement.",
    author: "Awa Touré",
    category: "Télétravail",
    readTime: "6 min",
    date: "28 Février 2024",
    image: "https://readdy.ai/api/search-image?query=Remote%20work%20setup%20in%20modern%20home%20office%2C%20African%20professional%20working%20from%20home%20with%20laptop%2C%20comfortable%20productive%20workspace%2C%20work-life%20balance%20concept&width=400&height=250&seq=article8&orientation=landscape",
    featured: false
  }
];

const categories = ["Tous", "Entretien", "CV", "Marché du travail", "Négociation", "Networking", "Carrière", "Compétences", "Télétravail"];

export default function ConseilsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tous');
  const [email, setEmail] = useState('');

  const filteredArticles = articles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'Tous' || article.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const featuredArticles = articles.filter(article => article.featured);

  const handleNewsletterSignup = (e) => {
    e.preventDefault();
    if (email) {
      alert('Inscription newsletter confirmée ! Vous recevrez nos conseils carrière chaque semaine à votre adresse email.');
      setEmail('');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="bg-teal-600 py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white text-center mb-6">
            Conseils Carrière
          </h1>
          <p className="text-xl text-teal-100 text-center mb-8 max-w-3xl mx-auto">
            Articles d'experts pour développer votre carrière et réussir sur le marché du travail ivoirien
          </p>
        </div>
      </div>

      {featuredArticles.length > 0 && (
        <div className="bg-white py-12">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">
              Articles à la Une
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredArticles.slice(0, 3).map((article) => (
                <article key={article.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow cursor-pointer">
                  <img 
                    src={article.image} 
                    alt={article.title}
                    className="w-full h-48 object-cover object-top"
                  />
                  <div className="p-6">
                    <div className="flex items-center space-x-4 mb-3">
                      <span className="px-3 py-1 bg-teal-100 text-teal-800 text-sm rounded-full font-medium">
                        {article.category}
                      </span>
                      <span className="text-sm text-gray-500">{article.readTime} de lecture</span>
                    </div>
                    
                    <h3 className="font-bold text-gray-900 text-xl mb-3 line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="text-gray-600 mb-4 line-clamp-3">
                      {article.excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                          <i className="ri-user-line text-gray-600 text-sm"></i>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">{article.author}</p>
                          <p className="text-xs text-gray-500">{article.date}</p>
                        </div>
                      </div>
                      <button 
                        onClick={() => {
                          alert(`Ouverture de l'article : "${article.title}". La lecture complète sera bientôt disponible.`);
                        }}
                        className="text-teal-600 hover:text-teal-700 font-medium text-sm whitespace-nowrap"
                      >
                        Lire la suite
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1">
            <div className="flex flex-col md:flex-row gap-4 mb-8">
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Rechercher un article..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                />
              </div>
              <select 
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent pr-8"
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>

            <div className="space-y-6">
              {filteredArticles.map((article) => (
                <article key={article.id} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow cursor-pointer">
                  <div className="flex flex-col md:flex-row gap-6">
                    <img 
                      src={article.image} 
                      alt={article.title}
                      className="w-full md:w-48 h-32 object-cover object-top rounded-lg"
                    />
                    <div className="flex-1">
                      <div className="flex items-center space-x-4 mb-3">
                        <span className="px-3 py-1 bg-teal-100 text-teal-800 text-sm rounded-full font-medium">
                          {article.category}
                        </span>
                        <span className="text-sm text-gray-500">{article.readTime} de lecture</span>
                        {article.featured && (
                          <span className="px-2 py-1 bg-orange-100 text-orange-800 text-xs rounded-full font-medium">
                            À LA UNE
                          </span>
                        )}
                      </div>
                      
                      <h3 className="font-bold text-gray-900 text-xl mb-3">
                        {article.title}
                      </h3>
                      <p className="text-gray-600 mb-4">
                        {article.excerpt}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                            <i className="ri-user-line text-gray-600 text-sm"></i>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-900">{article.author}</p>
                            <p className="text-xs text-gray-500">{article.date}</p>
                          </div>
                        </div>
                        <button 
                          onClick={() => {
                            alert(`Ouverture de l'article : "${article.title}". La lecture complète sera bientôt disponible.`);
                          }}
                          className="px-4 py-2 text-teal-600 border border-teal-600 rounded-lg hover:bg-teal-50 transition-colors cursor-pointer whitespace-nowrap"
                        >
                          Lire l'article
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {filteredArticles.length === 0 && (
              <div className="text-center py-16">
                <i className="ri-article-line text-6xl text-gray-300 mb-4"></i>
                <h3 className="text-xl font-semibold text-gray-700 mb-2">Aucun article trouvé</h3>
                <p className="text-gray-500">Essayez de modifier vos critères de recherche</p>
              </div>
            )}
          </div>

          <div className="lg:w-80">
            <div className="space-y-6">
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Newsletter Carrière
                </h3>
                <p className="text-gray-600 mb-4">
                  Recevez chaque semaine nos meilleurs conseils carrière directement dans votre boîte mail.
                </p>
                <form onSubmit={handleNewsletterSignup} className="space-y-4">
                  <input
                    type="email"
                    placeholder="Votre adresse email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    required
                  />
                  <button
                    type="submit"
                    className="w-full py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors cursor-pointer font-medium whitespace-nowrap"
                  >
                    S'inscrire
                  </button>
                </form>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Catégories Populaires
                </h3>
                <div className="space-y-2">
                  {categories.slice(1).map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`w-full text-left px-3 py-2 rounded-lg transition-colors cursor-pointer ${
                        selectedCategory === category
                          ? 'bg-teal-100 text-teal-800'
                          : 'hover:bg-gray-100 text-gray-700'
                      }`}
                    >
                      {category}
                      <span className="float-right text-sm text-gray-500">
                        {articles.filter(a => a.category === category).length}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-teal-600 to-teal-700 rounded-xl shadow-lg p-6 text-white">
                <h3 className="text-xl font-bold mb-4">
                  Besoin d'aide personnalisée ?
                </h3>
                <p className="mb-4 text-teal-100">
                  Nos experts sont là pour vous accompagner dans votre recherche d'emploi.
                </p>
                <Link href="/contact">
                  <button className="w-full py-3 bg-white text-teal-600 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer font-medium whitespace-nowrap">
                    Nous contacter
                  </button>
                </Link>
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