// All remote operations are isolated here. Local preview needs no CDN.
window.API = {
  client: null,
  async connect() {
    const {url, anonKey} = window.DASHMIZE_CONFIG;
    if (!url || !anonKey) return null;
    const {createClient} = await import('https://esm.sh/@supabase/supabase-js@2');
    return this.client = createClient(url, anonKey);
  },
  require() { if (!this.client) throw new Error('Connect Supabase in js/config.js first. Local preview is available without an account.'); return this.client; },
  async result(promise) { const {data,error} = await promise; if(error) throw error; return data; },
  async user() { const data = await this.result(this.require().auth.getUser()); if(!data.user) throw new Error('Please sign in first.'); return data.user; }
};
