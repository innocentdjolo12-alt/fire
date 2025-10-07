
'use client';

import { useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import ChatBot from '../../components/ChatBot';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export default function InscriptionPage() {
  const [userType, setUserType] = useState('candidat');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    city: '',
    specialization: '',
    experience: '',
    certification: '',
    agreeTerms: false
  });

  const supabase = createClient(supabaseUrl, supabaseAnonKey);

  const validateForm = () => {
    if (!formData.firstName.trim()) {
      setError('Le prénom est requis');
      return false;
    }
    if (!formData.lastName.trim()) {
      setError('Le nom est requis');
      return false;
    }
    if (!formData.email.trim()) {
      setError('L\'email est requis');
      return false;
    }
    if (!formData.email.includes('@')) {
      setError('Format d\'email invalide');
      return false;
    }
    if (formData.password.length < 6) {
      setError('Le mot de passe doit contenir au moins 6 caractères');
      return false;
    }
    if (formData.password !== formData.confirmPassword) {
      setError('Les mots de passe ne correspondent pas');
      return false;
    }
    if (!formData.phone.trim()) {
      setError('Le téléphone est requis');
      return false;
    }
    if (!formData.city) {
      setError('La ville est requise');
      return false;
    }
    if (userType === 'formateur' && !formData.specialization) {
      setError('La spécialisation est requise pour les formateurs');
      return false;
    }
    if (userType === 'formateur' && !formData.experience) {
      setError('L\'expérience est requise pour les formateurs');
      return false;
    }
    if (!formData.agreeTerms) {
      setError('Veuillez accepter les conditions d\'utilisation');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    // Validation du formulaire
    if (!validateForm()) {
      setLoading(false);
      return;
    }

    try {
      // Vérifier si l'utilisateur existe déjà
      const { data: existingUser } = await supabase.auth.signInWithPassword({
        email: formData.email,
        password: 'test'
      });

      if (existingUser?.user) {
        setError('Un compte existe déjà avec cet email. Essayez de vous connecter.');
        setLoading(false);
        return;
      }

      // Créer le compte utilisateur
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          emailRedirectTo: undefined,
          data: {
            first_name: formData.firstName,
            last_name: formData.lastName,
            user_type: userType,
            email_confirm: true
          }
        }
      });

      if (authError) {
        if (authError.message.includes('already registered')) {
          setError('Un compte existe déjà avec cet email. Essayez de vous connecter.');
        } else if (authError.message.includes('Password should be at least')) {
          setError('Le mot de passe doit contenir au moins 6 caractères');
        } else {
          setError('Erreur lors de la création du compte: ' + authError.message);
        }
        setLoading(false);
        return;
      }

      if (authData.user) {
        // Insérer dans la table appropriée
        if (userType === 'candidat') {
          const { error: candidatError } = await supabase
            .from('candidats')
            .insert([{
              id: authData.user.id,
              nom: formData.lastName.trim(),
              prenom: formData.firstName.trim(),
              email: formData.email.toLowerCase().trim(),
              telephone: formData.phone.trim(),
              ville: formData.city,
              niveau_experience: formData.experience || 'Débutant',
              created_at: new Date().toISOString()
            }]);

          if (candidatError) {
            console.error('Erreur insertion candidat:', candidatError);
          }
        } else {
          const { error: formateurError } = await supabase
            .from('formateurs')
            .insert([{
              id: authData.user.id,
              nom: formData.lastName.trim(),
              prenom: formData.firstName.trim(),
              email: formData.email.toLowerCase().trim(),
              telephone: formData.phone.trim(),
              specialisation: formData.specialization,
              experience_annees: formData.experience,
              certifications: formData.certification || null,
              created_at: new Date().toISOString()
            }]);

          if (formateurError) {
            console.error('Erreur insertion formateur:', formateurError);
          }
        }

        // Attendre un peu pour que l'insertion soit effective
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Connexion automatique après inscription
        const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({
          email: formData.email,
          password: formData.password,
        });

        if (signInError) {
          console.error('Erreur connexion auto:', signInError);
          setSuccess(`✅ Inscription réussie en tant que ${userType}! Vous pouvez maintenant vous connecter.`);
          setTimeout(() => {
            window.location.href = '/connexion';
          }, 2000);
        } else {
          setSuccess(`✅ Inscription et connexion réussies en tant que ${userType}!`);
          setTimeout(() => {
            window.location.href = '/dashboard';
          }, 1500);
        }
      }
    } catch (err) {
      console.error('Erreur inscription:', err);
      setError('Une erreur est survenue lors de l\'inscription. Veuillez réessayer.');
      setLoading(false);
    }
  };

  const signUpWithGoogle = async () => {
    try {
      setLoading(true);
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/dashboard`
        }
      });
      
      if (error) {
        setError('Erreur lors de l\'inscription avec Google');
        setLoading(false);
      }
    } catch (err) {
      console.error('Erreur Google:', err);
      setError('Erreur inscription Google');
      setLoading(false);
    }
  };

  const updateFormData = (field: string, value: string | boolean) => {
    setFormData({ ...formData, [field]: value });
    // Effacer les messages d'erreur quand l'utilisateur modifie le formulaire
    if (error) setError('');
    if (success) setSuccess('');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Créer un compte
            </h1>
            <p className="text-xl text-gray-600">
              Rejoignez Job & Career en tant que candidat ou formateur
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

            {success && (
              <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm">
                <div className="flex items-center">
                  <i className="ri-check-line w-4 h-4 flex items-center justify-center mr-2"></i>
                  {success}
                </div>
              </div>
            )}

            <div className="flex mb-8">
              <button
                onClick={() => setUserType('candidat')}
                className={`flex-1 py-3 px-4 text-center font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  userType === 'candidat'
                    ? 'bg-teal-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <i className="ri-user-line w-5 h-5 flex items-center justify-center inline mr-2"></i>
                Je cherche un emploi
              </button>
              <button
                onClick={() => setUserType('formateur')}
                className={`flex-1 py-3 px-4 text-center font-medium rounded-lg transition-colors ml-4 whitespace-nowrap cursor-pointer ${
                  userType === 'formateur'
                    ? 'bg-teal-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <i className="ri-graduation-cap-line w-5 h-5 flex items-center justify-center inline mr-2"></i>
                Je forme et enseigne
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Prénom *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.firstName}
                    onChange={(e) => updateFormData('firstName', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    placeholder="Votre prénom"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nom *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.lastName}
                    onChange={(e) => updateFormData('lastName', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    placeholder="Votre nom"
                  />
                </div>
              </div>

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

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                    placeholder="Minimum 6 caractères"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Confirmer le mot de passe *
                  </label>
                  <input
                    type="password"
                    required
                    value={formData.confirmPassword}
                    onChange={(e) => updateFormData('confirmPassword', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    placeholder="Répétez votre mot de passe"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Téléphone *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => updateFormData('phone', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    placeholder="+225 01 02 03 04 05"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Ville *
                  </label>
                  <select 
                    required
                    value={formData.city}
                    onChange={(e) => updateFormData('city', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent pr-8"
                  >
                    <option value="">Sélectionner une ville</option>
                    <option value="Abidjan">Abidjan</option>
                    <option value="Bouaké">Bouaké</option>
                    <option value="Yamoussoukro">Yamoussoukro</option>
                    <option value="Korhogo">Korhogo</option>
                    <option value="San-Pédro">San-Pédro</option>
                    <option value="Daloa">Daloa</option>
                  </select>
                </div>
              </div>

              {userType === 'candidat' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Niveau d'expérience
                  </label>
                  <select 
                    value={formData.experience}
                    onChange={(e) => updateFormData('experience', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent pr-8"
                  >
                    <option value="">Sélectionner</option>
                    <option value="Débutant">Débutant (0-2 ans)</option>
                    <option value="Intermédiaire">Intermédiaire (2-5 ans)</option>
                    <option value="Confirmé">Confirmé (5-10 ans)</option>
                    <option value="Expert">Expert (+10 ans)</option>
                  </select>
                </div>
              )}

              {userType === 'formateur' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Spécialisation *
                    </label>
                    <select 
                      required
                      value={formData.specialization}
                      onChange={(e) => updateFormData('specialization', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent pr-8"
                    >
                      <option value="">Sélectionner votre domaine</option>
                      <option value="Informatique">Informatique & Programmation</option>
                      <option value="Marketing">Marketing Digital</option>
                      <option value="Design">Design & Créativité</option>
                      <option value="Langues">Langues & Communication</option>
                      <option value="Finance">Finance & Comptabilité</option>
                      <option value="Management">Management & Leadership</option>
                      <option value="Entrepreneuriat">Entrepreneuriat</option>
                      <option value="Artisanat">Artisanat & Métiers</option>
                      <option value="Autre">Autre</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Années d'expérience en formation *
                    </label>
                    <select 
                      required
                      value={formData.experience}
                      onChange={(e) => updateFormData('experience', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent pr-8"
                    >
                      <option value="">Sélectionner</option>
                      <option value="1-2">1-2 ans</option>
                      <option value="3-5">3-5 ans</option>
                      <option value="6-10">6-10 ans</option>
                      <option value="10+">Plus de 10 ans</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Certifications professionnelles
                    </label>
                    <input
                      type="text"
                      value={formData.certification}
                      onChange={(e) => updateFormData('certification', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      placeholder="Ex: Microsoft Certified, Google Certified, etc."
                    />
                  </div>
                </>
              )}

              <div className="flex items-start space-x-3">
                <input
                  type="checkbox"
                  id="agreeTerms"
                  checked={formData.agreeTerms}
                  onChange={(e) => updateFormData('agreeTerms', e.target.checked)}
                  className="mt-1 w-4 h-4 text-teal-600 border-gray-300 rounded focus:ring-teal-500"
                />
                <label htmlFor="agreeTerms" className="text-sm text-gray-700">
                  J'accepte les{' '}
                  <Link href="/conditions" className="text-teal-600 hover:text-teal-700 cursor-pointer">
                    conditions d'utilisation
                  </Link>
                  {' '}et la{' '}
                  <Link href="/confidentialite" className="text-teal-600 hover:text-teal-700 cursor-pointer">
                    politique de confidentialité
                  </Link>
                </label>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors cursor-pointer font-semibold whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Création du compte...
                  </div>
                ) : (
                  'Créer mon compte'
                )}
              </button>
            </form>

            <div className="mt-8 pt-6 border-t border-gray-200">
              <div className="text-center">
                <p className="text-gray-600 mb-4">Ou inscrivez-vous avec</p>
                <div className="flex space-x-4 justify-center">
                  <button 
                    onClick={signUpWithGoogle}
                    disabled={loading}
                    className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer whitespace-nowrap disabled:opacity-50"
                  >
                    <i className="ri-google-line w-5 h-5 flex items-center justify-center text-red-600"></i>
                    <span>Google</span>
                  </button>
                </div>
              </div>
              
              <p className="text-center text-gray-600 mt-6">
                Vous avez déjà un compte ?{' '}
                <Link href="/connexion" className="text-teal-600 hover:text-teal-700 font-medium cursor-pointer">
                  Se connecter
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
