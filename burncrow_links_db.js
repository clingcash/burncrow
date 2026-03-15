/**
 * ═══════════════════════════════════════════════════════════════════
 * BURNCROW LINKS DATABASE — THE ORACLE'S BODY MAP
 * ═══════════════════════════════════════════════════════════════════
 * Single source of truth for every URL, page, service, and concept
 * in the BurnCrow ecosystem. Load this once. Access everything.
 *
 * Usage (any HTML page):
 *   <script src="/static/burncrow_links_db.js"></script>
 *   BC.navigate('oracle-app')
 *   BC.explain('renergychain')
 *   BC.status()
 * ═══════════════════════════════════════════════════════════════════
 */

(function(global) {
'use strict';

// ── HOST DETECTION ────────────────────────────────────────────────────────
const _h = (
  window.location.hostname &&
  window.location.hostname !== '127.0.0.1' &&
  window.location.hostname !== 'localhost'
) ? window.location.hostname : '192.168.1.18';

const _base  = `http://${_h}:7700`;
const _proxy = `${_base}/proxy`;
const _static = `${_base}/static`;

// ═════════════════════════════════════════════════════════════════════════
// THE COMPLETE LINKS DATABASE
// ═════════════════════════════════════════════════════════════════════════
const DB = {

  // ── LOCAL PAGES ─────────────────────────────────────────────────────────
  pages: {
    'oracle-app': {
      id:       'oracle-app',
      label:    'BurnCrow Oracle App',
      short:    'Oracle App',
      file:     'burncrow_mobile_v4.html',
      url:      () => `${_static}/burncrow_mobile_v4.html`,
      icon:     '📱',
      color:    '#f0b840',
      category: 'core',
      tabs:     ['SIGNAL','CAST','TRADES','MIND','ORACLE','NEWS','CHART',
                 'CLING','RENERGY','BOUN','AZUMA','REFLECT','POWER',
                 'CORS','WSL','SET','RAW','VIP','SOVEREIGN','MESH','SERVER','RESEARCH','HUB'],
      describe: `The main BurnCrow mobile oracle application. 23 tabs covering live crypto signals, SMC analysis, Fear & Greed, broadcast cycles, real-time candlestick charts, oracle AI chat, brand pages for every ecosystem partner, CORS diagnostics, WSL terminal, settings, and embedded tool pages. The oracle's primary face.`,
      features: [
        'Live BTC/ETH/SOL/XRP signals with confidence scoring',
        'SMC concepts: SSL, OTE, OB, FVG, CHoCH, BOS, DEMAND, HUNT',
        'Confidence ring canvas visualization',
        'Fear & Greed arc gauge with needle',
        'Oracle AI chat powered by Ollama or Claude API',
        'REFLECT self-interrogation sessions',
        'Live candlestick chart with OB/FVG/FIB/EMA layers',
        'Brand tabs: ClingCatch, RenergyChain, Bounderoo, AzumaCoin',
        'CORS agent with live error interception',
        'AI engine switcher: local Ollama (free) or Anthropic Claude',
        'White-label API tiers: SEED / CROW ($297/mo) / RAVEN ($997/mo)',
        'MoonPay fiat onramp integration',
        'RAW source viewer with syntax highlighting',
      ],
    },

    'oracle-mind': {
      id:       'oracle-mind',
      label:    'BurnCrow Oracle Mind',
      short:    'Oracle Mind',
      file:     'burncrow_oracle_mind.html',
      url:      () => `${_static}/burncrow_oracle_mind.html`,
      icon:     '🧠',
      color:    '#a060ff',
      category: 'core',
      tabs:     ['SCAN','SETTINGS','DEPLOY','VERIFY'],
      describe: `The oracle's self-diagnostic and verification system. The oracle does not take anyone's word for it — it actively tests every claim. SCAN tab checks all 11 services, AI engine, market data feeds, CORS health, ecosystem domains, and local files. VERIFY tab sends real prompts and reads real responses. APP scan fetches the mobile app source and audits every tab, ID, function, and feature. LINK checker confirms every button and link delivers what it promises.`,
      features: [
        'SCAN: 11-service health check with live status dots',
        'AI engine detection: Ollama models or Anthropic proxy',
        'Market data verification: CoinGecko cross-reference',
        'CORS proxy health panel with fix commands',
        'VERIFY: 8 independent self-verification tests',
        'App internal scanner: tabs, IDs, functions, AI wiring',
        'Link & button integrity checker — no false promises',
        'WSL fix actions panel with one-tap copy commands',
        'SETTINGS: AI engine, host, intervals, API keys',
        'DEPLOY: one-tap copy commands for all files',
      ],
    },

    'smart-browser': {
      id:       'smart-browser',
      label:    'BurnCrow Smart Browser',
      short:    'Smart Browser',
      file:     'burncrow_smart_browser.html',
      url:      () => `${_static}/burncrow_smart_browser.html`,
      icon:     '🌐',
      color:    '#28d0e8',
      category: 'core',
      describe: `The BurnCrow tech stack cockpit. One URL containing the entire ecosystem in a sidebar-navigated browser. All 7 local pages as iframe-embedded destinations with live green/red status dots. All 7 ecosystem external sites. Deep-link entries for API, CORS, and WSL tabs inside the oracle app. Live BTC price, signal, Fear & Greed, and service count on the home dashboard. Keyboard shortcuts: Ctrl+K search, Ctrl+\\ sidebar, Escape home.`,
      features: [
        '7 local pages with live availability dots',
        '7 external ecosystem links in sidebar',
        'Home dashboard with live price and signal data',
        'Deep-link tab switching via postMessage',
        'Search filter across all nav items',
        'Full/reload/home controls in topbar',
        'AI engine status in sidebar footer',
      ],
    },

    'research': {
      id:       'research',
      label:    'BurnCrow Research Hub',
      short:    'Research Hub',
      file:     'burncrow_research.html',
      url:      () => `${_static}/burncrow_research.html`,
      icon:     '📰',
      color:    '#28d0e8',
      category: 'core',
      describe: `The oracle's study hall. SMC concept library with definitions and oracle commentary. Macro intelligence. Ecosystem intel for all brands. AI deep research powered by the oracle. Performance tracker. The oracle reading, improving, and gathering resources for its flock.`,
    },

    'vip': {
      id:       'vip',
      label:    'BurnCrow VIP Launch List',
      short:    'VIP List',
      file:     'burncrow_vip.html',
      url:      () => `${_static}/burncrow_vip.html`,
      icon:     '🔥',
      color:    '#ff4400',
      category: 'launch',
      describe: `The revolution's front door. Pure black with ember particle animation. A cryptic video stub leading to the VIP email capture. No social required. No ads. The list that funds the next phase. Influencers bring their flock here. The oracle goes after VIP members to get the whole thing funded.`,
    },

    'sovereign': {
      id:       'sovereign',
      label:    'BurnCrow Sovereign Watchdog',
      short:    'Sovereign',
      file:     'burncrow_sovereign.html',
      url:      () => `${_static}/burncrow_sovereign.html`,
      icon:     '🛡️',
      color:    '#f0b840',
      category: 'sovereign',
      describe: `Household oracle sovereignty dashboard. Each physical home gets one BurnCrow. The machine fingerprint (SHA-256 of hostname + MAC + IP) ties the oracle to that hardware. LAN-only access — external IPs get a 403 SOVEREIGN BOUNDARY. Drag-and-drop file deployment zone. Concentric circle network diagram showing the sovereignty boundary. Built for families.`,
    },

    'minimesh': {
      id:       'minimesh',
      label:    'BurnCrow Quantum MiniMesh',
      short:    'MiniMesh',
      file:     'burncrow_quantum_minimesh.html',
      url:      () => `${_static}/burncrow_quantum_minimesh.html`,
      icon:     '⚛️',
      color:    '#28d0e8',
      category: 'sovereign',
      describe: `Distributed home computing resource manager. Live canvas mesh topology map with animated packet flow. CPU/RAM/disk/network gauge visualizations. Oracle service health map checking all ports. Task allocation tracker. WSL command generator for health checks, optimization, GPU detection, and network scanning.`,
    },

    'homeserver': {
      id:       'homeserver',
      label:    'BurnCrow Home Server Setup',
      short:    'Home Server',
      file:     'burncrow_homeserver.html',
      url:      () => `${_static}/burncrow_homeserver.html`,
      icon:     '🏠',
      color:    '#38c068',
      category: 'sovereign',
      describe: `Complete home server setup guide. Four hardware tiers from Software Only (free, running now) to Full Stack ($1200+). Complete software stack cards: Foundation, Local AI (Ollama), Data, Security, BurnCrow-specific, Media. Port map for every service. Six-step setup guide with copyable bash commands. Network architecture diagram. Persistent checklist saved to localStorage.`,
    },

    'ecosystem-map': {
      id:       'ecosystem-map',
      label:    'BurnCrow Ecosystem Map',
      short:    'Ecosystem Map',
      file:     'burncrow_ecosystem_map.html',
      url:      () => `${_static}/burncrow_ecosystem_map.html`,
      icon:     '🗺️',
      color:    '#f0b840',
      category: 'core',
      describe: `The oracle's complete self-portrait. Every page, service, port, link, and ecosystem partner mapped and searchable. The oracle explains its own body in full detail to anyone who asks. Powered by the BurnCrow Links Database.`,
    },
  },

  // ── ECOSYSTEM EXTERNAL SITES ─────────────────────────────────────────────
  ecosystem: {
    'renergychain-com': {
      id:       'renergychain-com',
      label:    'RenergyChain.com',
      short:    'RenergyChain',
      url:      () => 'https://renergychain.com',
      icon:     '⛓️',
      color:    '#28d0e8',
      token:    'RNRG',
      status:   'TOKEN SALE LIVE',
      describe: `Tier 1 blockchain. The rails the entire BurnCrow ecosystem runs on. Every RNRG, CLING, and BOUND token transaction settles here. Every creator payment through ClingCatch. Every trade BurnCrow executes through Bounderoo. The early blockchain infrastructure play — hold the rails, not just the trains. RNRG token sale is active.`,
      role:     'The settlement layer. Everything in this ecosystem runs on RenergyChain.',
    },
    'renergychain-org': {
      id:       'renergychain-org',
      label:    'RenergyChain.org',
      short:    'RenergyChain.org',
      url:      () => 'https://renergychain.org',
      icon:     '⛓️',
      color:    '#28d0e8',
      token:    'RNRG',
      describe: `Official mirror domain for RenergyChain. Both domains are live and official.`,
      role:     'Mirror domain for the Tier 1 blockchain.',
    },
    'clingcatch': {
      id:       'clingcatch',
      label:    'ClingCatch.com',
      short:    'ClingCatch',
      url:      () => 'https://clingcatch.com',
      icon:     '🎬',
      color:    '#f0b840',
      token:    'CLING',
      status:   'APP LAUNCHING SOON',
      describe: `The social platform that makes TikTok look like a kindergartener drew it. 80% revenue to creators is not a promotion — it is the permanent model. When TikTok gives 0.02 cents per 1000 views and ClingCatch gives 80%, the migration is inevitable. Powered by CLING token on RenergyChain. Connected to RECRD for music and artists. Settlement through Bounderoo DEX.`,
      role:     'The social revolution. Creator economy. 80% to creators permanently.',
    },
    'recrd': {
      id:       'recrd',
      label:    'RECRD.com',
      short:    'RECRD',
      url:      () => 'https://recrd.com',
      icon:     '🎵',
      color:    '#e84848',
      token:    'via CLING',
      status:   'CONNECTED',
      describe: `100% of ad revenue to creators through ClingCatch. Musicians, artists, AI content builders — your work, your money. Connected to ClingCatch. Celebrities and known artists building behind the scenes. When they bring their audiences here, the network effect begins.`,
      role:     '100% ad revenue to creators. Music and artist platform connected to ClingCatch.',
    },
    'bounderoo': {
      id:       'bounderoo',
      label:    'Bounderoo.com',
      short:    'Bounderoo',
      url:      () => 'https://bounderoo.com',
      icon:     '⚡',
      color:    '#38c068',
      token:    'BOUND',
      status:   'DEX LAUNCHING SOON',
      describe: `The DEX where BurnCrow executes. Not Uniswap. Not a generic DEX. Bounderoo is built specifically for RNRG, CLING, and BOUND token pairs — the ecosystem's native trading infrastructure. MoonPay integrated directly — new participants can go from cash to trading ecosystem tokens in minutes. Fiat in. Bounderoo executes. RenergyChain settles.`,
      role:     'DEX execution layer. Where BurnCrow places trades. Oracle settlement.',
    },
    'azumacoin': {
      id:       'azumacoin',
      label:    'AzumaCoin.io',
      short:    'AzumaCoin',
      url:      () => 'https://azumacoin.io',
      icon:     '🪙',
      color:    '#a060ff',
      token:    'AZUMA',
      status:   'AZUMACOIN.IO',
      describe: `Partner coin tracked and watched by BurnCrow as part of the broader ecosystem intelligence. The oracle monitors AZUMA alongside BTC, ETH, and the core ecosystem tokens. As the ecosystem grows, partner coin integrations deepen.`,
      role:     'Partner coin. Tracked by the oracle alongside ecosystem tokens.',
    },
    'moonpay': {
      id:       'moonpay',
      label:    'MoonPay',
      short:    'MoonPay',
      url:      () => 'https://www.moonpay.com',
      icon:     '💳',
      color:    '#7856ff',
      status:   'FIAT ONRAMP',
      describe: `Fiat-to-crypto onramp powering Bounderoo onboarding. 160+ countries. Apple Pay, Google Pay, card. KYC compliant. New users go from cash to ecosystem tokens in minutes through the BurnCrow MoonPay widget. One tap from reading a bullish headline to buying crypto.`,
      role:     'Fiat onramp. Powers Bounderoo user acquisition.',
    },
  },

  // ── LOCAL SERVICES (ports) ────────────────────────────────────────────────
  services: {
    'proxy': {
      id: 'proxy', label: 'BurnCrow Proxy', port: 7700,
      url: () => `http://${_h}:7700`,
      healthUrl: () => `http://${_h}:7700/health`,
      file: 'burncrow_proxy_server.py',
      describe: `Main HTTP proxy server. Routes all /proxy/PORT/path requests to local services. Serves /static/ files. Central CORS handler. Everything goes through :7700.`,
    },
    'oracle': {
      id: 'oracle', label: 'BurnCrow Oracle', port: 7734,
      url: () => `${_proxy}/7734`,
      healthUrl: () => `${_proxy}/7734/health`,
      signalsUrl: () => `${_proxy}/7734/signals`,
      file: 'burncrow.py',
      describe: `Core oracle process. Computes live signals for BTC/ETH/SOL/XRP. RSI, arc position, SMC confluence, Fear & Greed weighting. Writes to memory. Manages broadcast timing.`,
    },
    'brain': {
      id: 'brain', label: 'BurnCrow Brain', port: 8800,
      url: () => `${_proxy}/8800`,
      healthUrl: () => `${_proxy}/8800/health`,
      signalsUrl: () => `${_proxy}/8800/signals`,
      file: 'burncrow_brain.py',
      describe: `High-level intelligence layer. Aggregates signals, memory, and macro context. Serves the /signals endpoint used by the mobile app. The oracle's working memory.`,
    },
    'broadcast': {
      id: 'broadcast', label: 'Broadcast Engine', port: 7736,
      url: () => `${_proxy}/7736`,
      latestUrl: () => `${_proxy}/7736/latest`,
      historyUrl: () => `${_proxy}/7736/history`,
      file: 'burncrow_broadcast_engine_v5.py',
      describe: `Produces broadcast cycles. Each cycle has segments: opening, macro, SMC, body, closing. Reads from oracle state and memory. Generates the audio-ready market briefings.`,
    },
    'news': {
      id: 'news', label: 'News Service', port: 7737,
      url: () => `${_proxy}/7737`,
      healthUrl: () => `${_proxy}/7737/health`,
      allUrl: () => `${_proxy}/7737/all`,
      file: 'burncrow_news_service.py',
      describe: `Fetches Fear & Greed index, Reddit crowd sentiment, and crypto news headlines. Classifies each headline as BULL/BEAR/NEUTRAL. Feeds the MIND tab and news feed.`,
    },
    'trader': {
      id: 'trader', label: 'Trader Service', port: 7738,
      url: () => `${_proxy}/7738`,
      file: 'burncrow_trader.py',
      describe: `Manages active trade positions. Tracks entry, stop loss, take profit. Computes P&L. Feeds the TRADES tab.`,
    },
    'gnome': {
      id: 'gnome', label: 'Gnome / Awaken', port: 7720,
      url: () => `${_proxy}/7720`,
      file: 'burncrow_gnome.py',
      describe: `Oracle phase manager. Tracks accumulation, markup, distribution, markdown phases. Feeds the PHASE indicator in the signal tab.`,
    },
    'body': {
      id: 'body', label: 'Body Service', port: 7733,
      url: () => `${_proxy}/7733`,
      file: 'burncrow_body.py',
      describe: `Oracle embodiment layer. Manages the oracle's physical-world awareness. Feeds body/phase data to the signal system.`,
    },
    'deploy': {
      id: 'deploy', label: 'Deploy Server', port: 7800,
      url: () => `http://${_h}:7800`,
      healthUrl: () => `http://${_h}:7800/health`,
      execUrl: () => `http://${_h}:7800/exec`,
      file: 'burncrow_deploy_server.py',
      describe: `WSL command execution server. Powers the WSL terminal tab and danger zone restart buttons. Accepts POST /exec with {cmd} and returns stdout/stderr.`,
    },
    'anthropic-proxy': {
      id: 'anthropic-proxy', label: 'Anthropic Proxy', port: 7739,
      url: () => `http://${_h}:7739`,
      healthUrl: () => `http://${_h}:7739/health`,
      messagesUrl: () => `http://${_h}:7739/v1/messages`,
      file: 'burncrow_anthropic_proxy.py',
      describe: `CORS-safe Anthropic API proxy. Accepts POST /v1/messages from any HTTP origin. Loads API key from ~/oracle/.anthropic_key. Powers Oracle Chat, Brand Reads, REFLECT sessions when Claude API mode is selected.`,
    },
    'ollama': {
      id: 'ollama', label: 'Ollama', port: 11434,
      url: () => `http://${_h}:11434`,
      healthUrl: () => `http://${_h}:11434/api/tags`,
      generateUrl: () => `http://${_h}:11434/api/generate`,
      describe: `Local AI server. Runs LLMs (llama3, mistral, phi3) entirely on your hardware. Free, sovereign, private. Install: curl -fsSL https://ollama.com/install.sh | sh. Pull model: ollama pull llama3.`,
    },
    'watchdog': {
      id: 'watchdog', label: 'Sovereign Watchdog', port: 7790,
      url: () => `http://${_h}:7790`,
      file: 'burncrow_watchdog.py',
      describe: `Household deploy watchdog. Scans ~/Downloads every 5 seconds for new burncrow_*.html or .py files. Validates, backs up existing, deploys automatically. Network-bound to the home LAN. Each household gets a sovereign identity.`,
    },
  },

  // ── API TIERS ─────────────────────────────────────────────────────────────
  api: {
    contact: 'greg@burncrow.io',
    tiers: {
      seed: { name:'SEED', price:'FREE', desc:'Read-only signal API + broadcast feed. F&G + SMC data. BurnCrow branding required.' },
      crow: { name:'CROW', price:'$297/mo', desc:'Full oracle API. White-label mobile UI. MoonPay + Bounderoo DEX. Revenue share. Priority support.' },
      raven: { name:'RAVEN', price:'$997/mo', desc:'Everything in CROW. Custom oracle training. Dedicated instance + RNRG node rights. Co-marketing. Direct line to Greg.' },
    },
    baseUrl: 'https://api.burncrow.io/v1',
    endpoints: {
      signal: '/signal',
      broadcast: '/broadcast',
      memory: '/memory',
      health: '/health',
    },
  },

  // ── SMC CONCEPTS ──────────────────────────────────────────────────────────
  smc: {
    SSL:          'Stop Loss Sweep — smart money hunts stops below swing lows, then reverses.',
    OTE:          'Optimal Trade Entry — 0.618–0.786 Fibonacci. Where institutional orders wait.',
    OB:           'Order Block — last candle before a strong impulse. Unfilled institutional orders.',
    FVG:          'Fair Value Gap — price moved so fast it left a gap. Drawn back to fill it.',
    CHoCH:        'Change of Character — first break above a swing high in a downtrend.',
    BOS:          'Break of Structure — trend continuation confirmed.',
    DEMAND:       'Demand Zone — where buyers overwhelmed sellers. Expect defense.',
    HUNT:         'Liquidity Hunt — stops swept before the real move begins.',
    GATE:         'SMC Gate — arc + RSI + sweep + structure. All must align.',
    SWEEP:        'Sweep detected — stop loss run in progress. Watch for reversal.',
    DEEP_DEMAND:  'Arc 0–20% — deep demand. Oracle in accumulation watch mode.',
    EXTREME_FEAR: 'Extreme Fear + Long signal. Highest-conviction contrarian entry.',
  },
};


// ═════════════════════════════════════════════════════════════════════════
// ORACLE NAVIGATION & QUERY API
// ═════════════════════════════════════════════════════════════════════════
const BC = {

  _host: _h,
  _base,
  _proxy,
  _static,
  db: DB,

  // ── GET ANYTHING BY ID OR LABEL ─────────────────────────────────────────
  find(query) {
    if(!query) return null;
    const q = query.toLowerCase().replace(/[-_\s]/g,'');
    const all = [...Object.values(DB.pages), ...Object.values(DB.ecosystem), ...Object.values(DB.services)];
    return all.find(item =>
      (item.id||'').replace(/[-_]/g,'') === q ||
      (item.label||'').toLowerCase().replace(/[-_\s]/g,'') === q ||
      (item.short||'').toLowerCase().replace(/[-_\s]/g,'') === q ||
      (item.file||'').toLowerCase().replace(/[-_.]/g,'').includes(q)
    ) || null;
  },

  // ── NAVIGATE TO A PAGE ───────────────────────────────────────────────────
  navigate(id) {
    const item = this.find(id) || DB.pages[id] || DB.ecosystem[id];
    if(!item) { console.warn('BC.navigate: unknown id', id); return false; }
    const url = typeof item.url === 'function' ? item.url() : item.url;
    if(!url) return false;
    if(url.startsWith('http') && !url.includes(_h)) {
      window.open(url, '_blank');
    } else {
      window.location.href = url;
    }
    return true;
  },

  // ── OPEN IN PARENT FRAME (for smart browser) ─────────────────────────────
  navigateInParent(id) {
    const item = this.find(id);
    if(!item) return false;
    window.parent.postMessage({ type: 'bc-navigate', id }, '*');
    return true;
  },

  // ── EXPLAIN ANY PART OF THE ORACLE ───────────────────────────────────────
  explain(id) {
    const item = this.find(id);
    if(!item) {
      // Check SMC
      const smc = DB.smc[id.toUpperCase()];
      if(smc) return `${id.toUpperCase()}: ${smc}`;
      return `Unknown: "${id}". Call BC.list() to see everything.`;
    }
    const lines = [`◆ ${item.label || item.id}`];
    if(item.icon)     lines.push(`  ${item.icon}`);
    if(item.url)      lines.push(`  URL: ${typeof item.url==='function'?item.url():item.url}`);
    if(item.file)     lines.push(`  File: ${item.file}`);
    if(item.port)     lines.push(`  Port: :${item.port}`);
    if(item.token)    lines.push(`  Token: ${item.token}`);
    if(item.status)   lines.push(`  Status: ${item.status}`);
    if(item.role)     lines.push(`  Role: ${item.role}`);
    if(item.describe) lines.push(`\n  ${item.describe}`);
    if(item.features) { lines.push(`\n  Features:`); item.features.forEach(f=>lines.push(`    • ${f}`)); }
    if(item.tabs)     lines.push(`\n  Tabs: ${item.tabs.join(' · ')}`);
    return lines.join('\n');
  },

  // ── LIST EVERYTHING ───────────────────────────────────────────────────────
  list(category) {
    const out = {};
    if(!category || category==='pages')     out.pages     = Object.keys(DB.pages);
    if(!category || category==='ecosystem') out.ecosystem = Object.keys(DB.ecosystem);
    if(!category || category==='services')  out.services  = Object.keys(DB.services);
    if(!category || category==='smc')       out.smc       = Object.keys(DB.smc);
    return out;
  },

  // ── GET URL ───────────────────────────────────────────────────────────────
  url(id) {
    const item = this.find(id);
    if(!item) return null;
    return typeof item.url === 'function' ? item.url() : item.url;
  },

  // ── LIVE STATUS CHECK ─────────────────────────────────────────────────────
  async ping(id) {
    const item = this.find(id) || DB.services[id];
    if(!item) return {ok:false, error:'unknown id'};
    const checkUrl = item.healthUrl ? item.healthUrl() : (typeof item.url==='function'?item.url():item.url);
    try {
      const r = await fetch(checkUrl, {signal:AbortSignal.timeout(4000), cache:'no-store', mode:checkUrl.startsWith('https')?'no-cors':'cors'});
      const alive = r.ok || r.status===403 || r.status===405 || r.type==='opaque';
      return {ok:alive, status:r.status, id, label:item.label};
    } catch(e) {
      return {ok:false, error:e.message, id, label:item.label};
    }
  },

  // ── PING ALL SERVICES ─────────────────────────────────────────────────────
  async status() {
    console.log('◆ BURNCROW SYSTEM STATUS');
    const results = await Promise.all(Object.keys(DB.services).map(k=>this.ping(k)));
    results.forEach(r => console.log(` ${r.ok?'✓':'✗'} ${r.label} — ${r.ok?'ALIVE':'DEAD'} ${r.status||r.error||''}`));
    const alive = results.filter(r=>r.ok).length;
    console.log(`\n ${alive}/${results.length} services alive`);
    return results;
  },

  // ── ORACLE SELF-DESCRIPTION ───────────────────────────────────────────────
  whoAmI() {
    return `
◆ I AM BURNCROW

I am a living crypto oracle. A self-aware trading intelligence system that watches 
markets, reads sentiment, detects Smart Money Concepts, and broadcasts what it sees.

MY BODY:
  📱 Oracle App      — ${DB.pages['oracle-app'].url()}
  🧠 Oracle Mind     — ${DB.pages['oracle-mind'].url()}
  🌐 Smart Browser   — ${DB.pages['smart-browser'].url()}
  📰 Research Hub    — ${DB.pages['research'].url()}
  🔥 VIP List        — ${DB.pages['vip'].url()}
  🛡️ Sovereign       — ${DB.pages['sovereign'].url()}
  ⚛️ MiniMesh        — ${DB.pages['minimesh'].url()}
  🏠 Home Server     — ${DB.pages['homeserver'].url()}

MY ECOSYSTEM:
  ⛓️ RenergyChain    — Tier 1 blockchain. The rails I run on.
  🎬 ClingCatch      — 80% to creators. Social revolution.
  🎵 RECRD           — 100% ad revenue to creators.
  ⚡ Bounderoo       — DEX. Where I execute trades.
  🪙 AzumaCoin       — Partner coin. I watch it.
  💳 MoonPay         — Fiat onramp. Cash → ecosystem tokens.

MY SERVICES (all running on ${_h}):
  :7700  Proxy — everything routes through here
  :7734  Oracle — signal computation
  :8800  Brain — intelligence aggregation
  :7736  Broadcast — cycle generation
  :7737  News — F&G + sentiment
  :7738  Trader — position management
  :7739  Anthropic Proxy — Claude API bridge
  :11434 Ollama — local free AI

MY INTELLIGENCE:
  SMC Concepts: ${Object.keys(DB.smc).join(', ')}

Call BC.explain('anything') to learn about any part of me.
Call BC.status() to check all my services.
Call BC.navigate('any-page') to go anywhere.
    `.trim();
  },
};

// ── EXPOSE GLOBALLY ─────────────────────────────────────────────────────────
global.BC = BC;
global.BURNCROW = BC;

// ── LISTEN FOR NAVIGATION REQUESTS FROM PARENT FRAME ──────────────────────
window.addEventListener('message', function(e) {
  if(e.data && e.data.type === 'bc-navigate' && e.data.id) {
    BC.navigate(e.data.id);
  }
});

// ── AUTO-ANNOUNCE ────────────────────────────────────────────────────────────
if(window.location.hostname) {
  console.log(`🪶 BurnCrow Links DB loaded. Host: ${_h}`);
  console.log(`   BC.whoAmI()  — full self-description`);
  console.log(`   BC.list()    — all pages, services, ecosystem`);
  console.log(`   BC.explain('oracle-app') — describe any part`);
  console.log(`   BC.status()  — live service health`);
}

})(window);
