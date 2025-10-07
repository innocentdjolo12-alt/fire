
'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import Link from 'next/link';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export default function AdminPage() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('formations');
  const [formations, setFormations] = useState<any[]>([]);
  const [formateurs, setFormateurs] = useState<any[]>([]);
  const [newFormation, setNewFormation] = useState({
    titre: '',
    description: '',
    prix: 0,
    duree_heures: 0,
    niveau: 'Débutant',
    categorie: 'Informatique',
    type: 'Certifiante'
  });
  
  const supabase = createClient(supabaseUrl, supabaseAnonKey);

  useEffect(() => {
    checkAdmin();
  }, []);

  const checkAdmin = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user || user.email !== 'adminjobcareer@gmail.com') {
        window.location.href = '/connexion';
        return;
      }

      setUser(user);
      await loadData();
    } catch (error) {
      console.error('Erreur:', error);
      window.location.href = '/connexion';
    } finally {
      setLoading(false);
    }
  };

  const loadData = async () => {
    try {
      // Charger les formations
      const { data: formationsData } = await supabase
        .from('formations')
        .select('*')
        .order('created_at', { ascending: false });

      setFormations(formationsData || []);

      // Charger les formateurs
      const { data: formateursData } = await supabase
        .from('formateurs')
        .select('*')
        .order('created_at', { ascending: false });

      setFormateurs(formateursData || []);
    } catch (error) {
      console.error('Erreur chargement données:', error);
    }
  };

  const createFormation = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const { data, error } = await supabase
        .from('formations')
        .insert([newFormation])
        .select()
        .single();

      if (error) {
        console.error('Erreur formation:', error);
        alert('Erreur lors de la création de la formation');
        return;
      }

      // Assigner automatiquement un formateur disponible
      if (formateurs.length > 0) {
        const formateurDisponible = formateurs.find(f => 
          f.specialisation?.toLowerCase().includes(newFormation.categorie.toLowerCase())
        ) || formateurs[0];

        await supabase
          .from('formation_formateurs')
          .insert([{
            formation_id: data.id,
            formateur_id: formateurDisponible.id
          }]);
      }

      // Créer une session automatiquement
      const dateDebut = new Date();
      dateDebut.setDate(dateDebut.getDate() + 14); // Dans 2 semaines
      const dateFin = new Date(dateDebut);
      dateFin.setDate(dateFin.getDate() + Math.ceil(newFormation.duree_heures / 8)); // Durée en jours

      await supabase
        .from('sessions')
        .insert([{
          formation_id: data.id,
          date_debut: dateDebut.toISOString(),
          date_fin: dateFin.toISOString(),
          lieu: 'Centre de Formation Job & Career, Abidjan',
          places_disponibles: 20
        }]);

      alert('✅ Formation créée avec succès et formateur assigné automatiquement !');
      setNewFormation({
        titre: '',
        description: '',
        prix: 0,
        duree_heures: 0,
        niveau: 'Débutant',
        categorie: 'Informatique',
        type: 'Certifiante'
      });
      loadData();
    } catch (err) {
      console.error('Erreur:', err);
      alert('Erreur lors de la création');
    }
  };

  const createAutoFormateur = async () => {
    const formateurAuto = {
      nom: 'Expert',
      prenom: 'Formation',
      email: `expert.formation.${Date.now()}@jobcareer.ci`,
      telephone: '+225 01 00 00 00',
      specialisation: 'Formation Professionnelle',
      experience_annees: '5-10',
      certifications: 'Certifié Formateur Professionnel'
    };

    try {
      const { error } = await supabase
        .from('formateurs')
        .insert([formateurAuto]);

      if (error) {
        console.error('Erreur formateur:', error);
        alert('Erreur lors de la création du formateur automatique');
        return;
      }

      alert('✅ Formateur automatique créé avec succès !');
      loadData();
    } catch (err) {
      console.error('Erreur:', err);
      alert('Erreur lors de la création');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="container mx-auto px-4 py-12">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Chargement de l'interface admin...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Interface Administrateur
              </h1>
              <p className="text-gray-600">Gestion des formations et du système automatique</p>
            </div>
            <Link
              href="/dashboard"
              className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors cursor-pointer whitespace-nowrap"
            >
              <i className="ri-dashboard-line w-4 h-4 flex items-center justify-center mr-2 inline"></i>
              Retour Dashboard
            </Link>
          </div>
        </div>

        {/* Onglets */}
        <div className="bg-white rounded-xl shadow-lg mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              <button
                onClick={() => setActiveTab('formations')}
                className={`py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap cursor-pointer ${
                  activeTab === 'formations'
                    ? 'border-teal-500 text-teal-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                Créer Formation
              </button>
              <button
                onClick={() => setActiveTab('formateurs')}
                className={`py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap cursor-pointer ${
                  activeTab === 'formateurs'
                    ? 'border-teal-500 text-teal-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                Formateurs ({formateurs.length})
              </button>
              <button
                onClick={() => setActiveTab('liste')}
                className={`py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap cursor-pointer ${
                  activeTab === 'liste'
                    ? 'border-teal-500 text-teal-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                Formations ({formations.length})
              </button>
            </nav>
          </div>

          <div className="p-6">
            {/* Créer formation */}
            {activeTab === 'formations' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Créer une nouvelle formation
                </h2>
                <form onSubmit={createFormation} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Titre de la formation *
                      </label>
                      <input
                        type="text"
                        required
                        value={newFormation.titre}
                        onChange={(e) => setNewFormation({...newFormation, titre: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                        placeholder="Ex: Développement Web Full-Stack"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Catégorie *
                      </label>
                      <select
                        required
                        value={newFormation.categorie}
                        onChange={(e) => setNewFormation({...newFormation, categorie: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent pr-8"
                      >
                        <option value="Informatique">Informatique</option>
                        <option value="Marketing">Marketing</option>
                        <option value="Design">Design</option>
                        <option value="Finance">Finance</option>
                        <option value="Management">Management</option>
                        <option value="Langues">Langues</option>
                        <option value="Entrepreneuriat">Entrepreneuriat</option>
                        <option value="Artisanat">Artisanat</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Description complète *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={newFormation.description}
                      onChange={(e) => setNewFormation({...newFormation, description: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      placeholder="Décrivez les objectifs, le contenu et les bénéfices de la formation..."
                      maxLength={500}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Prix (FCFA) *
                      </label>
                      <input
                        type="number"
                        required
                        min="0"
                        value={newFormation.prix}
                        onChange={(e) => setNewFormation({...newFormation, prix: parseInt(e.target.value) || 0})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                        placeholder="0 pour gratuit"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Durée (heures) *
                      </label>
                      <input
                        type="number"
                        required
                        min="1"
                        value={newFormation.duree_heures}
                        onChange={(e) => setNewFormation({...newFormation, duree_heures: parseInt(e.target.value) || 0})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                        placeholder="Ex: 40"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Niveau *
                      </label>
                      <select
                        required
                        value={newFormation.niveau}
                        onChange={(e) => setNewFormation({...newFormation, niveau: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent pr-8"
                      >
                        <option value="Débutant">Débutant</option>
                        <option value="Intermédiaire">Intermédiaire</option>
                        <option value="Avancé">Avancé</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors cursor-pointer font-semibold whitespace-nowrap"
                  >
                    Créer la formation (Système automatique)
                  </button>
                </form>

                <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <h3 className="font-medium text-blue-800 mb-2">Système automatique activé :</h3>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• Formation créée et publiée automatiquement</li>
                    <li>• Formateur assigné selon la spécialisation</li>
                    <li>• Session programmée dans 2 semaines</li>
                    <li>• 20 places disponibles par défaut</li>
                  </ul>
                </div>
              </div>
            )}

            {/* Gestion des formateurs */}
            {activeTab === 'formateurs' && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">
                    Formateurs disponibles
                  </h2>
                  <button
                    onClick={createAutoFormateur}
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors cursor-pointer font-medium whitespace-nowrap"
                  >
                    Créer formateur automatique
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {formateurs.map((formateur) => (
                    <div key={formateur.id} className="border border-gray-200 rounded-lg p-4">
                      <h3 className="font-semibold text-gray-900 mb-2">
                        {formateur.prenom} {formateur.nom}
                      </h3>
                      <div className="text-sm text-gray-600 space-y-1">
                        <p>Email: {formateur.email}</p>
                        <p>Téléphone: {formateur.telephone}</p>
                        <p>Spécialisation: {formateur.specialisation}</p>
                        <p>Expérience: {formateur.experience_annees} ans</p>
                        {formateur.certifications && (
                          <p>Certifications: {formateur.certifications}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {formateurs.length === 0 && (
                  <div className="text-center py-8">
                    <i className="ri-user-line text-4xl text-gray-300 mb-4"></i>
                    <p className="text-gray-600 mb-4">Aucun formateur disponible</p>
                    <button
                      onClick={createAutoFormateur}
                      className="px-6 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors cursor-pointer font-medium whitespace-nowrap"
                    >
                      Créer le premier formateur
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Liste des formations */}
            {activeTab === 'liste' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Formations créées
                </h2>

                <div className="space-y-4">
                  {formations.map((formation) => (
                    <div key={formation.id} className="border border-gray-200 rounded-lg p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="text-xl font-semibold text-gray-900 mb-2">
                            {formation.titre}
                          </h3>
                          <p className="text-gray-600 mb-3">
                            {formation.description}
                          </p>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                            <div>
                              <span className="font-medium text-gray-900">Prix:</span>
                              <p className="text-gray-600">
                                {formation.prix === 0 ? 'Gratuit' : `${formation.prix.toLocaleString()} FCFA`}
                              </p>
                            </div>
                            <div>
                              <span className="font-medium text-gray-900">Durée:</span>
                              <p className="text-gray-600">{formation.duree_heures}h</p>
                            </div>
                            <div>
                              <span className="font-medium text-gray-900">Niveau:</span>
                              <p className="text-gray-600">{formation.niveau}</p>
                            </div>
                            <div>
                              <span className="font-medium text-gray-900">Catégorie:</span>
                              <p className="text-gray-600">{formation.categorie}</p>
                            </div>
                          </div>
                        </div>
                        <div className="ml-4">
                          <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                            Active
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {formations.length === 0 && (
                  <div className="text-center py-8">
                    <i className="ri-book-line text-4xl text-gray-300 mb-4"></i>
                    <p className="text-gray-600">Aucune formation créée pour le moment</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
