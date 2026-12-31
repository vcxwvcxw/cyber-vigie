(function () {
  const DATA = window.CYBER_DATA;
  const root = document.getElementById('cyberApp');
  const toastEl = document.getElementById('toast');

  let activeSection = 'tools'; // tools | guides | audit | urgence
  let activeTool = 'pw';       // pw | hash | jwt | url | headers | firewall
  let guideFilter = 'Tous';
  let toastTimer = null;

  const esc = s => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2400);
  }

  function copyText(txt, msg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(() => toast(msg || 'Copié !'));
    }
  }

  function render() {
    document.querySelectorAll('.nav-btn').forEach(b => {
      b.classList.toggle('is-active', b.dataset.nav === activeSection);
    });
    if (activeSection === 'tools') renderTools();
    else if (activeSection === 'guides') renderGuides();
    else if (activeSection === 'audit') renderAudit();
    else if (activeSection === 'urgence') renderUrgence();
  }

  // =========================================================
  // 1. BOÎTE À OUTILS DÉFENSIVE (100 % LOCALE)
  // =========================================================
  function renderTools() {
    const tabs = [
      ['pw', 'Mots de passe & Entropie'],
      ['hash', 'Empreintes SHA-256 / 512'],
      ['jwt', 'Inspecteur JWT'],
      ['url', 'Analyseur d’URL (Phishing)'],
      ['headers', 'En-têtes HTTP Sécurité'],
      ['firewall', 'Générateur UFW / security.txt']
    ];

    root.innerHTML = `
      <section class="hero">
        <div class="container">
          <div class="hero-kicker">Cybersécurité défensive · Exécution 100 % locale</div>
          <h1>Vérifiez, chiffrez et durcissez sans rien envoyer en ligne.</h1>
          <p>Tous les outils ci-dessous fonctionnent directement dans votre navigateur via l’API WebCrypto : testez un mot de passe, vérifiez un fichier SHA-256, inspectez un lien suspect ou auditez vos en-têtes HTTP.</p>
        </div>
      </section>

      <section class="section-wrap">
        <div class="container">
          <div class="tools-tabs">
            ${tabs.map(([id, lbl]) => `
              <button type="button" class="tab-chip ${activeTool === id ? 'is-active' : ''}" data-tool="${id}">${lbl}</button>
            `).join('')}
          </div>
          <div class="panel" id="toolPanel"></div>
        </div>
      </section>
    `;

    root.querySelectorAll('[data-tool]').forEach(b => {
      b.addEventListener('click', () => {
        activeTool = b.dataset.tool;
        renderTools();
      });
    });

    const panel = document.getElementById('toolPanel');
    if (activeTool === 'pw') drawPasswordTool(panel);
    else if (activeTool === 'hash') drawHashTool(panel);
    else if (activeTool === 'jwt') drawJwtTool(panel);
    else if (activeTool === 'url') drawUrlTool(panel);
    else if (activeTool === 'headers') drawHeadersTool(panel);
    else if (activeTool === 'firewall') drawFirewallTool(panel);
  }

  function drawPasswordTool(el) {
    const words = ['cedre', 'boussole', 'lanterne', 'granit', 'riviere', 'ardoise', 'orage', 'nuage', 'phare', 'voilier', 'horloge', 'atelier', 'montagne', 'acier', 'silence', 'plume', 'falaise', 'horizon', 'corail', 'amande', 'verger', 'brume', 'foret', 'etoile'];
    el.innerHTML = `
      <h2>Analyseur d’entropie &amp; générateur cryptographique</h2>
      <p class="panel-lead">Mesure la résistance réelle d’un mot de passe et génère des secrets via <code>crypto.getRandomValues()</code>.</p>

      <div class="grid-2">
        <div>
          <div class="field">
            <label for="pwTestIn">Tester un mot de passe (local, jamais transmis)</label>
            <input type="text" id="pwTestIn" placeholder="Tapez ou collez un mot de passe…">
          </div>
          <div class="result-box" id="pwTestOut">Saisissez un mot de passe pour calculer son entropie.</div>
        </div>

        <div>
          <div class="field">
            <label>Générer un secret sûr</label>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn btn-primary" id="genStrongBtn">Aléatoire (20 car.)</button>
              <button type="button" class="btn btn-ghost" id="genPhraseBtn">Phrase secrète (4 mots)</button>
            </div>
          </div>
          <div class="result-box" style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
            <code class="mono" id="pwGenOut">Cliquez sur un bouton…</code>
            <button type="button" class="btn btn-ghost" id="pwCopyBtn">Copier</button>
          </div>
        </div>
      </div>
    `;

    const evaluate = s => {
      if (!s) { document.getElementById('pwTestOut').textContent = 'Saisissez un mot de passe pour calculer son entropie.'; return; }
      let pool = 0;
      if (/[a-z]/.test(s)) pool += 26;
      if (/[A-Z]/.test(s)) pool += 26;
      if (/[0-9]/.test(s)) pool += 10;
      if (/[^a-zA-Z0-9]/.test(s)) pool += 33;
      const bits = Math.round(s.length * Math.log2(Math.max(1, pool)));
      const pct = Math.min(100, Math.round(bits / 110 * 100));
      let cls = 'pill-danger', lbl = 'Très vulnérable', color = '#B91C1C', crack = 'Instantané à quelques minutes';
      if (bits >= 85) { cls = 'pill-ok'; lbl = 'Excellent'; color = '#15803D'; crack = 'Plusieurs siècles (offline GPU)'; }
      else if (bits >= 60) { cls = 'pill-info'; lbl = 'Solide'; color = '#0F766E'; crack = 'Plusieurs années'; }
      else if (bits >= 40) { cls = 'pill-warn'; lbl = 'Moyen'; color = '#B45309'; crack = 'Quelques heures à jours'; }

      document.getElementById('pwTestOut').innerHTML = `
        <span class="pill ${cls}">${lbl}</span> · <strong>${bits} bits</strong> (${s.length} caractères)
        <div class="meter-track"><div class="meter-fill" style="width:${pct}%;background:${color};"></div></div>
        <div style="font-size:13px;color:var(--ink-soft);">Résistance estimée hors-ligne : <strong>${crack}</strong></div>
      `;
    };

    document.getElementById('pwTestIn').addEventListener('input', e => evaluate(e.target.value));

    document.getElementById('genStrongBtn').addEventListener('click', () => {
      const chars = 'abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789!@#$%&*-_?';
      const arr = new Uint32Array(20);
      crypto.getRandomValues(arr);
      let out = '';
      for (let i = 0; i < 20; i++) out += chars[arr[i] % chars.length];
      document.getElementById('pwGenOut').textContent = out;
      evaluate(out);
    });

    document.getElementById('genPhraseBtn').addEventListener('click', () => {
      const arr = new Uint32Array(5);
      crypto.getRandomValues(arr);
      const picked = [0, 1, 2, 3].map(i => words[arr[i] % words.length]);
      const num = 10 + (arr[4] % 90);
      const out = picked.join('-') + '-' + num;
      document.getElementById('pwGenOut').textContent = out;
      evaluate(out);
    });

    document.getElementById('pwCopyBtn').addEventListener('click', () => {
      copyText(document.getElementById('pwGenOut').textContent, 'Secret copié !');
    });
  }

  function drawHashTool(el) {
    el.innerHTML = `
      <h2>Empreintes cryptographiques (SHA-256 / SHA-384 / SHA-512)</h2>
      <p class="panel-lead">Vérifiez l’intégrité d’un texte ou d’un fichier téléchargé sans jamais l’envoyer sur Internet.</p>
      <div class="field">
        <label for="hashText">Texte à hacher</label>
        <textarea id="hashText" placeholder="Saisissez un texte ici…">Carnet de Table</textarea>
      </div>
      <div class="dropzone" id="hashDrop">
        <strong>Ou sélectionnez / déposez un fichier local :</strong>
        <input type="file" id="hashFile" style="margin-left:8px;">
      </div>
      <div class="result-box" id="hashOut">Calcul en cours…</div>
    `;

    const toHex = buf => Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');

    async function computeBuf(buf, label) {
      const [s256, s384, s512] = await Promise.all([
        crypto.subtle.digest('SHA-256', buf),
        crypto.subtle.digest('SHA-384', buf),
        crypto.subtle.digest('SHA-512', buf)
      ]);
      document.getElementById('hashOut').innerHTML = `
        <div style="margin-bottom:8px;font-size:12.5px;color:var(--ink-muted);">Source : <strong>${esc(label)}</strong> (${buf.byteLength} octets)</div>
        <div style="margin-bottom:8px;"><strong>SHA-256 :</strong><div class="mono">${toHex(s256)}</div></div>
        <div style="margin-bottom:8px;"><strong>SHA-384 :</strong><div class="mono">${toHex(s384)}</div></div>
        <div><strong>SHA-512 :</strong><div class="mono">${toHex(s512)}</div></div>
      `;
    }

    const fromText = () => {
      const enc = new TextEncoder().encode(document.getElementById('hashText').value);
      computeBuf(enc.buffer, 'Texte saisi');
    };
    document.getElementById('hashText').addEventListener('input', fromText);
    document.getElementById('hashFile').addEventListener('change', async e => {
      const f = e.target.files[0];
      if (f) computeBuf(await f.arrayBuffer(), f.name);
    });
    fromText();
  }

  function drawJwtTool(el) {
    const sample = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkNhbWlsbGUiLCJyb2xlIjoibWVtYnJlIiwiZXhwIjoxODkzNDU2MDAwfQ.signature_exemple';
    el.innerHTML = `
      <h2>Inspecteur de jeton JWT</h2>
      <p class="panel-lead">Décode localement le Header et le Payload d’un JWT et vérifie sa date d’expiration (<code>exp</code>).</p>
      <div class="field">
        <label for="jwtIn">Jeton JWT (3 parties séparées par des points)</label>
        <textarea id="jwtIn">${sample}</textarea>
      </div>
      <div class="result-box" id="jwtOut"></div>
    `;

    const b64url = str => {
      const pad = str.replace(/-/g, '+').replace(/_/g, '/');
      return decodeURIComponent(escape(atob(pad)));
    };

    const parse = () => {
      const raw = document.getElementById('jwtIn').value.trim();
      const parts = raw.split('.');
      if (parts.length !== 3) {
        document.getElementById('jwtOut').innerHTML = '<span class="pill pill-danger">Format invalide</span> Un JWT doit comporter 3 segments.';
        return;
      }
      try {
        const hdr = JSON.parse(b64url(parts[0]));
        const pay = JSON.parse(b64url(parts[1]));
        let expNote = '<span class="pill pill-warn">Aucune date exp</span>';
        if (pay.exp) {
          const d = new Date(pay.exp * 1000);
          const expired = d.getTime() < Date.now();
          expNote = `<span class="pill ${expired ? 'pill-danger' : 'pill-ok'}">${expired ? 'Expiré' : 'Valide'}</span> (${d.toLocaleString('fr-FR')})`;
        }
        const algNote = hdr.alg === 'none' ? '<span class="pill pill-danger">alg: none (dangereux)</span>' : `<span class="pill pill-info">alg: ${esc(hdr.alg)}</span>`;
        document.getElementById('jwtOut').innerHTML = `
          <div style="margin-bottom:10px;">${algNote} ${expNote}</div>
          <div class="grid-2">
            <div><strong>Header</strong><pre class="mono" style="margin:6px 0 0;white-space:pre-wrap;">${esc(JSON.stringify(hdr, null, 2))}</pre></div>
            <div><strong>Payload</strong><pre class="mono" style="margin:6px 0 0;white-space:pre-wrap;">${esc(JSON.stringify(pay, null, 2))}</pre></div>
          </div>
        `;
      } catch (e) {
        document.getElementById('jwtOut').innerHTML = '<span class="pill pill-danger">Décodage impossible</span> Vérifiez la syntaxe Base64URL / JSON.';
      }
    };
    document.getElementById('jwtIn').addEventListener('input', parse);
    parse();
  }

  function drawUrlTool(el) {
    el.innerHTML = `
      <h2>Inspecteur d’URL suspectes (Anti-Phishing)</h2>
      <p class="panel-lead">Décompose un lien reçu par SMS ou e-mail avant de cliquer et nettoie les paramètres de pistage.</p>
      <div class="field">
        <label for="urlIn">Collez l’URL à vérifier</label>
        <input type="text" id="urlIn" value="https://suivi.xn--laposte-exemple.com/colis?id=482&utm_source=sms&fbclid=12345">
      </div>
      <div class="result-box" id="urlOut"></div>
    `;
    const analyze = () => {
      const raw = document.getElementById('urlIn').value.trim();
      const out = document.getElementById('urlOut');
      try {
        const u = new URL(raw);
        const warnings = [];
        if (u.protocol !== 'https:') warnings.push('Connexion non chiffrée (' + u.protocol + ')');
        if (u.username || u.password) warnings.push('Présence de "@" dans l’URL (technique classique pour masquer le vrai domaine)');
        if (u.hostname.includes('xn--')) warnings.push('Nom de domaine Punycode internationalisé (risque d’homographe / imitation de caractères)');
        if (/^\d{1,3}(\.\d{1,3}){3}$/.test(u.hostname)) warnings.push('Adresse IP directe au lieu d’un nom de domaine officiel');
        if (u.hostname.split('.').length > 3) warnings.push('Nombreux sous-domaines : vérifiez bien les 2 derniers segments à droite !');

        const trackingKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'fbclid', 'gclid', 'mc_cid'];
        const cleanUrl = new URL(u.toString());
        let removed = 0;
        trackingKeys.forEach(k => { if (cleanUrl.searchParams.has(k)) { cleanUrl.searchParams.delete(k); removed++; } });

        out.innerHTML = `
          <div style="margin-bottom:10px;">
            ${warnings.length
              ? warnings.map(w => `<div style="margin-bottom:5px;"><span class="pill pill-warn">Alerte</span> ${esc(w)}</div>`).join('')
              : `<span class="pill pill-ok">Aucun signal structurel suspect</span>`
            }
          </div>
          <div><strong>Vrai domaine hôte :</strong> <code class="mono">${esc(u.hostname)}</code></div>
          <div><strong>Protocole :</strong> ${esc(u.protocol)} · <strong>Chemin :</strong> <code class="mono">${esc(u.pathname)}</code></div>
          <div style="margin-top:8px;"><strong>URL nettoyée (${removed} traceur${removed > 1 ? 's' : ''} retiré${removed > 1 ? 's' : ''}) :</strong>
            <div class="mono" style="margin-top:4px;">${esc(cleanUrl.toString())}</div>
          </div>
        `;
      } catch (e) {
        out.innerHTML = '<span class="pill pill-danger">URL invalide</span> Ajoutez par exemple <code>https://</code> au début.';
      }
    };
    document.getElementById('urlIn').addEventListener('input', analyze);
    analyze();
  }

  function drawHeadersTool(el) {
    el.innerHTML = `
      <h2>Analyseur d’en-têtes HTTP de sécurité</h2>
      <p class="panel-lead">Collez les en-têtes renvoyés par votre serveur (<code>curl -I https://…</code>) pour obtenir un score et les correctifs.</p>
      <div class="field">
        <label for="hdrIn">En-têtes HTTP</label>
        <textarea id="hdrIn">Strict-Transport-Security: max-age=31536000; includeSubDomains
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin</textarea>
      </div>
      <div class="result-box" id="hdrOut"></div>
    `;
    const checks = [
      ['strict-transport-security', 'HSTS', 'Force HTTPS côté navigateur (max-age=31536000; includeSubDomains)'],
      ['content-security-policy', 'CSP', 'Bloque la majorité des attaques XSS (default-src \'self\')'],
      ['x-content-type-options', 'X-Content-Type-Options', 'Empêche le MIME sniffing (nosniff)'],
      ['x-frame-options', 'X-Frame-Options', 'Protège contre le clickjacking (DENY ou SAMEORIGIN)'],
      ['referrer-policy', 'Referrer-Policy', 'Limite la fuite d’URL vers des tiers (strict-origin-when-cross-origin)'],
      ['permissions-policy', 'Permissions-Policy', 'Désactive caméra, micro et géolocalisation par défaut']
    ];
    const evalHdrs = () => {
      const txt = document.getElementById('hdrIn').value.toLowerCase();
      let score = 0;
      const rows = checks.map(([key, name, rec]) => {
        const ok = txt.includes(key);
        if (ok) score++;
        return `<div class="audit-row"><div><strong>${name}</strong><div style="font-size:12.5px;color:var(--ink-soft);">${rec}</div></div><span class="pill ${ok ? 'pill-ok' : 'pill-danger'}">${ok ? 'Présent' : 'Manquant'}</span></div>`;
      }).join('');
      const grade = score >= 6 ? 'A+' : score >= 5 ? 'A' : score >= 4 ? 'B' : score >= 3 ? 'C' : 'D';
      document.getElementById('hdrOut').innerHTML = `<div style="margin-bottom:10px;">Note globale : <span class="pill pill-info">${grade} (${score}/6)</span></div>${rows}`;
    };
    document.getElementById('hdrIn').addEventListener('input', evalHdrs);
    evalHdrs();
  }

  function drawFirewallTool(el) {
    el.innerHTML = `
      <h2>Générateur de règles défensives (UFW &amp; security.txt)</h2>
      <p class="panel-lead">Générez des commandes pare-feu Linux propres ou un fichier <code>/.well-known/security.txt</code> (RFC 9116).</p>
      <div class="grid-2">
        <div class="field"><label>Port SSH (ex : 22 ou 2222)</label><input id="fwSsh" value="22"></div>
        <div class="field"><label>Contact sécurité (e-mail)</label><input id="fwMail" value="security@exemple.fr"></div>
      </div>
      <div class="result-box" id="fwOut"></div>
    `;
    const build = () => {
      const ssh = parseInt(document.getElementById('fwSsh').value, 10) || 22;
      const mail = document.getElementById('fwMail').value.trim() || 'security@exemple.fr';
      const ufw = `sudo ufw default deny incoming\nsudo ufw default allow outgoing\nsudo ufw limit ${ssh}/tcp\nsudo ufw allow 80/tcp\nsudo ufw allow 443/tcp\nsudo ufw enable`;
      const sectxt = `Contact: mailto:${mail}\nExpires: 2027-12-31T23:59:00.000Z\nPreferred-Languages: fr, en`;
      document.getElementById('fwOut').innerHTML = `
        <strong>Pare-feu Linux (UFW avec anti-brute-force SSH) :</strong>
        <pre class="mono" style="background:#fff;padding:10px;border-radius:6px;border:1px solid var(--line);overflow:auto;">${esc(ufw)}</pre>
        <strong>Fichier /.well-known/security.txt :</strong>
        <pre class="mono" style="background:#fff;padding:10px;border-radius:6px;border:1px solid var(--line);overflow:auto;">${esc(sectxt)}</pre>
      `;
    };
    document.getElementById('fwSsh').addEventListener('input', build);
    document.getElementById('fwMail').addEventListener('input', build);
    build();
  }

  // =========================================================
  // 2. FICHES PRATIQUES & OWASP TOP 10
  // =========================================================
  function renderGuides() {
    const cats = ['Tous', 'OWASP Top 10', 'Mobile & Perso', 'Réseau & Wi-Fi', 'Sauvegardes'];
    const list = DATA.guides.filter(g => guideFilter === 'Tous' || g.cat === guideFilter);
    root.innerHTML = `
      <section class="hero">
        <div class="container">
          <div class="hero-kicker">Référentiel clair sans jargon</div>
          <h1>Fiches réflexes &amp; OWASP Top 10</h1>
          <p>Les failles web les plus fréquentes et les bonnes pratiques mobile/réseau expliquées simplement, avec le bon réflexe à appliquer.</p>
        </div>
      </section>
      <section class="section-wrap">
        <div class="container">
          <div class="tools-tabs">
            ${cats.map(c => `<button type="button" class="tab-chip ${guideFilter === c ? 'is-active' : ''}" data-gf="${c}">${c}</button>`).join('')}
          </div>
          <div class="grid-3">
            ${list.map(g => `
              <article class="guide-card">
                <div><span class="pill ${g.level === 'Critique' ? 'pill-danger' : g.level === 'Élevé' ? 'pill-warn' : 'pill-info'}">${esc(g.cat)} · ${esc(g.level)}</span></div>
                <h3>${esc(g.title)}</h3>
                <p>${esc(g.summary)}</p>
                <p style="padding-top:8px;border-top:1px dashed var(--line);color:var(--ink);"><strong>Bon réflexe :</strong> ${esc(g.fix)}</p>
              </article>
            `).join('')}
          </div>
        </div>
      </section>
    `;
    root.querySelectorAll('[data-gf]').forEach(b => b.addEventListener('click', () => {
      guideFilter = b.dataset.gf;
      renderGuides();
    }));
  }

  // =========================================================
  // 3. AUDIT SÉCURITÉ INTERACTIF (LOCALSTORAGE)
  // =========================================================
  function renderAudit() {
    let checked = {};
    try { checked = JSON.parse(localStorage.getItem('cybervigie_audit_v1') || '{}'); } catch (e) {}

    const draw = () => {
      let score = 0;
      DATA.auditItems.forEach(it => { if (checked[it.id]) score += it.pts; });
      const color = score >= 80 ? '#15803D' : score >= 50 ? '#0F766E' : '#B45309';
      root.innerHTML = `
        <section class="hero">
          <div class="container">
            <div class="hero-kicker">Auto-évaluation personnelle</div>
            <h1>Audit d’hygiène numérique</h1>
            <p>Cochez les protections déjà en place sur vos comptes et appareils pour obtenir votre score sur 100.</p>
          </div>
        </section>
        <section class="section-wrap">
          <div class="container">
            <div class="panel">
              <div style="display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:10px;">
                <h2 style="margin:0;">Score actuel : ${score} / 100</h2>
                <button type="button" class="btn btn-ghost" id="auditReset">Réinitialiser</button>
              </div>
              <div class="meter-track" style="height:14px;"><div class="meter-fill" style="width:${score}%;background:${color};"></div></div>
              ${DATA.auditItems.map(it => `
                <div class="audit-row">
                  <label style="display:flex;gap:10px;align-items:flex-start;cursor:pointer;flex:1;">
                    <input type="checkbox" ${checked[it.id] ? 'checked' : ''} data-aud="${it.id}" style="margin-top:4px;">
                    <span><strong>${esc(it.label)}</strong> <span style="display:block;font-size:12px;color:var(--ink-muted);">${esc(it.cat)} · +${it.pts} pts</span></span>
                  </label>
                </div>
              `).join('')}
            </div>
          </div>
        </section>
      `;
      root.querySelectorAll('[data-aud]').forEach(cb => cb.addEventListener('change', () => {
        checked[cb.dataset.aud] = cb.checked;
        localStorage.setItem('cybervigie_audit_v1', JSON.stringify(checked));
        draw();
      }));
      document.getElementById('auditReset').addEventListener('click', () => {
        checked = {};
        localStorage.setItem('cybervigie_audit_v1', '{}');
        draw();
      });
    };
    draw();
  }

  // =========================================================
  // 4. PLAN D'URGENCE PIRATAGE
  // =========================================================
  function renderUrgence() {
    root.innerHTML = `
      <section class="hero">
        <div class="container">
          <div class="hero-kicker">Réaction rapide</div>
          <h1>Que faire en cas de compte piraté ou de virus ?</h1>
          <p>Les 5 étapes dans l’ordre exact pour limiter les dégâts dans les dix premières minutes.</p>
        </div>
      </section>
      <section class="section-wrap">
        <div class="container">
          <div class="panel">
            ${DATA.emergencySteps.map(s => `
              <div class="audit-row">
                <div>
                  <strong style="font-family:var(--font-serif);font-size:18px;color:var(--accent-dark);">${esc(s.step)}</strong>
                  <p style="margin:4px 0 0;color:var(--ink-soft);">${esc(s.desc)}</p>
                </div>
              </div>
            `).join('')}
            <div class="result-box">
              <strong>Numéros &amp; plateformes officielles en France :</strong><br>
              • Assistance victimes : <strong>cybermalveillance.gouv.fr</strong><br>
              • SMS frauduleux : transférer au <strong>33700</strong><br>
              • Phishing / arnaque en ligne : <strong>internet-signalement.gouv.fr</strong> (PHAROS)
            </div>
          </div>
        </div>
      </section>
    `;
  }

  document.addEventListener('click', e => {
    const nav = e.target.closest('[data-nav]');
    if (nav) {
      activeSection = nav.dataset.nav;
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  render();
})();
