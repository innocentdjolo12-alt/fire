
'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-['Pacifico'] text-2xl text-teal-400 mb-4">logo</h3>
            <p className="text-gray-300 mb-4">
              La plateforme de référence pour l'emploi et la formation en Côte d'Ivoire.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://www.facebook.com/jobcareerci" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-teal-600 transition-colors cursor-pointer"
              >
                <i className="ri-facebook-fill w-5 h-5 flex items-center justify-center"></i>
              </a>
              <a 
                href="https://www.instagram.com/jobcareerci" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-teal-600 transition-colors cursor-pointer"
              >
                <i className="ri-instagram-fill w-5 h-5 flex items-center justify-center"></i>
              </a>
              <a 
                href="https://www.linkedin.com/company/jobcareerci" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-teal-600 transition-colors cursor-pointer"
              >
                <i className="ri-linkedin-fill w-5 h-5 flex items-center justify-center"></i>
              </a>
              <a 
                href="https://wa.me/2250574913426" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-teal-600 transition-colors cursor-pointer"
              >
                <i className="ri-whatsapp-fill w-5 h-5 flex items-center justify-center"></i>
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold text-lg mb-4">Candidats</h4>
            <ul className="space-y-2">
              <li><Link href="/emplois" className="text-gray-300 hover:text-teal-400 transition-colors cursor-pointer">Offres d'emploi</Link></li>
              <li><Link href="/cv-builder" className="text-gray-300 hover:text-teal-400 transition-colors cursor-pointer">Créer un CV</Link></li>
              <li><Link href="/formations" className="text-gray-300 hover:text-teal-400 transition-colors cursor-pointer">Formations</Link></li>
              <li><Link href="/conseils" className="text-gray-300 hover:text-teal-400 transition-colors cursor-pointer">Conseils carrière</Link></li>
              <li><Link href="/bibliotheque" className="text-gray-300 hover:text-teal-400 transition-colors cursor-pointer">Bibliothèque</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-lg mb-4">Formateurs</h4>
            <ul className="space-y-2">
              <li><Link href="/formations" className="text-gray-300 hover:text-teal-400 transition-colors cursor-pointer">Créer une formation</Link></li>
              <li><Link href="/dashboard" className="text-gray-300 hover:text-teal-400 transition-colors cursor-pointer">Espace formateur</Link></li>
              <li><Link href="/success-stories" className="text-gray-300 hover:text-teal-400 transition-colors cursor-pointer">Success Stories</Link></li>
              <li><Link href="/contact" className="text-gray-300 hover:text-teal-400 transition-colors cursor-pointer">Support formateur</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-300">
              <li className="flex items-center">
                <i className="ri-phone-line w-4 h-4 flex items-center justify-center mr-2"></i>
                <span>+225 05 74 91 34 26</span>
              </li>
              <li className="flex items-center">
                <i className="ri-mail-line w-4 h-4 flex items-center justify-center mr-2"></i>
                <span>euniceyohou.aip@gmail.com</span>
              </li>
              <li className="flex items-center">
                <i className="ri-map-pin-line w-4 h-4 flex items-center justify-center mr-2"></i>
                <span>Abidjan, Côte d'Ivoire</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2024 Job & Career. Tous droits réservés.
            </p>
            <div className="flex space-x-6 text-sm">
              <Link href="/conditions" className="text-gray-400 hover:text-teal-400 transition-colors cursor-pointer">
                Conditions d'utilisation
              </Link>
              <Link href="/confidentialite" className="text-gray-400 hover:text-teal-400 transition-colors cursor-pointer">
                Confidentialité
              </Link>
              <Link href="/contact" className="text-gray-400 hover:text-teal-400 transition-colors cursor-pointer">
                Mentions légales
              </Link>
              <a href="https://readdy.ai/?origin=logo" className="text-gray-400 hover:text-teal-400 transition-colors cursor-pointer">
                Made with Readdy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
