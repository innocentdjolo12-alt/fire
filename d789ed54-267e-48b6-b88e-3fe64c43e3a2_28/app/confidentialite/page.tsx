'use client';

import Header from '../../components/Header';
import Footer from '../../components/Footer';

export default function ConfidentialitePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">
            Politique de Confidentialité
          </h1>
          
          <div className="prose max-w-none">
            <div className="mb-8">
              <p className="text-gray-600 mb-4">
                Dernière mise à jour : Mars 2024
              </p>
              <p className="text-gray-700">
                Cette politique de confidentialité explique comment Job & Career collecte, utilise et protège 
                vos données personnelles lorsque vous utilisez notre plateforme.
              </p>
            </div>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Responsable du Traitement</h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  <strong>Job & Career</strong><br/>
                  Représentée par Eunice Yohou<br/>
                  Email : euniceyohou.aip@gmail.com<br/>
                  Téléphone : +225 05 74 91 34 26
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Données Collectées</h2>
              <div className="space-y-4 text-gray-700">
                <h3 className="text-lg font-semibold">2.1 Données d'Identification</h3>
                <ul className="list-disc list-inside space-y-2">
                  <li>Nom et prénom</li>
                  <li>Adresse email</li>
                  <li>Numéro de téléphone</li>
                  <li>Adresse postale</li>
                  <li>Date de naissance</li>
                </ul>
                
                <h3 className="text-lg font-semibold">2.2 Données Professionnelles</h3>
                <ul className="list-disc list-inside space-y-2">
                  <li>Expérience professionnelle</li>
                  <li>Formation et diplômes</li>
                  <li>Compétences</li>
                  <li>Secteur d'activité</li>
                  <li>Prétentions salariales</li>
                </ul>
                
                <h3 className="text-lg font-semibold">2.3 Données Techniques</h3>
                <ul className="list-disc list-inside space-y-2">
                  <li>Adresse IP</li>
                  <li>Données de navigation</li>
                  <li>Type de navigateur</li>
                  <li>Système d'exploitation</li>
                  <li>Cookies</li>
                </ul>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Finalités du Traitement</h2>
              <div className="space-y-4 text-gray-700">
                <p>Nous utilisons vos données pour :</p>
                <ul className="list-disc list-inside space-y-2">
                  <li>Créer et gérer votre compte utilisateur</li>
                  <li>Vous permettre d'utiliser nos services</li>
                  <li>Faciliter la mise en relation avec les recruteurs</li>
                  <li>Personnaliser votre expérience utilisateur</li>
                  <li>Vous envoyer des notifications importantes</li>
                  <li>Améliorer nos services</li>
                  <li>Assurer la sécurité de la plateforme</li>
                  <li>Respecter nos obligations légales</li>
                </ul>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Base Légale</h2>
              <div className="space-y-4 text-gray-700">
                <p>Le traitement de vos données repose sur :</p>
                <ul className="list-disc list-inside space-y-2">
                  <li><strong>Votre consentement</strong> pour les communications marketing</li>
                  <li><strong>L'exécution du contrat</strong> pour la fourniture de nos services</li>
                  <li><strong>Nos intérêts légitimes</strong> pour l'amélioration des services</li>
                  <li><strong>Les obligations légales</strong> qui nous incombent</li>
                </ul>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Partage des Données</h2>
              <div className="space-y-4 text-gray-700">
                <h3 className="text-lg font-semibold">5.1 Recruteurs</h3>
                <p>
                  Avec votre accord explicite, nous partageons votre profil et CV avec les recruteurs 
                  susceptibles d'être intéressés par votre profil.
                </p>
                
                <h3 className="text-lg font-semibold">5.2 Prestataires</h3>
                <p>
                  Nous pouvons partager certaines données avec nos prestataires techniques 
                  (hébergement, maintenance) sous contrat de confidentialité.
                </p>
                
                <h3 className="text-lg font-semibold">5.3 Obligations Légales</h3>
                <p>
                  Nous pouvons divulguer vos données si la loi l'exige ou pour protéger nos droits.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Durée de Conservation</h2>
              <div className="space-y-4 text-gray-700">
                <ul className="list-disc list-inside space-y-2">
                  <li><strong>Compte actif :</strong> Tant que vous utilisez nos services</li>
                  <li><strong>Compte inactif :</strong> 3 ans après la dernière connexion</li>
                  <li><strong>Données de candidature :</strong> 2 ans après l'envoi</li>
                  <li><strong>Données de facturation :</strong> 10 ans (obligation légale)</li>
                  <li><strong>Cookies :</strong> 13 mois maximum</li>
                </ul>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Vos Droits</h2>
              <div className="space-y-4 text-gray-700">
                <p>Vous disposez des droits suivants :</p>
                <ul className="list-disc list-inside space-y-2">
                  <li><strong>Droit d'accès :</strong> Connaître les données que nous détenons sur vous</li>
                  <li><strong>Droit de rectification :</strong> Corriger vos données inexactes</li>
                  <li><strong>Droit d'effacement :</strong> Demander la suppression de vos données</li>
                  <li><strong>Droit à la portabilité :</strong> Récupérer vos données dans un format structuré</li>
                  <li><strong>Droit d'opposition :</strong> Vous opposer à certains traitements</li>
                  <li><strong>Droit de limitation :</strong> Demander la limitation du traitement</li>
                </ul>
                
                <p>
                  Pour exercer ces droits, contactez-nous à : euniceyohou.aip@gmail.com
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Sécurité des Données</h2>
              <div className="space-y-4 text-gray-700">
                <p>Nous mettons en œuvre des mesures de sécurité appropriées :</p>
                <ul className="list-disc list-inside space-y-2">
                  <li>Chiffrement des données sensibles</li>
                  <li>Accès restreint aux données personnelles</li>
                  <li>Surveillance des accès</li>
                  <li>Sauvegardes régulières</li>
                  <li>Formation du personnel à la protection des données</li>
                </ul>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Cookies</h2>
              <div className="space-y-4 text-gray-700">
                <p>Nous utilisons différents types de cookies :</p>
                <ul className="list-disc list-inside space-y-2">
                  <li><strong>Cookies essentiels :</strong> Nécessaires au fonctionnement du site</li>
                  <li><strong>Cookies de performance :</strong> Pour améliorer nos services</li>
                  <li><strong>Cookies de personnalisation :</strong> Pour adapter le contenu</li>
                  <li><strong>Cookies marketing :</strong> Avec votre consentement uniquement</li>
                </ul>
                
                <p>
                  Vous pouvez gérer vos préférences cookies dans les paramètres de votre navigateur.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Transferts Hors de Côte d'Ivoire</h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  Vos données peuvent être transférées vers des pays tiers dans le cadre de l'utilisation 
                  de services techniques. Ces transferts sont encadrés par des garanties appropriées.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">11. Modifications</h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  Cette politique peut être modifiée. Nous vous informerons des changements 
                  importants par email ou notification sur la plateforme.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">12. Contact</h2>
              <div className="space-y-4 text-gray-700">
                <p>Pour toute question sur cette politique de confidentialité :</p>
                <ul className="list-disc list-inside space-y-2">
                  <li>Email : euniceyohou.aip@gmail.com</li>
                  <li>Téléphone : +225 05 74 91 34 26</li>
                  <li>WhatsApp : +225 05 74 91 34 26</li>
                </ul>
                
                <p>
                  Si vous n'êtes pas satisfait de notre réponse, vous pouvez saisir l'autorité de 
                  protection des données compétente en Côte d'Ivoire.
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}