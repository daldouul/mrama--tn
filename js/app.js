// ============================================
// MRAMA.TN — Shared Dashboard Component Builder
// ============================================

function buildSidebar(role, activePage, unreadCount = 0) {
  const session = Auth.getSession();
  const user = Auth.getUser();
  if (!session || !user) return '';

  const initials = getInitials(user.prenom, user.nom);

  const navs = {
    CLIENT: [
      { href: 'dashboard.html', icon: '🏠', label: 'Tableau de bord', id: 'dashboard' },
      { href: 'chantiers.html', icon: '🏗️', label: 'Mes Chantiers', id: 'chantiers' },
      { href: 'budget.html', icon: '💰', label: 'Budget & Dépenses', id: 'budget' },
      { href: 'media.html', icon: '📸', label: 'Photos & Vidéos', id: 'media' },
      { href: 'rapports.html', icon: '📋', label: 'Rapports', id: 'rapports' },
      { href: 'messages.html', icon: '💬', label: 'Messages', id: 'messages', badge: unreadCount },
      { href: 'alertes.html', icon: '🔔', label: 'Alertes', id: 'alertes' },
      { href: '../rejoindre.html', icon: '🔑', label: 'Rejoindre un projet', id: 'rejoindre' },
    ],
    CHEF: [
      { href: 'dashboard.html', icon: '🏠', label: 'Tableau de bord', id: 'dashboard' },
      { href: 'chantiers.html', icon: '🏗️', label: 'Chantiers', id: 'chantiers' },
      { href: 'nouveau-chantier.html', icon: '➕', label: 'Nouveau chantier', id: 'nouveau-chantier' },
      { href: 'etapes.html', icon: '📊', label: 'Étapes & Avancement', id: 'etapes' },
      { href: 'depenses.html', icon: '💰', label: 'Gestion Dépenses', id: 'depenses' },
      { href: 'rapports.html', icon: '📋', label: 'Rapports', id: 'rapports' },
      { href: 'media.html', icon: '📸', label: 'Médias', id: 'media' },
      { href: 'messages.html', icon: '💬', label: 'Messages', id: 'messages', badge: unreadCount },
      { href: '../rejoindre.html', icon: '🔑', label: 'Rejoindre un projet', id: 'rejoindre' },
    ],
    OUVRIER: [
      { href: 'dashboard.html', icon: '🏠', label: 'Mon espace', id: 'dashboard' },
      { href: 'chantiers.html', icon: '🏗️', label: 'Mes Chantiers', id: 'chantiers' },
      { href: 'soumettre.html', icon: '📸', label: 'Soumettre média', id: 'soumettre' },
      { href: 'historique.html', icon: '📂', label: 'Mes soumissions', id: 'historique' },
      { href: '../rejoindre.html', icon: '🔑', label: 'Rejoindre un projet', id: 'rejoindre' },
    ]
  };

  const roleLabels = { CLIENT: 'Client', CHEF: 'Chef de Chantier', OUVRIER: 'Ouvrier' };
  const links = navs[role] || [];

  return `
    <aside class="sidebar" id="sidebar">
      <div class="sidebar-header">
        <a href="../index.html" class="sidebar-logo">
          <div class="sidebar-logo-icon">🏗️</div>
          <span class="sidebar-logo-text">MRAMA.TN</span>
        </a>
      </div>
      <div class="sidebar-user">
        <div class="avatar" style="width:42px;height:42px;font-size:0.95rem">${initials}</div>
        <div class="sidebar-user-info">
          <div class="sidebar-user-name">${user.prenom} ${user.nom}</div>
          <div class="sidebar-user-role">${roleLabels[role]}</div>
        </div>
      </div>
      <nav class="sidebar-nav">
        <div class="nav-section-title">Navigation</div>
        ${links.map(l => `
          <a href="${l.href}" class="nav-link ${activePage === l.id ? 'active' : ''}" id="nav-${l.id}">
            <span class="nav-icon">${l.icon}</span>
            <span>${l.label}</span>
            ${l.badge ? `<span class="nav-badge">${l.badge}</span>` : ''}
          </a>
        `).join('')}
      </nav>
      <div class="sidebar-footer">
        <button onclick="Auth.logout()" class="btn btn-ghost btn-sm btn-block">
          🚪 Se déconnecter
        </button>
      </div>
    </aside>
  `;
}

