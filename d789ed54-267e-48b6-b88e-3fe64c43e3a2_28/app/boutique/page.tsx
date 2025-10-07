'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import ChatBot from '../../components/ChatBot';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

interface Article {
  id: string;
  nom: string;
  description: string;
  prix: number;
  categorie: string;
  stock: number;
  statut: string;
  created_at: string;
}

export default function BoutiquePage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('Tous');
  const [user, setUser] = useState<any>(null);
  
  const supabase = createClient(supabaseUrl, supabaseAnonKey);

  const categories = ['Tous', 'Livre', 'Formation', 'Template', 'Accès'];

  useEffect(() => {
    checkUser();
    loadArticles();
  }, []);

  const checkUser = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    setUser(user);
  };

  const loadArticles = async () => {
    try {
      const { data, error } = await supabase
        .from('articles')
        .select('*')
        .eq('statut', 'actif')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Erreur lors du chargement des articles:', error);
      } else {
        setArticles(data || []);
      }
    } catch (err) {
      console.error('Erreur:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCommander = async (articleId: string, articleNom: string) => {
    if (!user) {
      alert('Vous devez être connecté pour commander. Veuillez vous connecter ou créer un compte.');
      window.location.href = '/connexion';
      return;
    }

    try {
      const { error } = await supabase
        .from('commandes')
        .insert([{
          candidat_id: user.id,
          article_id: articleId,
          date_commande: new Date().toISOString(),
          statut: 'En attente',
          quantite: 1
        }]);

      if (error) {
        console.error('Erreur commande:', error);
        alert('Erreur lors de la commande. Veuillez réessayer.');
      } else {
        alert(`✅ Commande réussie pour "${articleNom}" ! L'admin vous contactera pour la livraison et vous fournir la clé d'accès.`);
      }
    } catch (err) {
      console.error('Erreur:', err);
      alert('Une erreur est survenue. Veuillez réessayer.');
    }
  };

  const filteredArticles = articles.filter(article => 
    selectedCategory === 'Tous' || article.categorie === selectedCategory
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="container mx-auto px-4 py-12">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Chargement de la boutique...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="bg-gradient-to-r from-teal-600 to-blue-600 py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white text-center mb-6">
            Boutique Job & Career
          </h1>
          <p className="text-xl text-teal-100 text-center mb-8 max-w-3xl mx-auto">
            Découvrez nos livres, formations digitales et outils pour booster votre carrière
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Filtres par catégorie */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Catégories</h2>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  selectedCategory === category
                    ? 'bg-teal-600 text-white'
                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Liste des articles */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-product-shop>
          {filteredArticles.map((article) => (
            <div key={article.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="relative">
                <img
                  src={`https://readdy.ai/api/search-image?query=Professional%20$%7Barticle.categorie.toLowerCase%28%29%7D%20book%20cover%20design%2C%20modern%20educational%20material%2C%20professional%20development%20resource%2C%20clean%20minimalist%20design%20with%20vibrant%20colors%20and%20African%20business%20context&width=400&height=250&seq=article${article.id}&orientation=landscape`}
                  alt={article.nom}
                  className="w-full h-48 object-cover object-top"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-teal-600 text-white rounded-full text-xs font-medium">
                    {article.categorie}
                  </span>
                </div>
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 bg-white/90 rounded-full text-xs font-medium text-gray-700">
                    Stock: {article.stock}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {article.nom}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {article.description.split('Clé d\'accès:')[0].trim()}
                </p>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <i className="ri-price-tag-line w-4 h-4 flex items-center justify-center mr-2"></i>
                    <span>Prix: {article.prix.toLocaleString()} FCFA</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <i className="ri-stack-line w-4 h-4 flex items-center justify-center mr-2"></i>
                    <span>Disponible: {article.stock} unités</span>
                  </div>
                  {article.description.includes('Clé d\'accès:') && (
                    <div className="flex items-center text-sm text-teal-600">
                      <i className="ri-key-line w-4 h-4 flex items-center justify-center mr-2"></i>
                      <span>Clé d'accès incluse</span>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between mt-6">
                  <div className="text-2xl font-bold text-teal-600">
                    {article.prix.toLocaleString()} FCFA
                  </div>
                  <button
                    onClick={() => handleCommander(article.id, article.nom)}
                    disabled={article.stock === 0}
                    className={`px-6 py-2 rounded-lg font-medium whitespace-nowrap cursor-pointer transition-colors ${
                      article.stock > 0
                        ? 'bg-teal-600 text-white hover:bg-teal-700'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    {article.stock > 0 ? 'Commander' : 'Rupture'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredArticles.length === 0 && (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-shopping-bag-line text-3xl text-gray-400"></i>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Aucun article trouvé
            </h3>
            <p className="text-gray-600">
              Aucun article disponible dans cette catégorie pour le moment.
            </p>
          </div>
        )}

        {/* Section informative */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">
            Comment ça marche ?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-shopping-cart-line text-2xl"></i>
              </div>
              <h3 className="font-semibold mb-2">1. Commandez</h3>
              <p className="text-sm opacity-90">Sélectionnez vos articles et passez commande</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-phone-line text-2xl"></i>
              </div>
              <h3 className="font-semibold mb-2">2. Contact</h3>
              <p className="text-sm opacity-90">L'admin vous contacte pour la livraison</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-key-line text-2xl"></i>
              </div>
              <h3 className="font-semibold mb-2">3. Recevez</h3>
              <p className="text-sm opacity-90">Obtenez votre clé d'accès et profitez</p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
      <ChatBot />
    </div>
  );
}