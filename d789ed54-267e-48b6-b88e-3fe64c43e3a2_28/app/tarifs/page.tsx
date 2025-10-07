'use client';

import { useState } from 'react';
import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

const plans = [
  {
    id: 'basic',
    name: 'Candidat Gratuit',
    price: '0',
    period: 'Toujours gratuit',
    description: 'Parfait pour commencer votre recherche d\'emploi',
    features: [
      'Création de CV illimitée',
      'Accès aux offres d\'emploi',
      'Candidatures illimitées',
      'Support par email',
      'Conseils carrière de base'
    ],
    buttonText: 'Commencer gratuitement',
    buttonStyle: 'border border-teal-600 text-teal-600 hover:bg-teal-50',
    popular: false
  },
  {
    id: 'premium',
    name: 'Candidat Premium',
    price: '15,000',
    period: 'par mois',
    description: 'Boostez votre recherche d\'emploi avec nos services premium',
    features: [
      'Tout du plan gratuit',
      'CV optimisé par des experts',
      'Mise en avant de votre profil',
      'Coaching personnalisé',
      'Accès prioritaire aux nouvelles offres',
      'Templates CV premium',
      'Suivi avancé des candidatures'
    ],
    buttonText: 'Choisir Premium',
    buttonStyle: 'bg-teal-600 text-white hover:bg-teal-700',
    popular: true
  },
  {
    id: 'recruiter',
    name: 'Recruteur',
    price: '50,000',
    period: 'par mois',
    description: 'Solution complète pour recruter les meilleurs talents',
    features: [
      'Publication d\'offres illimitées',
      'Accès à la base de candidats',
      'Outils de tri et filtrage avancés',
      'Support prioritaire',
      'Statistiques détaillées',
      'Branding personnalisé',
      'Formation équipe RH'
    ],
    buttonText: 'Commencer à recruter',
    buttonStyle: 'bg-gray-900 text-white hover:bg-gray-800',
    popular: false
  }
];

const addOns = [
  {
    name: 'Révision CV par expert',
    price: '25,000',
    description: 'Un expert révise et optimise votre CV personnellement'
  },
  {
    name: 'Session coaching 1h',
    price: '30,000',
    description: 'Coaching personnalisé avec un consultant carrière'
  },
  {
    name: 'Formation spécialisée',
    price: 'Variable',
    description: 'Accès aux formations payantes de notre catalogue'
  }
];

export default function TarifsPage() {
  const [billingCycle, setBillingCycle] = useState('monthly');

  const handlePlanSelection = (planId: string) => {
    if (planId === 'basic') {
      alert('Inscription gratuite ! Vous serez redirigé vers la page d\'inscription.');
      // Redirection vers inscription
    } else {
      alert(`Plan ${planId} sélectionné ! Vous serez contacté pour finaliser l\'abonnement.`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="bg-teal-600 py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white text-center mb-6">
            Nos Tarifs
          </h1>
          <p className="text-xl text-teal-100 text-center mb-8 max-w-3xl mx-auto">
            Choisissez le plan qui correspond le mieux à vos besoins professionnels
          </p>
          
          <div className="flex justify-center mb-8">
            <div className="bg-white/10 rounded-lg p-1">
              <button
                onClick={() => setBillingCycle('monthly')}
                className={`px-6 py-2 rounded-md transition-colors whitespace-nowrap ${
                  billingCycle === 'monthly'
                    ? 'bg-white text-teal-600'
                    : 'text-white hover:bg-white/10'
                }`}
              >
                Mensuel
              </button>
              <button
                onClick={() => setBillingCycle('yearly')}
                className={`px-6 py-2 rounded-md transition-colors whitespace-nowrap ${
                  billingCycle === 'yearly'
                    ? 'bg-white text-teal-600'
                    : 'text-white hover:bg-white/10'
                }`}
              >
                Annuel (2 mois gratuits)
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`bg-white rounded-xl shadow-lg p-8 relative ${
                plan.popular ? 'ring-2 ring-teal-500 scale-105' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-teal-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                    Le plus populaire
                  </span>
                </div>
              )}
              
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <p className="text-gray-600 mb-4">{plan.description}</p>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-gray-900">
                    {plan.price === '0' ? 'Gratuit' : `${plan.price} FCFA`}
                  </span>
                  {plan.price !== '0' && (
                    <span className="text-gray-600 ml-2">/ {plan.period}</span>
                  )}
                </div>
                {billingCycle === 'yearly' && plan.price !== '0' && (
                  <p className="text-sm text-green-600 font-medium">
                    Économisez {Math.round(parseInt(plan.price) * 2).toLocaleString()} FCFA par an
                  </p>
                )}
              </div>
              
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-center">
                    <i className="ri-check-line text-teal-600 w-5 h-5 flex items-center justify-center mr-3"></i>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <button
                onClick={() => handlePlanSelection(plan.id)}
                className={`w-full py-3 px-6 rounded-lg font-semibold transition-colors cursor-pointer whitespace-nowrap ${plan.buttonStyle}`}
              >
                {plan.buttonText}
              </button>
            </div>
          ))}
        </div>
        
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">
            Services Additionnels
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {addOns.map((addon, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{addon.name}</h3>
                <div className="text-2xl font-bold text-teal-600 mb-3">
                  {addon.price} FCFA
                </div>
                <p className="text-gray-600 mb-4">{addon.description}</p>
                <button className="w-full py-2 px-4 border border-teal-600 text-teal-600 rounded-lg hover:bg-teal-50 transition-colors cursor-pointer whitespace-nowrap">
                  Commander
                </button>
              </div>
            ))}
          </div>
        </div>
        
        <div className="mt-16 bg-blue-50 rounded-xl p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Questions sur nos tarifs ?
          </h2>
          <p className="text-gray-600 mb-6">
            Notre équipe est là pour vous aider à choisir le plan qui vous convient le mieux
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <button className="px-6 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors cursor-pointer whitespace-nowrap">
                Nous contacter
              </button>
            </Link>
            <a href="https://wa.me/2250574913426" target="_blank" rel="noopener noreferrer">
              <button className="px-6 py-3 border border-teal-600 text-teal-600 rounded-lg hover:bg-teal-50 transition-colors cursor-pointer whitespace-nowrap">
                WhatsApp
              </button>
            </a>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}