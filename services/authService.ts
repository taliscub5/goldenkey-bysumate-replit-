import { supabase } from '../lib/supabase';

export async function signupUser(email: string, password: string, full_name: string, phone: string, referred_by?: string | null) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name,
        phone,
        user_type: 'private',
        kyc_status: 'pending',
        referred_by
      }
    }
  });

  if (error) throw new Error(error.message);
  return data;
}