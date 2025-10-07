'use client';

import Header from '../../components/Header';
import Footer from '../../components/Footer';

export default function ConditionsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">
            Conditions d'Utilisation
          </h1>
          
          <div className="prose max-w-none">
            <div className="mb-8">
              <p className="text-gray-600 mb-4">
                Dernière mise à jour : Mars 2024
              </p>
              <p className="text-gray-700">
                Les présentes conditions d'utilisation régissent l'accès et l'utilisation de la plateforme Job & Career, 
                éditée par Eunice Yohou. En utilisant nos services, vous acceptez ces conditions dans leur intégralité.
              </p>
            </div>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Définitions</h2>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li><strong>Plateforme :</strong> Le site web Job & Career et tous ses services</li>
                <li><strong>Utilisateur :</strong> Toute personne accédant à la plateforme</li>
                <li><strong>Candidat :</strong> Utilisateur recherchant un emploi ou une formation</li>
                <li><strong>Recruteur :</strong> Entreprise ou organisation publiant des offres d'emploi</li>
                <li><strong>Services :</strong> L'ensemble des fonctionnalités proposées par la plateforme</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Accès aux Services</h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  L'accès à la plateforme est gratuit pour les fonctionnalités de base. Certains services premium 
                  sont payants selon les tarifs en vigueur.
                </p>
                <p>
                  Pour accéder à certaines fonctionnalités, vous devez créer un compte utilisateur avec des 
                  informations exactes et à jour.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Obligations des Utilisateurs</h2>
              <div className="space-y-4 text-gray-700">
                <h3 className="text-lg font-semibold">3.1 Candidats</h3>
                <ul className="list-disc list-inside space-y-2">
                  <li>Fournir des informations véridiques dans votre profil et CV</li>
                  <li>Respecter les entreprises et autres utilisateurs</li>
                  <li>Ne pas utiliser la plateforme à des fins frauduleuses</li>
                  <li>Maintenir la confidentialité de vos identifiants de connexion</li>
                </ul>
                
                <h3 className="text-lg font-semibold">3.2 Recruteurs</h3>
                <ul className="list-disc list-inside space-y-2">
                  <li>Publier uniquement des offres d'emploi légales et réelles</li>
                  <li>Respecter la législation du travail en vigueur</li>
                  <li>Traiter les candidatures de manière équitable</li>
                  <li>Protéger les données personnelles des candidats</li>
                </ul>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Services Proposés</h2>
              <div className="space-y-4 text-gray-700">
                <h3 className="text-lg font-semibold">4.1 Pour les Candidats</h3>
                <ul className="list-disc list-inside space-y-2">
                  <li>Création et téléchargement de CV</li>
                  <li>Accès aux offres d'emploi</li>
                  <li>Candidature en ligne</li>
                  <li>Formations professionnelles</li>
                  <li>Conseils carrière</li>
                </ul>
                
                <h3 className="text-lg font-semibold">4.2 Pour les Recruteurs</h3>
                <ul className="list-disc list-inside space-y-2">
                  <li>Publication d'offres d'emploi</li>
                  <li>Accès à la base de candidats</li>
                  <li>Outils de gestion des candidatures</li>
                  <li>Statistiques de recrutement</li>
                </ul>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Tarification</h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  Les tarifs des services payants sont indiqués sur la page dédiée et peuvent être modifiés 
                  avec un préavis de 30 jours.
                </p>
                <p>
                  Le paiement s'effectue selon les modalités convenues. En cas de non-paiement, 
                  l'accès aux services premium peut être suspendu.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Propriété Intellectuelle</h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  Tous les éléments de la plateforme (design, textes, logos, etc.) sont protégés par 
                  les droits de propriété intellectuelle.
                </p>
                <p>
                  Vous conservez la propriété des contenus que vous publiez mais accordez à Job & Career 
                  une licence d'utilisation dans le cadre des services.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Protection des Données</h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  Nous nous engageons à protéger vos données personnelles conformément à notre 
                  politique de confidentialité et à la réglementation en vigueur.
                </p>
                <p>
                  Vous disposez de droits sur vos données (accès, rectification, suppression) 
                  que vous pouvez exercer en nous contactant.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Responsabilité</h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  Job & Career s'efforce de fournir des services de qualité mais ne peut garantir 
                  l'obtention d'un emploi ou de candidats.
                </p>
                <p>
                  Nous ne saurions être tenus responsables des relations entre candidats et recruteurs 
                  établies via la plateforme.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Suspension et Résiliation</h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  Nous nous réservons le droit de suspendre ou supprimer un compte en cas de 
                  non-respect des présentes conditions.
                </p>
                <p>
                  Vous pouvez résilier votre compte à tout moment via les paramètres de votre profil 
                  ou en nous contactant.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Modification des Conditions</h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  Ces conditions peuvent être modifiées à tout moment. Les utilisateurs seront 
                  informés des modifications importantes par email ou notification sur la plateforme.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">11. Droit Applicable</h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  Les présentes conditions sont soumises au droit ivoirien. Tout litige sera porté 
                  devant les tribunaux compétents de Côte d'Ivoire.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">12. Contact</h2>
              <div className="space-y-4 text-gray-700">
                <p>Pour toute question concernant ces conditions d'utilisation :</p>
                <ul className="list-disc list-inside space-y-2">
                  <li>Email : euniceyohou.aip@gmail.com</li>
                  <li>Téléphone : +225 05 74 91 34 26</li>
                  <li>WhatsApp : +225 05 74 91 34 26</li>
                </ul>
              </div>
            </section>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}