
import type { Metadata } from "next";
import { Geist, Geist_Mono, Pacifico } from "next/font/google";
import "./globals.css";
import Script from 'next/script';

const pacifico = Pacifico({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-pacifico',
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Job & Career - Plateforme d'emploi et formation",
  description: "Trouvez votre emploi idéal et développez vos compétences avec Job & Career",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Pacifico&display=swap" rel="stylesheet" />
        <link href="https://cdn.jsdelivr.net/npm/remixicon@3.5.0/fonts/remixicon.css" rel="stylesheet" />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} ${pacifico.variable}`}>
        {children}
        
        <Script 
          src="https://readdy.ai/api/public/assistant/widget?projectId=d789ed54-267e-48b6-b88e-3fe64c43e3a2"
          strategy="afterInteractive"
          mode="hybrid"
          voice-show-transcript="true"
          theme="light"
          size="compact"
          accent-color="#14B8A6"
          button-base-color="#0D9488"
          button-accent-color="#FFFFFF"
          main-label="Assistant Job & Career"
          start-button-text="Commencer"
          end-button-text="Terminer l'appel"
          empty-chat-message="Bonjour ! Je suis votre assistant Job & Career. Comment puis-je vous aider avec votre recherche d'emploi, vos formations ou vos questions sur notre plateforme ?"
          empty-voice-message="Appuyez sur le bouton pour commencer à parler. Je peux vous aider avec vos questions sur l'emploi, les formations et nos services."
        />
      </body>
    </html>
  )
}
