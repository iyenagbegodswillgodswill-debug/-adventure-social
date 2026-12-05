import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.57.0';

const SUPABASE_URL = 'https://fhjhbkbyglchiiunwohy.supabase.co';
const SUPABASE_KEY = 'sb_publishable_hAnq_0mwuXZowP77K-xluA_yHRhlyhq';

function sendToSignIn() {
  const next = location.pathname + location.search + location.hash;
  location.replace('./account.html?next=' + encodeURIComponent(next));
}

try {
  const supabase = createClient(SUPABASE_URL, SUPABASE_KEY, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
  });
  const { data, error } = await supabase.auth.getSession();
  if (error || !data?.session?.user) {
    sendToSignIn();
  } else {
    document.documentElement.classList.remove('adventure-auth-check');
    document.documentElement.dataset.adventureAuth = 'signed-in';
  }
} catch (error) {
  sendToSignIn();
}
