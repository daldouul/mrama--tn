// ============================================
// MRAMA.TN — Data Layer (LocalStorage)
// ============================================

const DB = {
  // --- Keys ---
  KEYS: {
    USERS: 'mrama_users',
    SESSION: 'mrama_session',
    CHANTIERS: 'mrama_chantiers',
    ETAPES: 'mrama_etapes',
    MEDIAS: 'mrama_medias',
    DEPENSES: 'mrama_depenses',
    RAPPORTS: 'mrama_rapports',
    ALERTES: 'mrama_alertes',
    MESSAGES: 'mrama_messages',
  },

  get(key) {
    try {
      return JSON.parse(localStorage.getItem(key)) || [];
    } catch { return []; }
  },

  getObj(key) {
    try {
      return JSON.parse(localStorage.getItem(key)) || null;
    } catch { return null; }
  },

  set(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  },

  push(key, item) {
    const arr = DB.get(key);
    arr.push(item);
    DB.set(key, arr);
    return item;
  },

  update(key, id, updates) {
    const arr = DB.get(key);
    const idx = arr.findIndex(x => x.id === id);
    if (idx !== -1) {
      arr[idx] = { ...arr[idx], ...updates };
      DB.set(key, arr);
      return arr[idx];
    }
    return null;
  },

  delete(key, id) {
    const arr = DB.get(key).filter(x => x.id !== id);
    DB.set(key, arr);
  },

  findById(key, id) {
    return DB.get(key).find(x => x.id === id) || null;
  },

  filter(key, predicate) {
    return DB.get(key).filter(predicate);
  },

  nextId(key) {
    const arr = DB.get(key);
    return arr.length > 0 ? Math.max(...arr.map(x => x.id)) + 1 : 1;
  }
};

// ============================================
// SEED DATA (Mock realistic data)
// ============================================

