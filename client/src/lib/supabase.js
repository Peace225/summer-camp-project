import { createClient } from '@supabase/supabase-js'

// Récupération des variables d'environnement via l'objet import.meta.env de Vite
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// Vérification de sécurité : affiche un avertissement sans bloquer l'exécution du reste du site
if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    "⚠️ Configuration Supabase : Les variables VITE_SUPABASE_URL ou VITE_SUPABASE_ANON_KEY " +
    "sont manquantes dans votre fichier .env.local."
  );
}

/**
 * Initialisation du client Supabase.
 * On utilise des valeurs de repli (placeholders) pour éviter que createClient 
 * ne déclenche une erreur critique si les variables sont undefined.
 */
export const supabase = createClient(
  supabaseUrl || 'https://egmwccgjlpocjvbntffp.supabase.co',
  supabaseAnonKey || 'placeholder-key'
)