function buildTopbar(title, subtitle = '') {
  const session = Auth.getSession();
  const unread = session ? Messages.getUnread(session.userId) : 0;
  return `
    <header class="topbar">
      <div class="topbar-left">
        <button class="sidebar-toggle" id="sidebar-toggle" onclick="toggleSidebar()">☰</button>
        <div>
          <div class="topbar-title">${title}</div>
          ${subtitle ? `<div style="font-size:0.75rem;color:var(--text-muted)">${subtitle}</div>` : ''}
        </div>
      </div>
      <div class="topbar-right">
        <div class="topbar-action" title="Alertes" onclick="window.location.href='alertes.html'">
          🔔
          <div class="notification-dot" style="display:${unread > 0 ? 'block' : 'none'}"></div>
        </div>
        <div class="topbar-action" title="Messages" onclick="window.location.href='messages.html'">
          💬
          ${unread > 0 ? `<div class="notification-dot"></div>` : ''}
        </div>
      </div>
    </header>
  `;
}

function initDashboard() {
  // Sidebar toggle for mobile
  window.toggleSidebar = function() {
    document.getElementById('sidebar').classList.toggle('open');
  };

  // Close sidebar when clicking outside on mobile
  document.addEventListener('click', function(e) {
    const sidebar = document.getElementById('sidebar');
    const toggle = document.getElementById('sidebar-toggle');
    if (sidebar && sidebar.classList.contains('open') && !sidebar.contains(e.target) && toggle && !toggle.contains(e.target)) {
      sidebar.classList.remove('open');
    }
  });

  // Add background orbs
  if (!document.querySelector('.bg-orb')) {
    ['bg-orb-1','bg-orb-2'].forEach(cls => {
      const el = document.createElement('div');
      el.className = `bg-orb ${cls}`;
      document.body.insertBefore(el, document.body.firstChild);
    });
  }
}

// SVG Donut chart for budget
function buildDonutChart(spent, total, size = 120) {
  const pct = Math.min(spent / total, 1);
  const radius = (size / 2) - 12;
  const circumference = 2 * Math.PI * radius;
  const dash = pct * circumference;
  const color = pct > 0.9 ? 'var(--danger)' : pct > 0.7 ? 'var(--warning)' : 'var(--accent)';
  return `
    <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" style="transform:rotate(-90deg)">
      <circle cx="${size/2}" cy="${size/2}" r="${radius}" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="10"/>
      <circle cx="${size/2}" cy="${size/2}" r="${radius}" fill="none" stroke="${color}" stroke-width="10"
        stroke-dasharray="${dash} ${circumference - dash}" stroke-linecap="round"
        style="transition:stroke-dasharray 1s ease"/>
    </svg>
  `;
}

// SVG bar chart for monthly expenses
function buildBarChart(data, labels, maxVal) {
  const w = 400, h = 140, barW = 32, gap = (w - barW * data.length) / (data.length + 1);
  const bars = data.map((val, i) => {
    const barH = maxVal > 0 ? (val / maxVal) * (h - 30) : 0;
    const x = gap + i * (barW + gap);
    const y = h - 20 - barH;
    return `
      <rect x="${x}" y="${y}" width="${barW}" height="${barH}" rx="4" fill="url(#barGrad)" opacity="0.9"/>
      <text x="${x + barW/2}" y="${h - 4}" text-anchor="middle" fill="var(--text-muted)" font-size="9" font-family="Inter,sans-serif">${labels[i]}</text>
    `;
  }).join('');
  return `
    <svg width="100%" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--primary)"/>
          <stop offset="100%" stop-color="var(--accent)" stop-opacity="0.6"/>
        </linearGradient>
      </defs>
      ${bars}
    </svg>
  `;
}
