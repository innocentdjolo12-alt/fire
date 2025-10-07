
'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import ChatBot from '../../components/ChatBot';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export default function FormationsPage() {
  const [formations, setFormations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('Toutes');
  const [user, setUser] = useState(null);
  
  const supabase = createClient(supabaseUrl, supabaseAnonKey);

  const categories = [
    'Toutes',
    'Informatique',
    'Marketing',
    'Design',
    'Langues',
    'Finance',
    'Management',
    'Entrepreneuriat',
    'Artisanat'
  ];

  useEffect(() => {
    checkUser();
    loadFormations();
  }, []);

  const checkUser = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    setUser(user);
  };

  const loadFormations = async () => {
    try {
      const { data, error } = await supabase
        .from('formations')
        .select(`
          *,
          formateurs:formation_formateurs(
            formateur:formateurs(nom, prenom, specialisation)
          ),
          sessions(id, date_debut, date_fin, lieu, places_disponibles)
        `)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Erreur lors du chargement des formations:', error);
      } else {
        setFormations(data || []);
      }
    } catch (err) {
      console.error('Erreur:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleInscription = async (formationId) => {
    if (!user) {
      alert('Vous devez être connecté pour vous inscrire à une formation. Veuillez vous connecter ou créer un compte.');
      window.location.href = '/connexion';
      return;
    }

    try {
      // Vérifier si l'utilisateur est déjà inscrit
      const { data: existingInscription } = await supabase
        .from('inscriptions')
        .select('id')
        .eq('candidat_id', user.id)
        .eq('formation_id', formationId)
        .single();

      if (existingInscription) {
        alert('Vous êtes déjà inscrit à cette formation !');
        return;
      }

      // Créer l'inscription
      const { error } = await supabase
        .from('inscriptions')
        .insert([{
          candidat_id: user.id,
          formation_id: formationId,
          date_inscription: new Date().toISOString(),
          statut: 'En attente'
        }]);

      if (error) {
        console.error('Erreur inscription:', error);
        alert('Erreur lors de l\'inscription. Veuillez réessayer.');
      } else {
        alert('✅ Inscription réussie ! Vous recevrez une confirmation par email.');
      }
    } catch (err) {
      console.error('Erreur:', err);
      alert('Une erreur est survenue. Veuillez réessayer.');
    }
  };

  const filteredFormations = formations.filter(formation => 
    selectedCategory === 'Toutes' || formation.categorie === selectedCategory
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="container mx-auto px-4 py-12">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Chargement des formations...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="bg-teal-600 py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white text-center mb-6">
            Formations Professionnelles
          </h1>
          <p className="text-xl text-teal-100 text-center mb-8 max-w-3xl mx-auto">
            Développez vos compétences avec nos formations certifiantes et nos experts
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
                className={`px-4 py-2 rounded-full font-medium transition-colors whitespace-nowrap ${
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

        {/* Liste des formations */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFormations.map((formation) => (
            <div key={formation.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="relative">
                <img
                  src={`https://readdy.ai/api/search-image?query=Professional%20training%20course%20in%20$%7Bformation.categorie%7D%2C%20modern%20classroom%20setting%2C%20students%20learning%2C%20educational%20environment%2C%20professional%20development&width=400&height=200&seq=formation${formation.id}&orientation=landscape`}
                  alt={formation.titre}
                  className="w-full h-48 object-cover object-top"
                />
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    formation.type === 'Gratuite' 
                      ? 'bg-green-100 text-green-800'
                      : 'bg-blue-100 text-blue-800'
                  }`}>
                    {formation.type}
                  </span>
                </div>
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 bg-white/90 rounded-full text-xs font-medium text-gray-700">
                    {formation.categorie}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {formation.titre}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {formation.description}
                </p>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <i className="ri-time-line w-4 h-4 flex items-center justify-center mr-2"></i>
                    <span>Durée: {formation.duree_heures}h</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <i className="ri-medal-line w-4 h-4 flex items-center justify-center mr-2"></i>
                    <span>Niveau: {formation.niveau}</span>
                  </div>
                  {formation.formateurs && formation.formateurs.length > 0 && (
                    <div className="flex items-center text-sm text-gray-600">
                      <i className="ri-user-line w-4 h-4 flex items-center justify-center mr-2"></i>
                      <span>
                        Formateur: {formation.formateurs[0].formateur.prenom} {formation.formateurs[0].formateur.nom}
                      </span>
                    </div>
                  )}
                </div>

                {formation.sessions && formation.sessions.length > 0 && (
                  <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">Prochaine session</h4>
                    <div className="text-sm text-gray-600 space-y-1">
                      <div className="flex items-center">
                        <i className="ri-calendar-line w-4 h-4 flex items-center justify-center mr-2"></i>
                        <span>
                          {new Date(formation.sessions[0].date_debut).toLocaleDateString('fr-FR')} - {' '}
                          {new Date(formation.sessions[0].date_fin).toLocaleDateString('fr-FR')}
                        </span>
                      </div>
                      <div className="flex items-center">
                        <i className="ri-map-pin-line w-4 h-4 flex items-center justify-center mr-2"></i>
                        <span>{formation.sessions[0].lieu}</span>
                      </div>
                      <div className="flex items-center">
                        <i className="ri-group-line w-4 h-4 flex items-center justify-center mr-2"></i>
                        <span>{formation.sessions[0].places_disponibles} places disponibles</span>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold text-teal-600">
                    {formation.prix === 0 ? 'Gratuit' : `${formation.prix.toLocaleString()} FCFA`}
                  </div>
                  <button
                    onClick={() => handleInscription(formation.id)}
                    className="px-6 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors cursor-pointer font-medium whitespace-nowrap"
                  >
                    S'inscrire
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredFormations.length === 0 && (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-book-line text-3xl text-gray-400"></i>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Aucune formation trouvée
            </h3>
            <p className="text-gray-600">
              Aucune formation disponible dans cette catégorie pour le moment.
            </p>
          </div>
        )}

        {/* Section CTA */}
        <div className="mt-16 bg-gradient-to-r from-teal-600 to-blue-600 rounded-2xl p-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">
            Vous êtes formateur ?
          </h2>
          <p className="text-xl mb-6 opacity-90">
            Partagez votre expertise et créez vos propres formations
          </p>
          <Link
            href="/inscription"
            className="inline-block px-8 py-3 bg-white text-teal-600 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer font-semibold whitespace-nowrap"
          >
            Devenir formateur
          </Link>
        </div>
      </div>

      <Footer />
      <ChatBot />
    </div>
  );
}