function seedData() {
  if (localStorage.getItem('mrama_seeded') === 'v2') return;

  // --- Users ---
  const users = [
    {
      id: 1, nom: 'Ben Salem', prenom: 'Karim',
      email: 'client@demo.tn', motDePasse: 'demo123',
      telephone: '+33 6 12 34 56 78', role: 'CLIENT',
      paysResidence: 'France', adresseEtranger: 'Paris, 75001',
      dateCreation: '2024-01-15'
    },
    {
      id: 2, nom: 'Mansouri', prenom: 'Amine',
      email: 'chef@demo.tn', motDePasse: 'demo123',
      telephone: '+216 98 765 432', role: 'CHEF',
      specialite: 'Génie Civil', entreprise: 'BatiTN SARL',
      dateCreation: '2024-01-10'
    },
    {
      id: 3, nom: 'Trabelsi', prenom: 'Mohamed',
      email: 'ouvrier@demo.tn', motDePasse: 'demo123',
      telephone: '+216 22 111 222', role: 'OUVRIER',
      metier: 'Maçon', entreprise: 'BatiTN SARL',
      numBadge: 'OUV-2024-003',
      dateCreation: '2024-02-01'
    },
    {
      id: 4, nom: 'Chaouachi', prenom: 'Leila',
      email: 'leila@demo.tn', motDePasse: 'demo123',
      telephone: '+49 30 1234 5678', role: 'CLIENT',
      paysResidence: 'Allemagne', adresseEtranger: 'Berlin, 10115',
      dateCreation: '2024-03-05'
    }
  ];
  DB.set(DB.KEYS.USERS, users);

  // --- Chantiers ---
  const chantiers = [
    {
      id: 1, titre: 'Villa Moderne - La Marsa',
      adresse: 'Rue des Jasmins, La Marsa, Tunis',
      clientId: 1, chefId: 2, ouvrierIds: [3],
      dateDebut: '2024-02-01', dateFin: '2024-12-31',
      budgetTotal: 280000, budgetDepense: 142500,
      statut: 'EN_COURS', tauxAvancement: 52,
      description: 'Construction d\'une villa R+1 avec piscine et jardin paysager.',
      emoji: '🏡', codeAcces: 'MARS-7842'
    },
    {
      id: 2, titre: 'Appartement Duplex - Ennasr',
      adresse: '18 Résidence Ennasr, Ariana',
      clientId: null, chefId: 2, ouvrierIds: [],
      dateDebut: '2024-05-15', dateFin: '2025-03-30',
      budgetTotal: 150000, budgetDepense: 38000,
      statut: 'EN_COURS', tauxAvancement: 25,
      description: 'Aménagement intérieur et finitions d\'un duplex de 180m².',
      emoji: '🏢', codeAcces: 'ENNS-3315'
    },
    {
      id: 3, titre: 'Villa Hammamet - Plage',
      adresse: 'Zone Touristique Nord, Hammamet',
      clientId: 4, chefId: 2, ouvrierIds: [],
      dateDebut: '2023-09-01', dateFin: '2024-04-30',
      budgetTotal: 380000, budgetDepense: 380000,
      statut: 'TERMINE', tauxAvancement: 100,
      description: 'Villa vue mer avec toutes les finitions luxe.',
      emoji: '🌊', codeAcces: 'HAMM-5529'
    }
  ];
  DB.set(DB.KEYS.CHANTIERS, chantiers);

  // --- Etapes ---
  const etapes = [
    // Chantier 1
    { id: 1, chantierId: 1, titre: 'Fondations & Terrassement', description: 'Excavation, semelles filantes, radier général', ordre: 1, statut: 'TERMINE', dateDebut: '2024-02-01', dateFin: '2024-03-15' },
    { id: 2, chantierId: 1, titre: 'Gros Œuvre - RDC', description: 'Colonnes, poutres, hourdis du rez-de-chaussée', ordre: 2, statut: 'TERMINE', dateDebut: '2024-03-16', dateFin: '2024-05-30' },
    { id: 3, chantierId: 1, titre: 'Gros Œuvre - R+1', description: 'Structure du premier étage complète', ordre: 3, statut: 'TERMINE', dateDebut: '2024-06-01', dateFin: '2024-07-31' },
    { id: 4, chantierId: 1, titre: 'Maçonnerie & Cloisonnement', description: 'Murs en briques, cloisons intérieures', ordre: 4, statut: 'EN_COURS', dateDebut: '2024-08-01', dateFin: '2024-09-30' },
    { id: 5, chantierId: 1, titre: 'Plomberie & Électricité', description: 'Réseaux d\'eau, électricité, gaz', ordre: 5, statut: 'EN_ATTENTE', dateDebut: '2024-10-01', dateFin: '2024-10-31' },
    { id: 6, chantierId: 1, titre: 'Revêtements & Finitions', description: 'Carrelage, peinture, menuiserie', ordre: 6, statut: 'EN_ATTENTE', dateDebut: '2024-11-01', dateFin: '2024-12-31' },
    // Chantier 2
    { id: 7, chantierId: 2, titre: 'Démolition & Préparation', description: 'Démolition cloisons existantes', ordre: 1, statut: 'TERMINE', dateDebut: '2024-05-15', dateFin: '2024-06-15' },
    { id: 8, chantierId: 2, titre: 'Gros Œuvre & Structure', description: 'Renforcement structure, nouvelles ouvertures', ordre: 2, statut: 'EN_COURS', dateDebut: '2024-06-16', dateFin: '2024-08-31' },
    { id: 9, chantierId: 2, titre: 'Menuiserie Intérieure', description: 'Portes, placards, escalier duplex', ordre: 3, statut: 'EN_ATTENTE', dateDebut: '2024-09-01', dateFin: '2024-11-30' },
    { id: 10, chantierId: 2, titre: 'Finitions & Livraison', description: 'Peinture, équipements, livraison', ordre: 4, statut: 'EN_ATTENTE', dateDebut: '2024-12-01', dateFin: '2025-03-30' },
  ];
  DB.set(DB.KEYS.ETAPES, etapes);

  // --- Medias ---
  const now = new Date();
  const medias = [
    { id: 1, chantierId: 1, url: null, type: 'PHOTO', horodatage: '2024-08-20T09:15:00', latitude: 36.8895, longitude: 10.3242, statut: 'VALIDE', ouvrierId: 3, description: 'Maçonnerie façade ouest', emoji: '🧱' },
    { id: 2, chantierId: 1, url: null, type: 'PHOTO', horodatage: '2024-08-21T11:30:00', latitude: 36.8895, longitude: 10.3242, statut: 'VALIDE', ouvrierId: 3, description: 'Vue ensemble RDC', emoji: '🏗️' },
    { id: 3, chantierId: 1, url: null, type: 'PHOTO', horodatage: '2024-08-22T14:00:00', latitude: 36.8895, longitude: 10.3242, statut: 'EN_ATTENTE', ouvrierId: 3, description: 'Cloisonnement chambre principale', emoji: '🏠' },
    { id: 4, chantierId: 1, url: null, type: 'VIDEO', horodatage: '2024-08-19T10:00:00', latitude: 36.8895, longitude: 10.3242, statut: 'VALIDE', ouvrierId: 3, description: 'Tour du chantier - semaine 28', emoji: '🎬' },
    { id: 5, chantierId: 2, url: null, type: 'PHOTO', horodatage: '2024-07-10T08:45:00', latitude: 36.8942, longitude: 10.1956, statut: 'VALIDE', ouvrierId: 3, description: 'Renforcement pilier central', emoji: '🔨' },
    { id: 6, chantierId: 1, url: null, type: 'PHOTO', horodatage: '2024-08-23T16:20:00', latitude: 36.8895, longitude: 10.3242, statut: 'VALIDE', ouvrierId: 3, description: 'Coulage dalle terrasse', emoji: '🏗️' },
  ];
  DB.set(DB.KEYS.MEDIAS, medias);

  // --- Depenses ---
  const depenses = [
    { id: 1, chantierId: 1, libelle: 'Ciment & Sable - Fournisseur Jabeur', montant: 18500, categorie: 'Matériaux', date: '2024-02-10', justificatif: 'Facture n°2024-156', valide: true, chefId: 2 },
    { id: 2, chantierId: 1, libelle: 'Fer à béton 16mm - 12 tonnes', montant: 32000, categorie: 'Matériaux', date: '2024-02-25', justificatif: 'Facture n°2024-198', valide: true, chefId: 2 },
    { id: 3, chantierId: 1, libelle: 'Main d\'œuvre fondations - Mars', montant: 15000, categorie: 'Main d\'œuvre', date: '2024-03-31', justificatif: 'Bordereau MO-03/2024', valide: true, chefId: 2 },
    { id: 4, chantierId: 1, libelle: 'Grue mobile - location 3 mois', montant: 22000, categorie: 'Équipement', date: '2024-04-01', justificatif: 'Contrat location GRU-24', valide: true, chefId: 2 },
    { id: 5, chantierId: 1, libelle: 'Briques & Hourdis - Lot 1', montant: 28000, categorie: 'Matériaux', date: '2024-06-15', justificatif: 'Facture n°2024-445', valide: true, chefId: 2 },
    { id: 6, chantierId: 1, libelle: 'Main d\'œuvre Gros Œuvre - R+1', montant: 18000, categorie: 'Main d\'œuvre', date: '2024-07-31', justificatif: 'Bordereau MO-07/2024', valide: true, chefId: 2 },
    { id: 7, chantierId: 1, libelle: 'Buses & Tuyaux PVC - Plomberie', montant: 9000, categorie: 'Matériaux', date: '2024-08-05', justificatif: 'Facture n°2024-612', valide: false, chefId: 2 },
    { id: 8, chantierId: 2, libelle: 'Démolition & Évacuation décombres', montant: 8500, categorie: 'Travaux', date: '2024-05-20', justificatif: 'Devis DEM-2024-02', valide: true, chefId: 2 },
    { id: 9, chantierId: 2, libelle: 'Bois de charpente & plancher', montant: 14500, categorie: 'Matériaux', date: '2024-06-28', justificatif: 'Facture n°2024-389', valide: true, chefId: 2 },
    { id: 10, chantierId: 2, libelle: 'Main d\'œuvre Juillet', montant: 15000, categorie: 'Main d\'œuvre', date: '2024-07-31', justificatif: 'Bordereau MO-2/07', valide: true, chefId: 2 },
  ];
  DB.set(DB.KEYS.DEPENSES, depenses);

  // --- Rapports ---
  const rapports = [
    { id: 1, chantierId: 1, dateGeneration: '2024-08-01', type: 'MENSUEL', contenu: 'Rapport mensuel Juillet 2024 : Achèvement du gros œuvre R+1. Avancement global : 48%. Dépenses du mois : 18 000 DT. Prochaine étape : Maçonnerie.', periodeDebut: '2024-07-01', periodeFin: '2024-07-31', statut: 'GENERE', chefId: 2 },
    { id: 2, chantierId: 1, dateGeneration: '2024-07-01', type: 'MENSUEL', contenu: 'Rapport mensuel Juin 2024 : Poursuite gros œuvre RDC. Avancement : 35%. Conformité respectée.', periodeDebut: '2024-06-01', periodeFin: '2024-06-30', statut: 'GENERE', chefId: 2 },
    { id: 3, chantierId: 2, dateGeneration: '2024-07-15', type: 'AVANCEMENT', contenu: 'Rapport d\'avancement mi-juillet : Phase démolition terminée à 100%. Début renforcement structure.', periodeDebut: '2024-07-01', periodeFin: '2024-07-15', statut: 'GENERE', chefId: 2 },
  ];
  DB.set(DB.KEYS.RAPPORTS, rapports);

  // --- Alertes ---
  const alertes = [
    { id: 1, chantierId: 1, type: 'RETARD', message: 'L\'étape "Plomberie & Électricité" risque d\'être retardée de 2 semaines en raison de la livraison des buses PVC.', dateCreation: '2024-08-22T10:00:00', resolue: false, gravite: 'HAUTE', chefId: 2 },
    { id: 2, chantierId: 1, type: 'DEPASSE_BUDGET', message: 'Le budget de la catégorie "Matériaux" a dépassé 85% de l\'allocation prévue.', dateCreation: '2024-08-15T14:30:00', resolue: false, gravite: 'MOYENNE', chefId: 2 },
    { id: 3, chantierId: 2, type: 'VALIDATION', message: '3 nouvelles photos soumises par l\'ouvrier Trabelsi Mohamed sont en attente de validation.', dateCreation: '2024-08-20T09:00:00', resolue: true, gravite: 'FAIBLE', chefId: 2 },
    { id: 4, chantierId: 1, type: 'METEO', message: 'Alerte météo : Fortes chaleurs prévues (42°C) du 25 au 28 août. Adaptation des horaires recommandée.', dateCreation: '2024-08-24T07:00:00', resolue: false, gravite: 'MOYENNE', chefId: 2 },
  ];
  DB.set(DB.KEYS.ALERTES, alertes);

  // --- Messages ---
  const messages = [
    { id: 1, expediteurId: 1, destinataireId: 2, chantierId: 1, contenu: 'Bonjour Amine, pouvez-vous me donner une mise à jour sur l\'avancement de la maçonnerie ? Merci.', dateEnvoi: '2024-08-22T18:30:00', lu: true },
    { id: 2, expediteurId: 2, destinataireId: 1, chantierId: 1, contenu: 'Bonjour M. Ben Salem ! La maçonnerie avance bien, nous sommes à environ 60% de la façade ouest. Je vous envoie des photos demain matin.', dateEnvoi: '2024-08-22T19:15:00', lu: true },
    { id: 3, expediteurId: 1, destinataireId: 2, chantierId: 1, contenu: 'Parfait, merci ! Avez-vous eu des problèmes avec la livraison des buses PVC dont vous parliez dans l\'alerte ?', dateEnvoi: '2024-08-23T09:00:00', lu: true },
    { id: 4, expediteurId: 2, destinataireId: 1, chantierId: 1, contenu: 'Oui, le fournisseur a repoussé la livraison au 5 septembre. Cela va décaler légèrement la phase plomberie, mais nous rattrapons sur les autres postes.', dateEnvoi: '2024-08-23T10:30:00', lu: false },
    { id: 5, expediteurId: 1, destinataireId: 2, chantierId: 2, contenu: 'Bonjour, où en est-on avec le renforcement de la structure du duplex ?', dateEnvoi: '2024-08-24T11:00:00', lu: false },
  ];
  DB.set(DB.KEYS.MESSAGES, messages);

  localStorage.setItem('mrama_seeded', 'v2');
  console.log('✅ MRAMA.TN — Données de démonstration chargées (v2)');
}

