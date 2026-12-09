/* =========================================================
   HOLOHUB APPLICATION STATE & STARTER DATA
   ========================================================= */
const STORAGE_KEY = 'holohub_v1_data';

// Helper to generate crisp SVG card artwork for starter items
function makeCardArt(emoji, title, subtitle, bg1, bg2) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="400" height="520" viewBox="0 0 400 520">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bg1}"/>
          <stop offset="100%" stop-color="${bg2}"/>
        </linearGradient>
      </defs>
      <rect width="400" height="520" rx="24" fill="url(#g)"/>
      <circle cx="200" cy="210" r="125" fill="rgba(255,255,255,0.14)"/>
      <text x="200" y="245" font-size="115" text-anchor="middle">${emoji}</text>
      <text x="200" y="395" font-family="sans-serif" font-weight="800" font-size="24" fill="#ffffff" text-anchor="middle">${title}</text>
      <text x="200" y="430" font-family="sans-serif" font-weight="600" font-size="16" fill="rgba(255,255,255,0.82)" text-anchor="middle">${subtitle}</text>
    </svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

const DEFAULT_STATE = {
  theme: 'dark',
  user: {
    username: 'Guest Collector',
    email: '',
    avatar: '⚡',
    favUniverse: 'Pokémon',
    bio: 'Collecting holos, rookies, and rare alt-arts!'
  },
  cards: [
    {
      id: 'c1',
      title: 'Charizard ex — Special Illustration',
      category: 'Pokémon',
      rarity: 'Scarlet & Violet 151 • PSA 10',
      value: 240,
      status: 'For Trade',
      owner: 'KantoVault',
      notes: 'Pack-fresh pull graded Gem Mint 10! Open to One Piece Manga Rares or vintage Pokémon.',
      image: makeCardArt('🔥', 'CHARIZARD EX', 'Special Illustration Rare', '#ff2e93', '#f59e0b')
    },
    {
      id: 'c2',
      title: 'Monkey D. Luffy — Gear 5 Alt Art',
      category: 'One Piece',
      rarity: 'OP-05 Awakening • Secret Rare',
      value: 310,
      status: 'For Trade',
      owner: 'GrandLinePulls',
      notes: 'Looking for Shanks or Zoro leader cards, or high-end soccer autos.',
      image: makeCardArt('🏴‍☠️', 'MONKEY D. LUFFY', 'Gear 5 Leader Alt-Art', '#8b5cf6', '#06b6d4')
    },
    {
      id: 'c3',
      title: 'Shohei Ohtani — Chrome Refractor',
      category: 'Baseball',
      rarity: 'Topps Chrome • /99 Auto',
      value: 450,
      status: 'Showcase Only',
      owner: 'DiamondSlabs',
      notes: 'Centerpiece of my 50/50 club PC! Just showing off the rainbow shine.',
      image: makeCardArt('⚾', 'SHOHEI OHTANI', 'Chrome Refractor /99', '#0284c7', '#10b981')
    },
    {
      id: 'c4',
      title: 'Blue-Eyes White Dragon (1st Ed)',
      category: 'Yu-Gi-Oh!',
      rarity: 'LOB-001 • Ultra Rare Holo',
      value: 520,
      status: 'For Trade',
      owner: 'KaibaCorp_CEO',
      notes: 'Clean holo foil with minimal edge wear. Will trade for Dark Magician or Pokémon grails.',
      image: makeCardArt('👁️', 'BLUE-EYES DRAGON', 'LOB 1st Edition Ultra', '#2563eb', '#7c3aed')
    },
    {
      id: 'c5',
      title: 'Dragonoid — BakuCore Foil',
      category: 'Bakugan',
      rarity: 'Battle Brawlers • Diamond Foil',
      value: 75,
      status: 'For Trade',
      owner: 'VestroiaKing',
      notes: 'Classic Pyrus Dragonoid character & gate card combo!',
      image: makeCardArt('🐉', 'PYRUS DRAGONOID', 'Diamond Foil Character', '#dc2626', '#f97316')
    },
    {
      id: 'c6',
      title: 'Patrick Mahomes — Kaboom! Insert',
      category: 'Football',
      rarity: 'Panini Absolute • SSP Case Hit',
      value: 680,
      status: 'For Trade',
      owner: 'GridironGems',
      notes: 'Super short print case hit. Looking for QB downtowns or vintage baseball.',
      image: makeCardArt('🏈', 'PATRICK MAHOMES', 'Kaboom! SSP Case Hit', '#e11d48', '#8b5cf6')
    },
    {
      id: 'c7',
      title: 'Lionel Messi — World Cup Prizm',
      category: 'Soccer',
      rarity: 'Panini Prizm • Silver Wave',
      value: 290,
      status: 'Showcase Only',
      owner: 'PitchSideCards',
      notes: 'Iconic Argentina #10 Prizm wave.',
      image: makeCardArt('⚽', 'LIONEL MESSI', 'Silver Wave Prizm', '#06b6d4', '#3b82f6')
    }
  ],
  proposals: [],
  posts: [
    {
      id: 'p1',
      category: 'Pokémon',
      author: 'KantoVault',
      title: 'What is your favorite modern full-art card of all time?',
      body: 'For me it has to be the 151 Charizard or Giratina V Alt Art. The texture on modern cards is unreal!',
      likes: 14,
      replies: [
        { author: 'GrandLinePulls', text: 'One Piece OP-05 Luffy & 151 Zapdos SIR are neck and neck for me!' }
      ]
    },
    {
      id: 'p2',
      category: 'Baseball',
      author: 'DiamondSlabs',
      title: 'Penny sleeves + top loaders vs. One-Touch magnetic cases?',
      body: 'How does everyone store their mid-tier $50–$150 cards before grading?',
      likes: 9,
      replies: []
    }
  ]
};

