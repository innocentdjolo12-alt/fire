
'use client';

import { useState, useEffect } from 'react';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import Link from 'next/link';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

/** User profile shape returned from our tables */
interface UserProfile {
  id: string;
  prenom: string;
  nom: string;
  type: 'candidat' | 'formateur';
}

/** Centralised supabase client – created once per component render */
const supabase: SupabaseClient = createClient(supabaseUrl, supabaseAnonKey);

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);

  /** ----------------------------------------------------------------------
   *  Auth handling
   * ---------------------------------------------------------------------- */
  useEffect(() => {
    // Initialise current session (if any)
    checkUser();

    // Listen to auth changes (sign‑in / sign‑out)
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        if (event === 'SIGNED_IN') {
          setUser(session?.user ?? null);
          loadUserProfile(session?.user);
        } else if (event === 'SIGNED_OUT') {
          setUser(null);
          setUserProfile(null);
        }
      }
    );

    // Clean‑up the subscription on unmount
    return () => {
      subscription?.unsubscribe();
    };
  }, []);

  /** ----------------------------------------------------------------------
   *  Helper: fetch current user, then its profile from the appropriate table
   * ---------------------------------------------------------------------- */
  const checkUser = async () => {
    try {
      const { data, error } = await supabase.auth.getUser();
      if (error) throw error;
      setUser(data.user);
      if (data.user) {
        await loadUserProfile(data.user);
      }
    } catch (e) {
      console.error('Failed to get current user:', e);
    }
  };

  const loadUserProfile = async (authUser: any) => {
    if (!authUser) return;

    try {
      // Try candidates table first
      const { data: candidat, error: errCandidat } = await supabase
        .from('candidats')
        .select('*')
        .eq('id', authUser.id)
        .single();

      if (candidat) {
        setUserProfile({ ...candidat, type: 'candidat' });
        return;
      }
      if (errCandidat && errCandidat.code !== 'PGRST116') {
        // An unexpected error – surface it
        console.error('Error fetching candidat:', errCandidat);
      }

      // If not a candidat, try formateurs
      const { data: formateur, error: errFormateur } = await supabase
        .from('formateurs')
        .select('*')
        .eq('id', authUser.id)
        .single();

      if (formateur) {
        setUserProfile({ ...formateur, type: 'formateur' });
        return;
      }
      if (errFormateur && errFormateur.code !== 'PGRST116') {
        console.error('Error fetching formateur:', errFormateur);
      }
    } catch (e) {
      console.error('Failed to load user profile:', e);
    }
  };

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
    } catch (e) {
      console.error('Logout failed:', e);
    } finally {
      // Force a refresh to clear any stale client‑side state
      window.location.href = '/';
    }
  };

  /** ----------------------------------------------------------------------
   *  Navigation items
   * ---------------------------------------------------------------------- */
  const navItems = [
    { name: 'Accueil', href: '/' },
    { name: 'Emplois', href: '/emplois' },
    { name: 'Formations', href: '/formations' },
    { name: 'Boutique', href: '/boutique' },
    { name: 'Créer CV', href: '/cv-builder' },
    { name: 'À propos', href: '/a-propos' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header className="bg-white shadow-lg sticky top-0 z-40">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* ---- Logo ---- */}
          <Link href="/" className="flex items-center space-x-2 cursor-pointer">
            <img 
              src="https://static.readdy.ai/image/b776b6fd49c47b5b1971bab87bcd2ca5/a6db6aefa7d6160127d4792db1733a1e.png" 
              alt="Job & Career Logo" 
              className="w-10 h-10 rounded-lg object-cover"
            />
            <span className="text-xl font-bold text-gray-900 font-['Pacifico']">Job & Career</span>
          </Link>

          {/* ---- Desktop navigation ---- */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-gray-700 hover:text-teal-600 font-medium transition-colors cursor-pointer"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* ---- Desktop user actions ---- */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center">
                    <i className="ri-user-line w-4 h-4 flex items-center justify-center text-teal-600"></i>
                  </div>
                  <div className="text-sm">
                    <p className="font-medium text-gray-900">
                      {userProfile
                        ? `${userProfile.prenom} ${userProfile.nom}`
                        : user.email}
                    </p>
                    {userProfile && (
                      <p className="text-xs text-gray-500 capitalize">
                        {userProfile.type}
                      </p>
                    )}
                  </div>
                </div>

                <Link
                  href="/dashboard"
                  className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors cursor-pointer font-medium whitespace-nowrap"
                >
                  Dashboard
                </Link>

                <button
                  onClick={handleLogout}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer font-medium whitespace-nowrap"
                >
                  Déconnexion
                </button>
              </div>
            ) : (
              <>
                <Link
                  href="/connexion"
                  className="px-4 py-2 border border-teal-600 text-teal-600 rounded-lg hover:bg-teal-50 transition-colors cursor-pointer font-medium whitespace-nowrap"
                >
                  Connexion
                </Link>
                <Link
                  href="/inscription"
                  className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors cursor-pointer font-medium whitespace-nowrap"
                >
                  Inscription
                </Link>
              </>
            )}
          </div>

          {/* ---- Mobile hamburger ---- */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden w-8 h-8 flex items-center justify-center cursor-pointer"
            aria-label="Toggle menu"
          >
            <i
              className={`${
                isMenuOpen ? 'ri-close-line' : 'ri-menu-line'
              } text-xl w-6 h-6 flex items-center justify-center`}
            ></i>
          </button>
        </div>

        {/* ---- Mobile menu (collapsed) ---- */}
        {isMenuOpen && (
          <div className="md-hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-gray-700 hover:text-teal-600 font-medium transition-colors cursor-pointer"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}

              {user ? (
                <div className="pt-4 border-t border-gray-200 space-y-2">
                  {userProfile && (
                    <p className="text-sm font-medium text-gray-900">
                      {userProfile.prenom} {userProfile.nom} ({userProfile.type})
                    </p>
                  )}

                  <Link
                    href="/dashboard"
                    className="block w-full px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors text-center"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Dashboard
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="block w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-center"
                  >
                    Déconnexion
                  </button>
                </div>
              ) : (
                <div className="pt-4 border-t border-gray-200 space-y-2">
                  <Link
                    href="/connexion"
                    className="block w-full px-4 py-2 border border-teal-600 text-teal-600 rounded-lg hover:bg-teal-50 transition-colors font-medium text-center"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Connexion
                  </Link>
                  <Link
                    href="/inscription"
                    className="block w-full px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors font-medium text-center"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Inscription
                  </Link>
                </div>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