// --- Auth helpers ---
const Auth = {
  login(email, motDePasse) {
    const users = DB.get(DB.KEYS.USERS);
    const user = users.find(u => u.email === email && u.motDePasse === motDePasse);
    if (user) {
      const session = { userId: user.id, role: user.role, nom: user.nom, prenom: user.prenom, token: Date.now().toString(36) };
      DB.set(DB.KEYS.SESSION, session);
      return { success: true, session };
    }
    return { success: false, error: 'Email ou mot de passe invalide.' };
  },

  register(data) {
    const users = DB.get(DB.KEYS.USERS);
    if (users.find(u => u.email === data.email)) {
      return { success: false, error: 'Cet email est déjà utilisé.' };
    }
    const newUser = { id: DB.nextId(DB.KEYS.USERS), ...data, dateCreation: new Date().toISOString().split('T')[0] };
    DB.push(DB.KEYS.USERS, newUser);
    return { success: true, user: newUser };
  },

  logout() {
    localStorage.removeItem(DB.KEYS.SESSION);
    // Resolve path relative to current depth
    const depth = window.location.pathname.split('/').filter(Boolean).length;
    const prefix = depth > 1 ? '../' : '';
    window.location.href = prefix + 'login.html';
  },

  getSession() {
    return DB.getObj(DB.KEYS.SESSION);
  },

  require(roles) {
    const session = Auth.getSession();
    if (!session) {
      window.location.href = '../login.html';
      return null;
    }
    if (roles && !roles.includes(session.role)) {
      window.location.href = '../login.html';
      return null;
    }
    return session;
  },

  getUser() {
    const session = Auth.getSession();
    if (!session) return null;
    return DB.findById(DB.KEYS.USERS, session.userId);
  }
};

