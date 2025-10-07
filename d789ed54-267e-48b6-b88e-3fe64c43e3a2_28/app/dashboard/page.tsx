
'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import ChatBot from '../../components/ChatBot';
import Link from 'next/link';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

interface Formation {
  id: string;
  titre: string;
  prix: number;
  duree_heures: number;
  description?: string;
  categorie?: string;
}

interface Inscription {
  id: string;
  date_inscription: string;
  statut: string;
  formation: Formation;
}

interface CV {
  id: string;
  created_at: string;
  template_name: string;
  personal_info: {
    firstName: string;
    lastName: string;
  };
}

interface UserProfile {
  id: string;
  prenom: string;
  nom: string;
}

interface Commande {
  id: string;
  date_commande: string;
  statut: string;
  quantite: number;
  article: {
    nom: string;
    prix: number;
    categorie: string;
  };
  candidat: {
    nom: string;
    prenom: string;
    email: string;
    telephone: string;
  };
}

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [userType, setUserType] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [inscriptions, setInscriptions] = useState<Inscription[]>([]);
  const [cvs, setCvs] = useState<CV[]>([]);
  const [formations, setFormations] = useState<Formation[]>([]);
  const [commandes, setCommandes] = useState<Commande[]>([]);
  const [allCommandes, setAllCommandes] = useState<Commande[]>([]);
  const [stats, setStats] = useState({
    totalCandidats: 0,
    totalFormateurs: 0,
    totalFormations: 0,
    totalCommandes: 0
  });

  const supabase = createClient(supabaseUrl, supabaseAnonKey);

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        window.location.href = '/connexion';
        return;
      }

      setUser(user);

      // Vérifier si c'est le super admin
      if (user.email === 'adminjobcareer@gmail.com') {
        setUserType('admin');
        setUserProfile({
          id: user.id,
          prenom: 'Super',
          nom: 'Admin'
        });
        await loadAdminData();
        setLoading(false);
        return;
      }

      // Chercher dans la table candidats
      const { data: candidat } = await supabase
        .from('candidats')
        .select('*')
        .eq('id', user.id)
        .single();

      if (candidat) {
        setUserProfile(candidat);
        setUserType('candidat');
        await loadCandidatData(user.id);
      } else {
        // Chercher dans la table formateurs
        const { data: formateur } = await supabase
          .from('formateurs')
          .select('*')
          .eq('id', user.id)
          .single();

        if (formateur) {
          setUserProfile(formateur);
          setUserType('formateur');
          await loadFormateurData(user.id);
        }
      }
    } catch (error) {
      console.error('Erreur:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadAdminData = async () => {
    try {
      // Charger les statistiques
      const [
        candidatsCount,
        formateursCount,
        formationsCount,
        commandesCount
      ] = await Promise.all([
        supabase.from('candidats').select('id', { count: 'exact', head: true }),
        supabase.from('formateurs').select('id', { count: 'exact', head: true }),
        supabase.from('formations').select('id', { count: 'exact', head: true }),
        supabase.from('commandes').select('id', { count: 'exact', head: true })
      ]);

      setStats({
        totalCandidats: candidatsCount.count || 0,
        totalFormateurs: formateursCount.count || 0,
        totalFormations: formationsCount.count || 0,
        totalCommandes: commandesCount.count || 0
      });

      // Charger toutes les commandes pour l'admin
      const { data: commandesData } = await supabase
        .from('commandes')
        .select(`
          *,
          article:articles(nom, prix, categorie),
          candidat:candidats(nom, prenom, email, telephone)
        `)
        .order('date_commande', { ascending: false });

      setAllCommandes(commandesData || []);
    } catch (error) {
      console.error('Erreur chargement admin:', error);
    }
  };

  const loadCandidatData = async (userId: string) => {
    try {
      // Charger les inscriptions
      const { data: inscriptionsData } = await supabase
        .from('participations')
        .select(`
          *,
          formation:formations(titre, prix, duree_heures)
        `)
        .eq('candidat_id', userId)
        .order('date_inscription', { ascending: false });

      setInscriptions(inscriptionsData || []);

      // Charger les CVs
      const { data: cvsData } = await supabase
        .from('cvs')
        .select('*')
        .eq('candidat_id', userId)
        .order('created_at', { ascending: false });

      setCvs(cvsData || []);

      // Charger les commandes du candidat
      const { data: commandesData } = await supabase
        .from('commandes')
        .select(`
          *,
          article:articles(nom, prix, categorie)
        `)
        .eq('candidat_id', userId)
        .order('date_commande', { ascending: false });

      setCommandes(commandesData || []);
    } catch (error) {
      console.error('Erreur chargement candidat:', error);
    }
  };

  const loadFormateurData = async (userId: string) => {
    try {
      // Charger les formations du formateur
      const { data: formationsData } = await supabase
        .from('formation_formateurs')
        .select(`
          formation:formations(*)
        `)
        .eq('formateur_id', userId);

      setFormations(formationsData?.map((item: any) => item.formation) || []);
    } catch (error) {
      console.error('Erreur chargement formateur:', error);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = '/';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="container mx-auto px-4 py-12">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Chargement de votre tableau de bord...</p>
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
        {/* En-tête du dashboard */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Tableau de bord
              </h1>
              {userProfile && (
                <p className="text-xl text-gray-600">
                  Bonjour {userProfile.prenom} {userProfile.nom} !
                </p>
              )}
              <div className="flex items-center mt-2">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  userType === 'candidat' ? 'bg-blue-100 text-blue-800' :
                  userType === 'formateur' ? 'bg-green-100 text-green-800' :
                  'bg-purple-100 text-purple-800'
                }`}>
                  {userType === 'candidat' ? 'Candidat' :
                   userType === 'formateur' ? 'Formateur' : 'Super Admin'}
                </span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              {userType === 'admin' && (
                <Link
                  href="/admin"
                  className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <i className="ri-settings-line w-4 h-4 flex items-center justify-center mr-2 inline"></i>
                  Interface Admin
                </Link>
              )}
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors cursor-pointer whitespace-nowrap"
              >
                <i className="ri-logout-line w-4 h-4 flex items-center justify-center mr-2 inline"></i>
                Déconnexion
              </button>
            </div>
          </div>
        </div>

        {/* Dashboard Candidat */}
        {userType === 'candidat' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Mes inscriptions */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Mes inscriptions aux formations
              </h2>
              {inscriptions.length > 0 ? (
                <div className="space-y-4">
                  {inscriptions.map((inscription) => (
                    <div key={inscription.id} className="border border-gray-200 rounded-lg p-4">
                      <h3 className="font-semibold text-gray-900">
                        {inscription.formation.titre}
                      </h3>
                      <div className="text-sm text-gray-600 mt-1">
                        <p>Prix: {inscription.formation.prix === 0 ? 'Gratuit' : `${inscription.formation.prix.toLocaleString()} FCFA`}</p>
                        <p>Durée: {inscription.formation.duree_heures}h</p>
                        <p>Inscrit le: {new Date(inscription.date_inscription).toLocaleDateString('fr-FR')}</p>
                      </div>
                      <span className={`inline-block mt-2 px-2 py-1 rounded-full text-xs font-medium ${
                        inscription.statut === 'Confirmée' ? 'bg-green-100 text-green-800' :
                        inscription.statut === 'En attente' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {inscription.statut}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <i className="ri-book-line text-4xl text-gray-300 mb-4"></i>
                  <p className="text-gray-600">Aucune inscription pour le moment</p>
                  <Link
                    href="/formations"
                    className="inline-block mt-4 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Découvrir les formations
                  </Link>
                </div>
              )}
            </div>

            {/* Mes commandes */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Mes commandes
              </h2>
              {commandes.length > 0 ? (
                <div className="space-y-4">
                  {commandes.map((commande) => (
                    <div key={commande.id} className="border border-gray-200 rounded-lg p-4">
                      <h3 className="font-semibold text-gray-900">
                        {commande.article.nom}
                      </h3>
                      <div className="text-sm text-gray-600 mt-1">
                        <p>Catégorie: {commande.article.categorie}</p>
                        <p>Prix: {commande.article.prix.toLocaleString()} FCFA</p>
                        <p>Commandé le: {new Date(commande.date_commande).toLocaleDateString('fr-FR')}</p>
                      </div>
                      <span className={`inline-block mt-2 px-2 py-1 rounded-full text-xs font-medium ${
                        commande.statut === 'Livrée' ? 'bg-green-100 text-green-800' :
                        commande.statut === 'En cours' ? 'bg-blue-100 text-blue-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {commande.statut}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <i className="ri-shopping-bag-line text-4xl text-gray-300 mb-4"></i>
                  <p className="text-gray-600">Aucune commande pour le moment</p>
                  <Link
                    href="/boutique"
                    className="inline-block mt-4 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Découvrir la boutique
                  </Link>
                </div>
              )}
            </div>

            {/* Mes CVs */}
            <div className="bg-white rounded-xl shadow-lg p-6 lg:col-span-2">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Mes CVs sauvegardés
              </h2>
              {cvs.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {cvs.map((cv) => (
                    <div key={cv.id} className="border border-gray-200 rounded-lg p-4">
                      <h3 className="font-semibold text-gray-900">
                        {cv.personal_info?.firstName || 'N/A'} {cv.personal_info?.lastName || 'N/A'}
                      </h3>
                      <div className="text-sm text-gray-600 mt-1">
                        <p>Template: {cv.template_name || 'Standard'}</p>
                        <p>Créé le: {new Date(cv.created_at).toLocaleDateString('fr-FR')}</p>
                      </div>
                      <Link
                        href="/cv-builder"
                        className="inline-block mt-2 px-3 py-1 bg-teal-600 text-white rounded text-xs hover:bg-teal-700 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Modifier
                      </Link>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <i className="ri-file-text-line text-4xl text-gray-300 mb-4"></i>
                  <p className="text-gray-600">Aucun CV sauvegardé</p>
                  <Link
                    href="/cv-builder"
                    className="inline-block mt-4 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Créer mon CV
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Dashboard Formateur */}
        {userType === 'formateur' && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Mes formations
            </h2>
            {formations.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {formations.map((formation) => (
                  <div key={formation.id} className="border border-gray-200 rounded-lg p-4">
                    <h3 className="font-semibold text-gray-900 mb-2">
                      {formation.titre}
                    </h3>
                    <p className="text-gray-600 text-sm mb-3">
                      {formation.description}
                    </p>
                    <div className="text-sm text-gray-600 space-y-1">
                      <p>Catégorie: {formation.categorie}</p>
                      <p>Durée: {formation.duree_heures}h</p>
                      <p>Prix: {formation.prix === 0 ? 'Gratuit' : `${formation.prix.toLocaleString()} FCFA`}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <i className="ri-presentation-line text-4xl text-gray-300 mb-4"></i>
                <p className="text-gray-600">Aucune formation assignée pour le moment</p>
              </div>
            )}
          </div>
        )}

        {/* Dashboard Super Admin */}
        {userType === 'admin' && (
          <div className="space-y-8">
            {/* Statistiques */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-white rounded-xl shadow-lg p-6 text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-user-line text-2xl text-blue-600"></i>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">{stats.totalCandidats}</h3>
                <p className="text-gray-600">Candidats</p>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6 text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-graduation-cap-line text-2xl text-green-600"></i>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">{stats.totalFormateurs}</h3>
                <p className="text-gray-600">Formateurs</p>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6 text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-book-line text-2xl text-purple-600"></i>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">{stats.totalFormations}</h3>
                <p className="text-gray-600">Formations</p>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6 text-center">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-shopping-bag-line text-2xl text-orange-600"></i>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">{stats.totalCommandes}</h3>
                <p className="text-gray-600">Commandes</p>
              </div>
            </div>

            {/* Actions rapides admin */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Actions rapides
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Link
                  href="/admin"
                  className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer text-center"
                >
                  <i className="ri-add-line text-2xl text-teal-600 mb-2"></i>
                  <h3 className="font-semibold text-gray-900">Créer Formation</h3>
                  <p className="text-sm text-gray-600">Ajouter une nouvelle formation</p>
                </Link>
                <Link
                  href="/boutique"
                  className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer text-center"
                >
                  <i className="ri-store-line text-2xl text-purple-600 mb-2"></i>
                  <h3 className="font-semibold text-gray-900">Gérer Boutique</h3>
                  <p className="text-sm text-gray-600">Voir les articles et commandes</p>
                </Link>
                <div className="p-4 border border-gray-200 rounded-lg text-center">
                  <i className="ri-customer-service-line text-2xl text-orange-600 mb-2"></i>
                  <h3 className="font-semibold text-gray-900">Support Client</h3>
                  <p className="text-sm text-gray-600">Gérer les demandes</p>
                </div>
              </div>
            </div>

            {/* Commandes récentes */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Commandes Récentes
              </h2>
              {allCommandes.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 font-semibold text-gray-900">Client</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-900">Article</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-900">Prix</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-900">Date</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-900">Statut</th>
                        <th className="text-left py-3 px-4 font-semibold text-gray-900">Contact</th>
                      </tr>
                    </thead>
                    <tbody>
                      {allCommandes.slice(0, 10).map((commande) => (
                        <tr key={commande.id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-3 px-4">
                            <div>
                              <p className="font-medium text-gray-900">
                                {commande.candidat?.prenom || 'N/A'} {commande.candidat?.nom || 'N/A'}
                              </p>
                              <p className="text-sm text-gray-600">{commande.candidat?.email || 'N/A'}</p>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <div>
                              <p className="font-medium text-gray-900">{commande.article?.nom || 'N/A'}</p>
                              <p className="text-sm text-gray-600">{commande.article?.categorie || 'N/A'}</p>
                            </div>
                          </td>
                          <td className="py-3 px-4 font-medium text-gray-900">
                            {commande.article?.prix?.toLocaleString() || '0'} FCFA
                          </td>
                          <td className="py-3 px-4 text-gray-600">
                            {new Date(commande.date_commande).toLocaleDateString('fr-FR')}
                          </td>
                          <td className="py-3 px-4">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              commande.statut === 'Livrée' ? 'bg-green-100 text-green-800' :
                              commande.statut === 'En cours' ? 'bg-blue-100 text-blue-800' :
                              'bg-yellow-100 text-yellow-800'
                            }`}>
                              {commande.statut}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            {commande.candidat?.telephone && (
                              <a
                                href={`tel:${commande.candidat.telephone}`}
                                className="text-teal-600 hover:text-teal-700 cursor-pointer"
                              >
                                {commande.candidat.telephone}
                              </a>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-8">
                  <i className="ri-shopping-bag-line text-4xl text-gray-300 mb-4"></i>
                  <p className="text-gray-600">Aucune commande pour le moment</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <Footer />
      <ChatBot />
    </div>
  );
}
