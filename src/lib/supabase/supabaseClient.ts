import { createClient } from "@/utils/supabase/client";

// Exporta o cliente do navegador instanciado de forma unificada
export const supabase = createClient();
