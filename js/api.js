// Accès aux données : Supabase en vrai, ou un faux serveur en mode démo (?demo).
import { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } from './config.js?v=305';
import { createDemoApi } from './demo.js?v=305';

// Charge une table par pages de 1000 : 5 pages en parallèle, puis la suite si besoin.
async function pagesInParallel(page, first = 5) {
  const out = [];
  let from = 0;
  for (;;) {
    const batch = await Promise.all(Array.from({ length: first }, (_, k) => page(from + k * 1000)));
    for (const d of batch) out.push(...d);
    if (batch[batch.length - 1].length < 1000) return out;
    from += first * 1000; first = 2;
  }
}

export const DEMO = window.YDP_DEMO === true || new URLSearchParams(location.search).has('demo');

class ApiError extends Error {}
// Coupure réseau : Chrome dit « Failed to fetch », Safari « Load failed » (ou une phrase traduite), toujours un TypeError.
const isNetworkError = (m) => /fetch|load failed|network|réseau|^TypeError/i.test(m || '');

function frenchAuthError(err) {
  const m = (err?.message || '').toLowerCase();
  if (m.includes('database error saving new user') || m.includes('jetable')) return 'Les adresses e-mail temporaires ne sont pas acceptées. Utilise ton adresse habituelle.';
  if (m.includes('invalid login')) return 'E-mail ou mot de passe incorrect.';
  if (m.includes('already registered') || m.includes('already been registered')) return 'Un compte existe déjà avec cet e-mail.';
  if (m.includes('password') && (m.includes('at least') || m.includes('should') || m.includes('short') || m.includes('weak'))) return 'Mot de passe trop simple : 8 caractères minimum, avec au moins une lettre et un chiffre.';
  if (m.includes('email') && m.includes('invalid')) return 'Adresse e-mail invalide.';
  if (m.includes('not confirmed')) return 'Confirme ton adresse e-mail (lien reçu par mail) avant de te connecter.';
  if (m.includes('rate limit') || m.includes('too many')) return 'Trop de tentatives. Réessaie dans quelques minutes.';
  if (isNetworkError(m)) return 'Pas de connexion internet.';
  return 'Une erreur est survenue. Réessaie.';
}

// Lien « mot de passe oublié » : Supabase revient sur l'appli avec #…type=recovery (repéré avant qu'il efface l'adresse).
const RECOVERY_LINK = /type=recovery/.test(location.hash);