// --- Business logic helpers ---
const Chantier = {
  getForClient(clientId) {
    return DB.filter(DB.KEYS.CHANTIERS, c => c.clientId === clientId);
  },
  getForChef(chefId) {
    return DB.filter(DB.KEYS.CHANTIERS, c => c.chefId === chefId);
  },
  getForOuvrier(ouvrierId) {
    return DB.filter(DB.KEYS.CHANTIERS, c => Array.isArray(c.ouvrierIds) && c.ouvrierIds.includes(ouvrierId));
  },
  getForMember(userId, role) {
    if (role === 'CLIENT') return Chantier.getForClient(userId);
    if (role === 'CHEF') return Chantier.getForChef(userId);
    if (role === 'OUVRIER') return Chantier.getForOuvrier(userId);
    return [];
  },
  rejoindreParCode(code, userId, role) {
    const all = DB.get(DB.KEYS.CHANTIERS);
    const normalized = code.trim().toUpperCase();
    const chantier = all.find(c => c.codeAcces && c.codeAcces.toUpperCase() === normalized);
    if (!chantier) return { success: false, error: 'Code invalide. Vérifiez le code et réessayez.' };
    if (role === 'CLIENT') {
      if (chantier.clientId === userId) return { success: false, error: 'Vous êtes déjà client de ce projet.' };
      if (chantier.clientId !== null && chantier.clientId !== undefined)
        return { success: false, error: 'Ce projet a déjà un client assigné.' };
      DB.update(DB.KEYS.CHANTIERS, chantier.id, { clientId: userId });
      const updated = DB.findById(DB.KEYS.CHANTIERS, chantier.id);
      return { success: true, chantier: updated };
    }
    if (role === 'CHEF') {
      if (chantier.chefId === userId) return { success: false, error: 'Vous gérez déjà ce projet.' };
      return { success: false, error: 'Un seul chef par chantier. Vous êtes le créateur du projet.' };
    }
    if (role === 'OUVRIER') {
      const ids = Array.isArray(chantier.ouvrierIds) ? chantier.ouvrierIds : [];
      if (ids.includes(userId)) return { success: false, error: 'Vous êtes déjà membre de ce chantier.' };
      ids.push(userId);
      DB.update(DB.KEYS.CHANTIERS, chantier.id, { ouvrierIds: ids });
      const updated = DB.findById(DB.KEYS.CHANTIERS, chantier.id);
      return { success: true, chantier: updated };
    }
    return { success: false, error: 'Rôle non reconnu.' };
  },
  genererCode(chantierId) {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    const rand4 = () => Array.from({length: 4}, () => chars[Math.floor(Math.random()*chars.length)]).join('');
    const code = rand4() + '-' + rand4();
    DB.update(DB.KEYS.CHANTIERS, chantierId, { codeAcces: code });
    return code;
  },
  creerChantier(chefId, data) {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    const rand4 = () => Array.from({length: 4}, () => chars[Math.floor(Math.random()*chars.length)]).join('');
    const code = rand4() + '-' + rand4();
    const chantier = DB.push(DB.KEYS.CHANTIERS, {
      id: DB.nextId(DB.KEYS.CHANTIERS),
      chefId,
      clientId: null,
      ouvrierIds: [],
      codeAcces: code,
      statut: 'EN_COURS',
      tauxAvancement: 0,
      budgetDepense: 0,
      dateCreation: new Date().toISOString().split('T')[0],
      ...data
    });
    // Create initial etapes if provided
    if (data.etapes && Array.isArray(data.etapes)) {
      data.etapes.forEach((titre, i) => {
        DB.push(DB.KEYS.ETAPES, {
          id: DB.nextId(DB.KEYS.ETAPES),
          chantierId: chantier.id,
          titre,
          description: '',
          ordre: i + 1,
          statut: 'EN_ATTENTE',
          dateDebut: null,
          dateFin: null
        });
      });
    }
    return chantier;
  },
  getEtapes(chantierId) {
    return DB.filter(DB.KEYS.ETAPES, e => e.chantierId === chantierId).sort((a, b) => a.ordre - b.ordre);
  },
  getMedias(chantierId, type = null) {
    return DB.filter(DB.KEYS.MEDIAS, m => m.chantierId === chantierId && (!type || m.type === type));
  },
  getDepenses(chantierId) {
    return DB.filter(DB.KEYS.DEPENSES, d => d.chantierId === chantierId);
  },
  getRapports(chantierId) {
    return DB.filter(DB.KEYS.RAPPORTS, r => r.chantierId === chantierId);
  },
  getAlertes(chantierId) {
    return DB.filter(DB.KEYS.ALERTES, a => a.chantierId === chantierId);
  },
  calculerAvancement(chantierId) {
    const etapes = Chantier.getEtapes(chantierId);
    if (etapes.length === 0) return 0;
    const terminees = etapes.filter(e => e.statut === 'TERMINE').length;
    return Math.round((terminees / etapes.length) * 100);
  },
  getBudgetRestant(chantierId) {
    const c = DB.findById(DB.KEYS.CHANTIERS, chantierId);
    if (!c) return 0;
    const depenses = Chantier.getDepenses(chantierId);
    const total = depenses.filter(d => d.valide).reduce((sum, d) => sum + d.montant, 0);
    return c.budgetTotal - total;
  }
};