let state = loadState();
let activeCategory = 'All';
let uploadedImageDataUrl = '';

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : structuredClone(DEFAULT_STATE);
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
}

/* =========================================================
   THEME (LIGHT & DARK MODE)
   ========================================================= */
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  document.getElementById('themeIcon').textContent = theme === 'dark' ? '☀️' : '🌙';
  state.theme = theme;
  saveState();
}

document.getElementById('themeToggleBtn').addEventListener('click', () => {
  applyTheme(state.theme === 'dark' ? 'light' : 'dark');
});

/* =========================================================
   NAVIGATION TABS
   ========================================================= */
document.querySelectorAll('.nav-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.view-section').forEach(v => v.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(`view-${tab.dataset.view}`).classList.add('active');
  });
});

/* =========================================================
   CATEGORY PILLS & SEARCH FILTERS
   ========================================================= */
document.querySelectorAll('.cat-pill').forEach(pill => {
  pill.addEventListener('click', () => {
    document.querySelectorAll('.cat-pill').forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    activeCategory = pill.dataset.cat;
    renderAll();
  });
});

document.getElementById('searchInput').addEventListener('input', renderAll);
document.getElementById('statusFilter').addEventListener('change', renderAll);

function getFilteredCards(onlyTrade = false) {
  const q = document.getElementById('searchInput').value.trim().toLowerCase();
  const statusVal = document.getElementById('statusFilter').value;

  return state.cards.filter(card => {
    if (onlyTrade && card.status !== 'For Trade') return false;
    if (activeCategory !== 'All' && card.category !== activeCategory) return false;
    if (!onlyTrade && statusVal !== 'all' && card.status !== statusVal) return false;
    if (q) {
      const hay = `${card.title} ${card.category} ${card.rarity} ${card.owner}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

/* =========================================================
   RENDER CARDS WITH 3D HOLOGRAPHIC HOVER EFFECT
   ========================================================= */
function createCardElement(card, isBinder = false) {
  const el = document.createElement('article');
  el.className = 'tcg-card';

  const statusClass =
    card.status === 'For Trade' ? 'status-trade' :
    card.status === 'Showcase Only' ? 'status-showcase' : 'status-iso';

  el.innerHTML = `
    <div class="holo-sheen"></div>
    <div class="card-art-wrap">
      <span class="card-universe-badge">${card.category}</span>
      <span class="card-status-badge ${statusClass}">${card.status}</span>
      <img src="${card.image}" alt="${card.title}" loading="lazy" />
    </div>
    <div class="card-body">
      <h3 class="card-title">${card.title}</h3>
      <div class="card-rarity">${card.rarity}</div>
      <div class="card-owner-row">
        <span>👤 ${card.owner}</span>
        <span class="card-value-tag">$${card.value}</span>
      </div>
      ${isBinder ? `<button class="btn btn-secondary btn-sm delete-card-btn" style="margin-top:0.5rem;">🗑️ Remove</button>` : ''}
    </div>
  `;

  // 3D Tilt & Holographic Glare Movement
  el.addEventListener('mousemove', e => {
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateY = ((x / rect.width) - 0.5) * 16;
    const rotateX = ((y / rect.height) - 0.5) * -16;
    el.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    el.style.setProperty('--mx', `${(x / rect.width) * 100}%`);
    el.style.setProperty('--my', `${(y / rect.height) * 100}%`);
  });

  el.addEventListener('mouseleave', () => {
    el.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) scale(1)';
  });

  el.addEventListener('click', e => {
    if (e.target.closest('.delete-card-btn')) {
      state.cards = state.cards.filter(c => c.id !== card.id);
      saveState();
      renderAll();
      showToast('Card removed from your binder.');
      return;
    }
    openInspectModal(card);
  });

  return el;
}

/* =========================================================
   INSPECT CARD & PROPOSE TRADE MODAL
   ========================================================= */
function openInspectModal(card) {
  const modal = document.getElementById('inspectModal');
  document.getElementById('inspectModalTitle').textContent = `${card.title} (${card.category})`;

  const myCards = state.cards.filter(c => c.owner === state.user.username && c.id !== card.id);
  const tradeOptions = myCards.length
    ? myCards.map(c => `<option value="${c.title}">${c.title} ($${c.value})</option>`).join('')
    : `<option value="My Mystery Holo Pack">Upload a card to your binder first, or offer a Mystery Holo!</option>`;

  document.getElementById('inspectContent').innerHTML = `
    <img src="${card.image}" alt="${card.title}" />
    <div style="display:grid; gap:0.75rem; align-content:start;">
      <div><strong>Universe:</strong> ${card.category}</div>
      <div><strong>Set / Grade:</strong> ${card.rarity}</div>
      <div><strong>Collector:</strong> 👤 ${card.owner}</div>
      <div><strong>Estimated Value:</strong> <span class="card-value-tag">$${card.value}</span></div>
      <div><strong>Status:</strong> ${card.status}</div>
      <p style="color:var(--text-muted); background:var(--bg-surface-2); padding:0.75rem; border-radius:10px;">
        "${card.notes || 'No extra notes provided.'}"
      </p>

      ${card.status === 'For Trade' ? `
        <div style="border-top:1px solid var(--border-color); padding-top:0.85rem; margin-top:0.35rem;">
          <h4 style="margin-bottom:0.5rem;">🔄 Propose a Trade to ${card.owner}</h4>
          <select id="tradeOfferSelect" class="select-input" style="margin-bottom:0.5rem;">
            ${tradeOptions}
          </select>
          <input type="text" id="tradeOfferNote" class="text-input" placeholder="Add a friendly message..." style="margin-bottom:0.65rem;" />
          <button class="btn btn-primary" id="sendTradeProposalBtn">🤝 Send Trade Offer</button>
        </div>
      ` : `<p style="color:var(--splash-purple); font-weight:700;">💎 This card is marked Showcase Only.</p>`}
    </div>
  `;

  const sendBtn = document.getElementById('sendTradeProposalBtn');
  if (sendBtn) {
    sendBtn.addEventListener('click', () => {
      const offeredCard = document.getElementById('tradeOfferSelect').value;
      const note = document.getElementById('tradeOfferNote').value.trim();
      state.proposals.unshift({
        id: 'tr_' + Date.now(),
        targetCard: card.title,
        targetOwner: card.owner,
        offeredCard,
        sender: state.user.username,
        note: note || 'Interested in swapping!',
        status: 'Pending'
      });
      saveState();
      renderAll();
      closeModal('inspectModal');
      showToast(`🎉 Trade proposal sent to ${card.owner}!`);
    });
  }

  modal.classList.add('open');
}

/* =========================================================
   ACCOUNT CREATION & PROFILE MODAL
   ========================================================= */
function openAccountModal() {
  document.getElementById('accUsername').value = state.user.username === 'Guest Collector' ? '' : state.user.username;
  document.getElementById('accEmail').value = state.user.email || '';
  document.getElementById('accAvatar').value = state.user.avatar || '⚡';
  document.getElementById('accFavUniverse').value = state.user.favUniverse || 'Pokémon';
  document.getElementById('accBio').value = state.user.bio || '';
  document.getElementById('accountModal').classList.add('open');
}

document.getElementById('openAccountBtn').addEventListener('click', openAccountModal);
document.getElementById('heroCreateAccountBtn').addEventListener('click', openAccountModal);

document.getElementById('accountForm').addEventListener('submit', e => {
  e.preventDefault();
  state.user = {
    username: document.getElementById('accUsername').value.trim(),
    email: document.getElementById('accEmail').value.trim(),
    avatar: document.getElementById('accAvatar').value,
    favUniverse: document.getElementById('accFavUniverse').value,
    bio: document.getElementById('accBio').value.trim()
  };
  saveState();
  renderAll();
  closeModal('accountModal');
  showToast(`✨ Welcome to HoloHub, ${state.user.username}!`);
});

/* =========================================================
   UPLOAD CARD MODAL & IMAGE FILE HANDLING
   ========================================================= */
function openUploadModal() {
  uploadedImageDataUrl = '';
  document.getElementById('uploadForm').reset();
  document.getElementById('uploadPreviewImg').hidden = true;
  document.getElementById('uploadPreviewWrap').hidden = false;
  document.getElementById('uploadModal').classList.add('open');
}

document.getElementById('openUploadBtn').addEventListener('click', openUploadModal);
document.getElementById('heroUploadBtn').addEventListener('click', openUploadModal);
document.getElementById('binderAddCardBtn').addEventListener('click', openUploadModal);

const dropzone = document.getElementById('dropzone');
const fileInput = document.getElementById('cardFileInput');

dropzone.addEventListener('click', () => fileInput.click());

fileInput.addEventListener('change', e => {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = ev => {
    // Compress image via canvas so localStorage stays lightweight
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const maxW = 500;
      const scale = Math.min(1, maxW / img.width);
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      uploadedImageDataUrl = canvas.toDataURL('image/jpeg', 0.85);

      const preview = document.getElementById('uploadPreviewImg');
      preview.src = uploadedImageDataUrl;
      preview.hidden = false;
      document.getElementById('uploadPreviewWrap').hidden = true;
    };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
});

document.getElementById('uploadForm').addEventListener('submit', e => {
  e.preventDefault();
  const title = document.getElementById('cardTitle').value.trim();
  const category = document.getElementById('cardCategory').value;
  const rarity = document.getElementById('cardRarity').value.trim();
  const value = Number(document.getElementById('cardValue').value) || 0;
  const status = document.getElementById('cardStatus').value;
  const urlInput = document.getElementById('cardImageUrl').value.trim();
  const notes = document.getElementById('cardNotes').value.trim();

  const finalImage =
    uploadedImageDataUrl ||
    urlInput ||
    makeCardArt('🃏', title.toUpperCase(), `${category} • ${rarity}`, '#ff2e93', '#8b5cf6');

  state.cards.unshift({
    id: 'card_' + Date.now(),
    title,
    category,
    rarity,
    value,
    status,
    owner: state.user.username,
    notes,
    image: finalImage
  });

  saveState();
  renderAll();
  closeModal('uploadModal');
  showToast(`🚀 "${title}" added to the HoloHub showcase!`);
});

/* =========================================================
   CARD TALK COMMUNITY POSTS & REPLIES
   ========================================================= */
document.getElementById('submitPostBtn').addEventListener('click', () => {
  const category = document.getElementById('postCategory').value;
  const title = document.getElementById('postTitle').value.trim();
  const body = document.getElementById('postBody').value.trim();
  if (!title || !body) {
    showToast('Please enter both a topic headline and message.');
    return;
  }

  state.posts.unshift({
    id: 'post_' + Date.now(),
    category,
    author: state.user.username,
    title,
    body,
    likes: 1,
    replies: []
  });

  document.getElementById('postTitle').value = '';
  document.getElementById('postBody').value = '';
  saveState();
  renderForum();
  showToast('💬 Discussion posted to Card Talk!');
});

function renderForum() {
  const feed = document.getElementById('forumFeed');
  feed.innerHTML = '';

  const filteredPosts = state.posts.filter(p => activeCategory === 'All' || p.category === activeCategory);

  filteredPosts.forEach(post => {
    const card = document.createElement('article');
    card.className = 'forum-post';
    card.innerHTML = `
      <div class="post-meta">
        <span class="post-cat-tag">${post.category}</span>
        <span>Posted by <strong>${post.author}</strong></span>
      </div>
      <h3 style="margin-bottom:0.35rem;">${post.title}</h3>
      <p style="color:var(--text-muted);">${post.body}</p>
      <div class="post-actions">
        <button class="btn btn-secondary btn-sm like-btn">❤️ Hype (${post.likes})</button>
        <button class="btn btn-secondary btn-sm reply-toggle-btn">💬 Reply (${post.replies.length})</button>
      </div>
      <div class="reply-list">
        ${post.replies.map(r => `<div class="reply-item"><strong>${r.author}:</strong> ${r.text}</div>`).join('')}
        <div style="display:flex; gap:0.5rem; margin-top:0.4rem;">
          <input type="text" class="text-input reply-input" placeholder="Write a reply..." />
          <button class="btn btn-primary btn-sm send-reply-btn">Send</button>
        </div>
      </div>
    `;

    card.querySelector('.like-btn').addEventListener('click', () => {
      post.likes += 1;
      saveState();
      renderForum();
    });

    card.querySelector('.send-reply-btn').addEventListener('click', () => {
      const input = card.querySelector('.reply-input');
      const text = input.value.trim();
      if (!text) return;
      post.replies.push({ author: state.user.username, text });
      saveState();
      renderForum();
    });

    feed.appendChild(card);
  });
}

/* =========================================================
   CLOSE MODALS
   ========================================================= */
function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

document.querySelectorAll('.close-modal').forEach(btn => {
  btn.addEventListener('click', () => closeModal(btn.dataset.close));
});

document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
  backdrop.addEventListener('click', e => {
    if (e.target === backdrop) backdrop.classList.remove('open');
  });
});

/* =========================================================
   MASTER RENDER FUNCTION
   ========================================================= */
function renderAll() {
  // Update User Header Chip & Binder Title
  document.getElementById('navAvatar').textContent = state.user.avatar;
  document.getElementById('navUsername').textContent = state.user.username;
  document.getElementById('binderOwnerTitle').textContent = `${state.user.username}'s`;

  // Stats
  const allFiltered = getFilteredCards(false);
  const tradeFiltered = getFilteredCards(true);
  document.getElementById('totalCardsStat').textContent = state.cards.length;
  const totalTradeable = state.cards.filter(c => c.status === 'For Trade').length;
  document.getElementById('tradeableCardsStat').textContent = totalTradeable;
  document.getElementById('tradeCountBadge').textContent = totalTradeable;

  // Render Showcase Grid
  const showcaseGrid = document.getElementById('showcaseGrid');
  showcaseGrid.innerHTML = '';
  allFiltered.forEach(c => showcaseGrid.appendChild(createCardElement(c, false)));

  // Render Trade Grid
  const tradeGrid = document.getElementById('tradeGrid');
  tradeGrid.innerHTML = '';
  tradeFiltered.forEach(c => tradeGrid.appendChild(createCardElement(c, false)));

  // Render Proposals
  document.getElementById('proposalCount').textContent = state.proposals.length;
  const proposalsList = document.getElementById('proposalsList');
  proposalsList.innerHTML = state.proposals.length
    ? state.proposals.map(p => `
        <div class="proposal-item">
          <div>
            <strong>${p.sender}</strong> offered <strong>${p.offeredCard}</strong> for <strong>${p.targetCard}</strong> (${p.targetOwner})
            <div style="font-size:0.82rem; color:var(--text-muted);">"${p.note}"</div>
          </div>
          <span class="post-cat-tag">${p.status}</span>
        </div>
      `).join('')
    : `<p style="color:var(--text-muted); font-size:0.9rem;">No active trade proposals yet. Click any card marked "For Trade" to send an offer!</p>`;

  // Render My Binder
  const binderGrid = document.getElementById('binderGrid');
  binderGrid.innerHTML = '';
  const myCards = state.cards.filter(c => c.owner === state.user.username);
  if (myCards.length === 0) {
    binderGrid.innerHTML = `<p style="color:var(--text-muted);">Your binder is currently empty. Click <strong>"Upload Card"</strong> to add your first card!</p>`;
  } else {
    myCards.forEach(c => binderGrid.appendChild(createCardElement(c, true)));
  }

  renderForum();
}

// Initialize App
applyTheme(state.theme);
renderAll();