function createSupabaseApi() {
  const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
    auth: { persistSession: true, autoRefreshToken: true },
  });

  async function rpc(name, args = {}, opts = {}) {
    let q = sb.rpc(name, args), timer;
    if (opts.timeoutMs) {
      const ctrl = new AbortController();
      timer = setTimeout(() => ctrl.abort(), opts.timeoutMs);
      q = q.abortSignal(ctrl.signal);
    }
    const { data, error } = await q;
    clearTimeout(timer);
    if (error && opts.timeoutMs && /abort/i.test(`${error.name} ${error.message} ${error.details}`)) {
      throw new ApiError(opts.timeoutMessage || 'Réseau trop lent. Réessaie dans un instant.');
    }
    if (error) {
      console.error(name, error);
      const offline = isNetworkError(error.message);
      if (!offline) logError(`rpc ${name}: ${error.message || error.code || '?'}`, { source: 'rpc' });
      throw new ApiError(offline ? 'Pas de connexion internet.' : 'Le serveur ne répond pas. Réessaie.');
    }
    return data;
  }

  // Journal des erreurs (table app_errors, sans donnée personnelle). Ne lève jamais d'erreur.
  function logError(message, extra = {}) {
    try {
      sb.rpc('log_client_error', {
        p_message: String(message).slice(0, 500), p_source: extra.source || null, p_line: extra.line ?? null,
        p_stack: extra.stack ? String(extra.stack).slice(0, 2000) : null, p_screen: extra.screen || null,
        p_version: extra.version || null, p_ua: navigator.userAgent.slice(0, 300),
      }).then(() => {}, () => {});
    } catch {}
  }

  return {
    demo: false,
    logError,
    async getUser() {
      const { data } = await sb.auth.getSession();
      return data.session?.user ?? null;
    },
    onAuthChange(cb, onRecovery) {
      sb.auth.onAuthStateChange((e, session) => {
        cb(session?.user ?? null);
        if (e === 'PASSWORD_RECOVERY' && onRecovery) onRecovery();
      });
    },
    cameFromRecoveryLink: () => RECOVERY_LINK,
    async sendPasswordReset(email) {
      const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: this.redirectUrl() });
      if (error) throw new ApiError(frenchAuthError(error));
    },
    async updatePassword(password) {
      const { error } = await sb.auth.updateUser({ password });
      if (error) throw new ApiError(frenchAuthError(error));
    },
    async signIn(email, password) {
      const { data, error } = await sb.auth.signInWithPassword({ email, password });
      if (error) throw new ApiError(frenchAuthError(error));
      return data.user;
    },
    async signUp(email, password, pseudo) {
      // Adresses jetables refusées (liste dans la base : blocked_email_domains).
      const ok = await rpc('email_allowed', { p_email: email }).catch(() => true);
      if (ok === false) throw new ApiError('Les adresses e-mail temporaires ne sont pas acceptées. Utilise ton adresse habituelle.');
      const { data, error } = await sb.auth.signUp({ email, password, options: { data: { pseudo } } });
      if (error) throw new ApiError(frenchAuthError(error));
      if (!data.session) {
        return { user: data.user, needsConfirmation: true };
      }
      return { user: data.user, needsConfirmation: false };
    },
    async signOut() { await sb.auth.signOut(); },
    // Retour sur la même page après Google ou le lien « mot de passe oublié ».
    redirectUrl() { return location.origin + location.pathname; },
    async signInWithGoogle() {
      const { error } = await sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: this.redirectUrl() } });
      if (error) throw new ApiError(error.message?.toLowerCase().includes('provider') ? 'La connexion Google n\'est pas encore activée.' : frenchAuthError(error));
    },
    // Connexion avec le jeton renvoyé par le bouton officiel Google (affiche le nom de l'appli, pas l'adresse Supabase).
    async signInWithGoogleToken(token, nonce) {
      const { error } = await sb.auth.signInWithIdToken({ provider: 'google', token, nonce });
      if (error) throw new ApiError(frenchAuthError(error));
    },

    // Tous les restos (par pages de 1000 : limite du serveur). Les 5 premières pages partent en même temps
    // (≈ 4 200 restos) : beaucoup plus rapide que page par page.
    async listEstablishments() {
      const page = (from) => sb.from('establishments')
        .select('id,name,brand,city,address,lat,lng,has_dine_in,has_drive,on_highway')
        .order('id').range(from, from + 999)
        .then(({ data, error }) => { if (error) throw new ApiError('Impossible de charger les restaurants.'); return data; });
      return pagesInParallel(page);
    },
    statusesInBox: (s, w, n, e) => rpc('get_statuses_in_box', { p_south: s, p_west: w, p_north: n, p_east: e }),
    highwayStatuses: () => rpc('get_highway_statuses'),
    allStatuses: () => rpc('get_all_statuses'),
    nearby: (lat, lng, radius = 5000, limit = 50) =>
      rpc('get_nearby_establishments', { p_lat: lat, p_lng: lng, p_radius_m: radius, p_limit: limit }),
    search: (q, lat = null, lng = null) =>
      rpc('search_establishments', { p_query: q, p_lat: lat, p_lng: lng, p_limit: 20 }),
    serviceStatus: (id, service) => rpc('get_service_status', { p_establishment: id, p_service: service }),
    history: (id, service) => rpc('get_history', { p_establishment: id, p_service: service, p_limit: 5 }),
    calmerNearby: (id) => rpc('calmer_nearby_info', { p_id: id }),
    // Horaires d'ouverture de tous les restos (table opening_hours). {} si absente.
    // Catalogue des avatars et bannières proposés par l'appli (avec niveau requis).
    async customizations() {
      const { data, error } = await sb.from('customizations').select('kind,code,value,min_level,requires_badge').eq('is_active', true).order('sort_order');
      return error ? [] : data;
    },
    setCustomization: (kind, code) => rpc('set_customization', { p_kind: kind, p_code: code }),
    // hours = la salle (ou le resto entier si on ne sait pas mieux) ; drive = le drive, seulement quand on connaît son horaire à lui (v296).
    async openingHours() {
      const hours = {}, drive = {};
      const page = (from) => sb.from('opening_hours').select('establishment_id,hours,drive_hours').order('establishment_id').range(from, from + 999)
        .then(({ data, error }) => { if (error || !data) throw new Error('hours'); return data; });
      try {
        for (const r of await pagesInParallel(page)) {
          hours[r.establishment_id] = r.hours;
          if (r.drive_hours) drive[r.establishment_id] = r.drive_hours;
        }
      } catch {}
      return { hours, drive };
    },
    // Courbe d'affluence habituelle (Google Maps) : 168 valeurs, jour 0 = dimanche. null si absente.
    async popularTimes(id) {
      const { data, error } = await sb.from('popular_times').select('profile').eq('establishment_id', id).maybeSingle();
      if (error) return null; // table pas encore créée : on garde la courbe type
      return data?.profile || null;
    },
    ranking: (scope = 'month', city = null) => rpc('get_ranking', { p_scope: scope, p_city: city }),
    friendsRanking: (scope = 'month') => rpc('get_friends_ranking', { p_scope: scope }),
    publicProfile: (pseudo) => rpc('get_public_profile', { p_pseudo: pseudo }),
    submitReport: (r) => rpc('submit_report', {
      p_establishment: r.establishmentId, p_service: r.service, p_level: r.level,
      p_wait: r.wait || null, p_lat: r.lat, p_lng: r.lng, p_accuracy_m: r.accuracy,
    }, { timeoutMs: 25000, timeoutMessage: 'Réseau trop lent : ton signalement n\'est peut-être pas parti. Réessaie quand tu captes mieux.' }),
    // Partenaires : liste publique, compteurs anonymes, espace du restaurateur.
    partners: () => rpc('get_partners'),
    monthlyPrize: () => rpc('get_monthly_prize'),
    lastMonthPodium: () => rpc('get_last_month_podium'),
    registerDevice: (d) => rpc('register_device', { p_device: d }).catch(() => {}),
    appFlags: () => rpc('get_app_flags'),
    submitFeedback: (message, context) => rpc('submit_feedback', { p_message: message, p_context: context }),
    // Réponses aux avis (v295) : l'administrateur répond (contrôlé par la base), la personne lit sa réponse dans l'appli.
    replyFeedback: (id, reply) => rpc('reply_feedback', { p_id: id, p_reply: reply }),
    myFeedback: () => rpc('my_feedback'),
    markFeedbackRead: (ids) => rpc('mark_feedback_read', { p_ids: ids }).catch(() => {}),
    partnerTrack: (id, kind) => rpc('partner_track', { p_establishment: id, p_kind: kind }).catch(() => {}),
    myRestaurant: () => rpc('get_my_restaurant'),
    adminDashboard: () => rpc('get_admin_dashboard'), // réservé au compte d'Alexis (contrôlé par la base)
    drawWheel: (month) => rpc('get_draw_wheel', { p_month: month || null }), // roue du tirage (admin, contrôlé par la base)
    saveDraw: (month, pseudo) => rpc('save_draw_result', { p_month: month, p_pseudo: pseudo }),
    setPartnerOffer: (o) => rpc('set_partner_offer', { p_title: o.title || '', p_details: o.details || null, p_hours: o.hours || 24, p_only_when_calm: !!o.onlyWhenCalm }),
    myProfile: () => rpc('get_my_profile'),
    badgesProgress: () => rpc('get_badges_progress'),
    changePseudo: (p) => rpc('change_pseudo', { new_pseudo: p }),
    setReferrer: (code) => rpc('set_referrer', { p_code: code }),
    toggleFavorite: (id) => rpc('toggle_favorite', { est: id }),
    myFavorites: () => rpc('my_favorites'),
    pushPublicKey: () => rpc('get_push_public_key'),
    savePushSubscription: (s) => rpc('save_push_subscription', { p_endpoint: s.endpoint, p_p256dh: s.keys.p256dh, p_auth: s.keys.auth }),
    deletePushSubscription: (endpoint) => rpc('delete_push_subscription', { p_endpoint: endpoint || null }),
    // Notification de test (27/11/2026) : la fonction Edge vérifie le compte et n'envoie qu'à ses abonnements.
    async pushTest(endpoint) {
      const { data, error } = await sb.functions.invoke('send-calm-alert', { body: { action: 'test', endpoint: endpoint || null } });
      if (!error) return data;
      try { return await error.context.json(); } catch { return { ok: false, message: 'Le serveur ne répond pas. Réessaie.' }; }
    },
    exportMyData: () => rpc('export_my_data'),
    deleteMyAccount: () => rpc('delete_my_account'),
  };
}

export const api = DEMO ? createDemoApi() : createSupabaseApi();
export { ApiError };