const Messages = {
  getConversation(userId1, userId2, chantierId) {
    return DB.filter(DB.KEYS.MESSAGES, m =>
      m.chantierId === chantierId &&
      ((m.expediteurId === userId1 && m.destinataireId === userId2) ||
       (m.expediteurId === userId2 && m.destinataireId === userId1))
    ).sort((a, b) => new Date(a.dateEnvoi) - new Date(b.dateEnvoi));
  },
  getUnread(userId) {
    return DB.filter(DB.KEYS.MESSAGES, m => m.destinataireId === userId && !m.lu).length;
  },
  send(expediteurId, destinataireId, chantierId, contenu) {
    return DB.push(DB.KEYS.MESSAGES, {
      id: DB.nextId(DB.KEYS.MESSAGES),
      expediteurId, destinataireId, chantierId, contenu,
      dateEnvoi: new Date().toISOString(),
      lu: false
    });
  }
};

// --- Utility functions ---
function formatDate(dateStr) {
  if (!dateStr) return '—';
  return new Intl.DateTimeFormat('fr-TN', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(dateStr));
}

function formatDateTime(dateStr) {
  if (!dateStr) return '—';
  return new Intl.DateTimeFormat('fr-TN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }).format(new Date(dateStr));
}

function formatCurrency(amount) {
  return new Intl.NumberFormat('fr-TN', { minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(amount) + ' DT';
}

function timeAgo(dateStr) {
  const diff = (Date.now() - new Date(dateStr)) / 1000;
  if (diff < 60) return 'À l\'instant';
  if (diff < 3600) return Math.floor(diff / 60) + ' min';
  if (diff < 86400) return Math.floor(diff / 3600) + 'h';
  return Math.floor(diff / 86400) + 'j';
}

function getInitials(prenom, nom) {
  return ((prenom?.[0] || '') + (nom?.[0] || '')).toUpperCase();
}

function statutBadge(statut) {
  const map = {
    'TERMINE': ['✅', 'success', 'Terminé'],
    'EN_COURS': ['🔄', 'primary', 'En cours'],
    'EN_ATTENTE': ['⏳', 'muted', 'En attente'],
    'EN_RETARD': ['⚠️', 'warning', 'En retard'],
    'VALIDE': ['✅', 'success', 'Validé'],
    'REJETE': ['❌', 'danger', 'Rejeté'],
  };
  const [icon, cls, label] = map[statut] || ['❓', 'muted', statut];
  return `<span class="badge badge-${cls}">${icon} ${label}</span>`;
}

function graviteBadge(gravite) {
  const map = {
    'HAUTE': 'danger', 'MOYENNE': 'warning', 'FAIBLE': 'info'
  };
  return `<span class="badge badge-${map[gravite] || 'muted'}">${gravite}</span>`;
}

// Toast notifications
const Toast = {
  show(msg, type = 'info', duration = 4000) {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    const icons = { success: '✅', error: '❌', warning: '⚠️', info: 'ℹ️' };
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `<span style="font-size:1.2rem">${icons[type]}</span><span style="flex:1;font-size:0.9rem">${msg}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.classList.add('hiding');
      setTimeout(() => toast.remove(), 300);
    }, duration);
  }
};

// Modal helper
function openModal(html) {
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.innerHTML = html;
  document.body.appendChild(overlay);
  overlay.addEventListener('click', e => { if (e.target === overlay) overlay.remove(); });
  return overlay;
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  seedData();
});
