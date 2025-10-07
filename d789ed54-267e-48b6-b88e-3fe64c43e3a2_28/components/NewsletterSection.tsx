
'use client';

import { useState } from 'react';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || isSubmitting) return;

    setIsSubmitting(true);
    
    try {
      // Simulation d'envoi
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 3000);
    } catch (error) {
      console.error('Erreur lors de l\'inscription:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-16 bg-teal-600">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Restez informé des dernières opportunités
          </h2>
          <p className="text-xl text-teal-100 mb-8">
            Recevez chaque semaine les meilleures offres d'emploi et formations directement dans votre boîte mail
          </p>

          {isSubscribed ? (
            <div className="bg-white/10 border border-white/20 rounded-lg p-6 max-w-md mx-auto">
              <div className="flex items-center justify-center space-x-2 text-white">
                <i className="ri-check-line w-6 h-6 flex items-center justify-center"></i>
                <span className="font-medium">Inscription réussie !</span>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-4">
                <input
                  type="email"
                  placeholder="Votre adresse email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-4 py-3 rounded-lg border border-white/20 bg-white/10 text-white placeholder-white/70 focus:ring-2 focus:ring-white focus:border-transparent"
                  required
                  disabled={isSubmitting}
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-8 py-3 bg-white text-teal-600 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer font-semibold whitespace-nowrap disabled:opacity-50"
                >
                  {isSubmitting ? 'Inscription...' : 'S\'abonner'}
                </button>
              </div>
            </form>
          )}

          <div className="flex items-center justify-center space-x-8 mt-8 text-teal-100">
            <div className="flex items-center space-x-2">
              <i className="ri-mail-line w-5 h-5 flex items-center justify-center"></i>
              <span className="text-sm">Nouvelles offres</span>
            </div>
            <div className="flex items-center space-x-2">
              <i className="ri-graduation-cap-line w-5 h-5 flex items-center justify-center"></i>
              <span className="text-sm">Formations gratuites</span>
            </div>
            <div className="flex items-center space-x-2">
              <i className="ri-lightbulb-line w-5 h-5 flex items-center justify-center"></i>
              <span className="text-sm">Conseils carrière</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
