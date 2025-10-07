
'use client';

import { useState } from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import ChatBot from '../../components/ChatBot';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    type: 'candidat'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.message.length > 500) {
      alert('Le message ne doit pas dépasser 500 caractères.');
      return;
    }
    alert(`Message envoyé avec succès ! Nous vous répondrons dans les 24h à l'adresse ${formData.email}. Sujet: "${formData.subject}"`);
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
      type: 'candidat'
    });
  };

  const updateFormData = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="bg-teal-600 py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white text-center mb-6">
            Contactez-nous
          </h1>
          <p className="text-xl text-teal-100 text-center mb-8 max-w-3xl mx-auto">
            Notre équipe est là pour vous accompagner dans votre parcours professionnel
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              Informations de Contact
            </h2>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center">
                  <i className="ri-phone-line text-teal-600 w-6 h-6 flex items-center justify-center"></i>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Téléphone</h3>
                  <p className="text-gray-600">+225 05 74 91 34 26</p>
                  <p className="text-sm text-gray-500">Lundi - Vendredi, 8h - 18h</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center">
                  <i className="ri-mail-line text-teal-600 w-6 h-6 flex items-center justify-center"></i>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Email</h3>
                  <p className="text-gray-600">euniceyohou.aip@gmail.com</p>
                  <p className="text-sm text-gray-500">Réponse sous 24h</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center">
                  <i className="ri-whatsapp-line text-teal-600 w-6 h-6 flex items-center justify-center"></i>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">WhatsApp</h3>
                  <a 
                    href="https://wa.me/2250574913426" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-teal-600 hover:text-teal-700 cursor-pointer"
                  >
                    +225 05 74 91 34 26
                  </a>
                  <p className="text-sm text-gray-500">Chat instantané</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center">
                  <i className="ri-map-pin-line text-teal-600 w-6 h-6 flex items-center justify-center"></i>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Adresse</h3>
                  <p className="text-gray-600">Abidjan, Côte d'Ivoire</p>
                  <p className="text-sm text-gray-500">Rendez-vous sur demande</p>
                </div>
              </div>
            </div>
            
            <div className="mt-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Suivez-nous</h3>
              <div className="flex space-x-4">
                <a 
                  href="https://www.facebook.com/jobcareerci" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors cursor-pointer"
                >
                  <i className="ri-facebook-fill w-6 h-6 flex items-center justify-center"></i>
                </a>
                <a 
                  href="https://www.instagram.com/jobcareerci" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-pink-600 text-white rounded-full flex items-center justify-center hover:bg-pink-700 transition-colors cursor-pointer"
                >
                  <i className="ri-instagram-fill w-6 h-6 flex items-center justify-center"></i>
                </a>
                <a 
                  href="https://www.linkedin.com/company/jobcareerci" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-blue-700 text-white rounded-full flex items-center justify-center hover:bg-blue-800 transition-colors cursor-pointer"
                >
                  <i className="ri-linkedin-fill w-6 h-6 flex items-center justify-center"></i>
                </a>
                <a 
                  href="https://wa.me/2250574913426" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center hover:bg-green-700 transition-colors cursor-pointer"
                >
                  <i className="ri-whatsapp-fill w-6 h-6 flex items-center justify-center"></i>
                </a>
              </div>
            </div>
          </div>
          
          <div>
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Envoyez-nous un message
              </h2>
              
              <form id="contact-form" onSubmit={handleSubmit} className="space-y-6">
                <div className="flex mb-6">
                  <button
                    type="button"
                    onClick={() => updateFormData('type', 'candidat')}
                    className={`flex-1 py-2 px-4 text-center font-medium rounded-l-lg transition-colors whitespace-nowrap ${
                      formData.type === 'candidat'
                        ? 'bg-teal-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Je suis candidat
                  </button>
                  <button
                    type="button"
                    onClick={() => updateFormData('type', 'recruteur')}
                    className={`flex-1 py-2 px-4 text-center font-medium rounded-r-lg transition-colors whitespace-nowrap ${
                      formData.type === 'recruteur'
                        ? 'bg-teal-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Je suis recruteur
                  </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nom complet *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={(e) => updateFormData('name', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      placeholder="Votre nom complet"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Téléphone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={(e) => updateFormData('phone', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      placeholder="+225 01 02 03 04 05"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={(e) => updateFormData('email', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    placeholder="votre.email@exemple.com"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Sujet *
                  </label>
                  <select 
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={(e) => updateFormData('subject', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent pr-8"
                  >
                    <option value="">Choisir un sujet</option>
                    {formData.type === 'candidat' ? (
                      <>
                        <option value="aide-cv">Aide pour créer mon CV</option>
                        <option value="recherche-emploi">Recherche d'emploi</option>
                        <option value="formation">Question sur les formations</option>
                        <option value="coaching">Coaching carrière</option>
                      </>
                    ) : (
                      <>
                        <option value="publier-offre">Publier une offre d'emploi</option>
                        <option value="recrutement">Services de recrutement</option>
                        <option value="partenariat">Partenariat</option>
                        <option value="formation-equipe">Formation d'équipe</option>
                      </>
                    )}
                    <option value="autre">Autre</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    maxLength={500}
                    value={formData.message}
                    onChange={(e) => updateFormData('message', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-none"
                    placeholder="Décrivez votre demande..."
                  />
                  <p className="text-sm text-gray-500 mt-1">
                    {formData.message.length}/500 caractères
                  </p>
                </div>
                
                <button
                  type="submit"
                  className="w-full py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors cursor-pointer font-medium whitespace-nowrap"
                >
                  Envoyer le message
                </button>
              </form>
            </div>
          </div>
        </div>
        
        <div className="mt-16">
          <div className="bg-blue-50 rounded-xl p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Questions Fréquentes
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              <div className="text-left">
                <h3 className="font-semibold text-gray-900 mb-2">Comment créer mon CV ?</h3>
                <p className="text-gray-600 text-sm">Utilisez notre créateur de CV gratuit dans la section "Créer CV".</p>
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-gray-900 mb-2">Les formations sont-elles payantes ?</h3>
                <p className="text-gray-600 text-sm">Nous proposons des formations gratuites et payantes selon vos besoins.</p>
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-gray-900 mb-2">Comment publier une offre d'emploi ?</h3>
                <p className="text-gray-600 text-sm">Contactez-nous pour découvrir nos services de recrutement.</p>
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-gray-900 mb-2">Proposez-vous du coaching ?</h3>
                <p className="text-gray-600 text-sm">Oui, nous proposons du coaching personnalisé pour votre carrière.</p>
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
