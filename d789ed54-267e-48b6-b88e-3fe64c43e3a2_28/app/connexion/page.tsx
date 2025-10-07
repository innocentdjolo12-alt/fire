
'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import ChatBot from '../../components/ChatBot';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export default function ConnexionPage() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const supabase = createClient(supabaseUrl, supabaseAnonKey);

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        window.location.href = '/dashboard';
      }
    } catch (err) {
      console.error('Erreur vérification utilisateur:', err);
    }
  };

  const createSuperAdmin = async () => {
    try {
      // Créer le compte super admin
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: 'adminjobcareer@gmail.com',
        password: '0779574728',
        options: {
          emailRedirectTo: undefined,
          data: {
            email_confirm: true,
            user_type: 'admin',
            first_name: 'Super',
            last_name: 'Admin'
          }
        }
      });

      if (authError && !authError.message.includes('already registered')) {
        console.error('Erreur création super admin:', authError);
        return false;
      }

      // Insérer dans la table candidats pour compatibilité
      if (authData?.user) {
        await supabase
          .from('candidats')
          .upsert([{
            id: authData.user.id,
            nom: 'Admin',
            prenom: 'Super',
            email: 'adminjobcareer@gmail.com',
            telephone: '+225 07 79 57 47 28',
            ville: 'Abidjan',
            niveau_experience: 'Expert',
            created_at: new Date().toISOString()
          }], { onConflict: 'id' });
      }

      return true;
    } catch (err) {
      console.error('Erreur création super admin:', err);
      return false;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      // Gestion spéciale pour le super admin
      if (formData.email === 'adminjobcareer@gmail.com' && formData.password === '0779574728') {
        // Créer le compte admin s'il n'existe pas
        await createSuperAdmin();
        
        // Attendre un peu pour que la création soit effective
        await new Promise(resolve => setTimeout(resolve, 1000));
      }

      // Tentative de connexion
      const { data, error } = await supabase.auth.signInWithPassword({
        email: formData.email,
        password: formData.password,
      });

      if (error) {
        // Gestion des erreurs spécifiques
        if (error.message.includes('Invalid login credentials')) {
          if (formData.email === 'adminjobcareer@gmail.com') {
            setError('Erreur de connexion administrateur. Veuillez réessayer.');
          } else {
            setError('Email ou mot de passe incorrect');
          }
        } else if (error.message.includes('Email not confirmed')) {
          setError('Email non confirmé. Vérifiez votre boîte mail.');
        } else if (error.message.includes('too many requests')) {
          setError('Trop de tentatives. Attendez quelques minutes.');
        } else {
          setError('Erreur de connexion: ' + error.message);
        }
        setLoading(false);
        return;
      }

      if (data.user) {
        // Vérifier le type d'utilisateur
        let userType = 'candidat';
        
        if (data.user.email === 'adminjobcareer@gmail.com') {
          userType = 'admin';
        } else {
          // Vérifier dans les tables
          const { data: candidat } = await supabase
            .from('candidats')
            .select('*')
            .eq('id', data.user.id)
            .single();
            
          if (!candidat) {
            const { data: formateur } = await supabase
              .from('formateurs')
              .select('*')
              .eq('id', data.user.id)
              .single();
              
            if (formateur) {
              userType = 'formateur';
            }
          }
        }

        // Message de succès personnalisé
        if (userType === 'admin') {
          alert('✅ Connexion réussie en tant que Super Admin !');
        } else if (userType === 'formateur') {
          alert('✅ Connexion réussie en tant que Formateur !');
        } else {
          alert('✅ Connexion réussie !');
        }
        
        // Redirection
        window.location.href = '/dashboard';
      }
    } catch (err) {
      console.error('Erreur connexion:', err);
      setError('Une erreur inattendue est survenue. Veuillez réessayer.');
      setLoading(false);
    }
  };

  const signInWithGoogle = async () => {
    try {
      setLoading(true);
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/dashboard`
        }
      });
      
      if (error) {
        setError('Erreur lors de la connexion avec Google');
        setLoading(false);
      }
    } catch (err) {
      console.error('Erreur Google:', err);
      setError('Erreur connexion Google');
      setLoading(false);
    }
  };

  const resetPassword = async () => {
    if (!formData.email) {
      setError('Veuillez saisir votre email pour réinitialiser le mot de passe');
      return;
    }

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(formData.email, {
        redirectTo: `${window.location.origin}/reset-password`
      });

      if (error) {
        setError('Erreur lors de l\'envoi de l\'email de réinitialisation');
      } else {
        alert('✅ Email de réinitialisation envoyé ! Vérifiez votre boîte mail.');
      }
    } catch (err) {
      console.error('Erreur reset password:', err);
      setError('Erreur lors de la réinitialisation');
    }
  };

  const updateFormData = (field: string, value: string | boolean) => {
    setFormData({ ...formData, [field]: value });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Connexion
            </h1>
            <p className="text-xl text-gray-600">
              Accédez à votre espace personnel
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8">
            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                <div className="flex items-center">
                  <i className="ri-error-warning-line w-4 h-4 flex items-center justify-center mr-2"></i>
                  {error}
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => updateFormData('email', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  placeholder="votre.email@exemple.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mot de passe *
                </label>
                <input
                  type="password"
                  required
                  value={formData.password}
                  onChange={(e) => updateFormData('password', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  placeholder="Votre mot de passe"
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="rememberMe"
                    checked={formData.rememberMe}
                    onChange={(e) => updateFormData('rememberMe', e.target.checked)}
                    className="w-4 h-4 text-teal-600 border-gray-300 rounded focus:ring-teal-500"
                  />
                  <label htmlFor="rememberMe" className="text-sm text-gray-700">
                    Se souvenir de moi
                  </label>
                </div>
                <button
                  type="button"
                  onClick={resetPassword}
                  className="text-sm text-teal-600 hover:text-teal-700 cursor-pointer"
                >
                  Mot de passe oublié ?
                </button>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors cursor-pointer font-semibold whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Connexion...
                  </div>
                ) : (
                  'Se connecter'
                )}
              </button>
            </form>

            {/* Informations de démonstration pour le super admin */}
            <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h4 className="text-sm font-medium text-blue-800 mb-2">
                <i className="ri-admin-line w-4 h-4 flex items-center justify-center inline mr-1"></i>
                Accès Super Admin
              </h4>
              <div className="text-xs text-blue-700 space-y-1">
                <p><span className="font-medium">Email :</span> adminjobcareer@gmail.com</p>
                <p><span className="font-medium">Mot de passe :</span> 0779574728</p>
                <p className="text-blue-600 mt-2">
                  <i className="ri-information-line w-3 h-3 flex items-center justify-center inline mr-1"></i>
                  Compte créé automatiquement à la première connexion
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-200">
              <div className="text-center">
                <p className="text-gray-600 mb-4">Ou connectez-vous avec</p>
                <div className="flex space-x-4 justify-center">
                  <button 
                    onClick={signInWithGoogle}
                    disabled={loading}
                    className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer whitespace-nowrap disabled:opacity-50"
                  >
                    <i className="ri-google-line w-5 h-5 flex items-center justify-center text-red-600"></i>
                    <span>Google</span>
                  </button>
                </div>
              </div>
              
              <p className="text-center text-gray-600 mt-6">
                Vous n'avez pas encore de compte ?{' '}
                <Link href="/inscription" className="text-teal-600 hover:text-teal-700 font-medium cursor-pointer">
                  S'inscrire gratuitement
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
      <ChatBot />
    </div>
  );
}
