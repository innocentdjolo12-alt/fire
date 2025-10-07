
'use client';

import { useState } from 'react';

interface Message {
  text: string;
  isBot: boolean;
  timestamp: Date;
}

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      text: "Bonjour ! Je suis l'assistant virtuel de Job & Career. Comment puis-je vous aider aujourd'hui ?",
      isBot: true,
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const quickResponses = [
    "Comment créer un CV ?",
    "Voir les offres d'emploi",
    "Formations disponibles",
    "Contacter le support"
  ];

  const botResponses: { [key: string]: string } = {
    "comment créer un cv": "Pour créer votre CV, rendez-vous dans la section 'Créer CV' de notre site. Nous proposons plusieurs templates professionnels gratuits que vous pouvez personnaliser et télécharger en PDF.",
    "cv": "Pour créer votre CV, rendez-vous dans la section 'Créer CV' de notre site. Nous proposons plusieurs templates professionnels gratuits.",
    "offres d'emploi": "Vous trouverez toutes nos offres d'emploi dans la section 'Emplois'. Vous pouvez filtrer par ville, secteur d'activité et type de contrat pour trouver l'opportunité qui vous correspond.",
    "emploi": "Consultez notre section 'Emplois' pour découvrir les dernières opportunités. Nous avons des offres dans tous les secteurs d'activité en Côte d'Ivoire.",
    "formations": "Nous proposons des formations académiques et non-académiques, ainsi que des formations gratuites programmées. Visitez la section 'Formations' pour plus de détails.",
    "formation": "Découvrez nos formations dans la section dédiée. Nous avons des formations gratuites et payantes dans différents domaines.",
    "contact": "Vous pouvez nous contacter par email à euniceyohou.aip@gmail.com, par WhatsApp au +225 05 74 91 34 26, ou via notre formulaire de contact.",
    "aide": "Je peux vous aider avec : la création de CV, la recherche d'emploi, les formations, les informations de contact, et la navigation sur le site.",
    "tarif": "Consultez notre page 'Tarifs' pour découvrir nos différents plans : gratuit pour les candidats, premium à 15,000 FCFA/mois, et recruteur à 50,000 FCFA/mois.",
    "prix": "Nos services candidats de base sont gratuits. Le plan premium coûte 15,000 FCFA/mois et le plan recruteur 50,000 FCFA/mois.",
    "inscription": "Vous pouvez vous inscrire gratuitement sur notre plateforme. Rendez-vous sur la page 'Inscription' pour créer votre compte.",
    "connexion": "Utilisez la page 'Connexion' pour accéder à votre compte. Si vous avez oublié votre mot de passe, nous pouvons vous aider.",
    "bonjour": "Bonjour ! Je suis ravi de vous aider. Que puis-je faire pour vous aujourd'hui ?",
    "salut": "Salut ! Comment puis-je vous assister dans votre recherche d'emploi ou de formation ?",
    "merci": "De rien ! N'hésitez pas si vous avez d'autres questions. Je suis là pour vous aider !",
    "default": "Je ne suis pas sûr de comprendre votre question. Pourriez-vous reformuler ou choisir parmi les options suggérées ? Vous pouvez aussi nous contacter directement au +225 05 74 91 34 26."
  };

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      text,
      isBot: false,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      const normalizedText = text.toLowerCase();
      let response = botResponses.default;

      for (const [key, value] of Object.entries(botResponses)) {
        if (normalizedText.includes(key)) {
          response = value;
          break;
        }
      }

      const botMessage: Message = {
        text: response,
        isBot: true,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1000);
  };

  const handleQuickResponse = (response: string) => {
    handleSendMessage(response);
  };

  return (
    <>
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 w-14 h-14 bg-teal-600 text-white rounded-full shadow-lg hover:bg-teal-700 transition-colors cursor-pointer z-50 flex items-center justify-center animate-pulse"
        >
          <i className="ri-message-3-line text-xl w-6 h-6 flex items-center justify-center"></i>
        </button>
      )}

      {isOpen && (
        <div className="fixed bottom-6 right-6 w-80 h-96 bg-white rounded-lg shadow-xl border border-gray-200 z-50 flex flex-col">
          <div className="bg-teal-600 text-white p-4 rounded-t-lg flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <i className="ri-robot-line w-4 h-4 flex items-center justify-center"></i>
              </div>
              <div>
                <h3 className="font-semibold">Assistant Job & Career</h3>
                <p className="text-xs text-teal-100">En ligne</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="w-8 h-8 hover:bg-white/20 rounded-full flex items-center justify-center cursor-pointer"
            >
              <i className="ri-close-line w-4 h-4 flex items-center justify-center"></i>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-lg ${
                    message.isBot
                      ? 'bg-gray-100 text-gray-800'
                      : 'bg-teal-600 text-white'
                  }`}
                >
                  <p className="text-sm">{message.text}</p>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-gray-100 text-gray-800 p-3 rounded-lg">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-gray-200 p-4">
            <div className="flex flex-wrap gap-2 mb-3">
              {quickResponses.map((response, index) => (
                <button
                  key={index}
                  onClick={() => handleQuickResponse(response)}
                  className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs hover:bg-gray-200 transition-colors cursor-pointer"
                >
                  {response}
                </button>
              ))}
            </div>
            <div className="flex space-x-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage(inputValue)}
                placeholder="Tapez votre message..."
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm"
                disabled={isTyping}
              />
              <button
                onClick={() => handleSendMessage(inputValue)}
                disabled={isTyping}
                className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors cursor-pointer disabled:opacity-50"
              >
                <i className="ri-send-plane-line w-4 h-4 flex items-center justify-center"></i>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
