/* ============================================================
   GIEA CRM — POC  ·  logique de démo (vanilla JS)
   Données fictives, vocabulaire métier prévoyance TNS.
   ============================================================ */

// ---------- Données de démonstration ----------
const PROSPECTS = [
  { ini:'CR', av:'av1', nom:'Dr. Camille Rousseau', ville:'Bordeaux', metier:'Médecin généraliste', statut:'etude',  source:'Formulaire site', revenu:'82 000 €', conseiller:'Marc Lefèvre', avC:'av1', maj:'il y a 2 h',
    tel:'06 12 34 56 78', email:'c.rousseau@cabinet.fr', cotis:'196 € / mois' },
  { ini:'AB', av:'av4', nom:'Me Antoine Berger', ville:'Paris 8e', metier:'Avocat', statut:'rdv', source:'Recommandation', revenu:'140 000 €', conseiller:'Marc Lefèvre', avC:'av1', maj:'hier',
    tel:'06 88 21 09 44', email:'a.berger@avocats.fr', cotis:'284 € / mois' },
  { ini:'SM', av:'av6', nom:'Sophie Marchand', ville:'Nantes', metier:'Infirmière libérale', statut:'etude', source:'Formulaire site', revenu:'48 000 €', conseiller:'Inès Khelifi', avC:'av5', maj:'hier',
    tel:'07 41 55 88 12', email:'s.marchand@soins.fr', cotis:'118 € / mois' },
  { ini:'KB', av:'av3', nom:'Karim Benali', ville:'Marseille', metier:'Artisan BTP — maçon', statut:'lead', source:'Campagne Google', revenu:'56 000 €', conseiller:'Inès Khelifi', avC:'av5', maj:'il y a 4 h',
    tel:'06 33 77 21 90', email:'k.benali@btp-benali.fr', cotis:'132 € / mois' },
  { ini:'NE', av:'av7', nom:'Nadia El Amrani', ville:'Lille', metier:'Gérante majoritaire SARL', statut:'devis', source:'Formulaire site', revenu:'95 000 €', conseiller:'Marc Lefèvre', avC:'av1', maj:'il y a 2 j',
    tel:'06 09 14 52 33', email:'n.elamrani@sarl-ea.fr', cotis:'214 € / mois' },
  { ini:'JF', av:'av2', nom:'Julien Faure', ville:'Lyon 3e', metier:'Commerçant', statut:'signe', source:'Recommandation', revenu:'61 000 €', conseiller:'Marc Lefèvre', avC:'av1', maj:'il y a 2 h',
    tel:'06 75 30 18 27', email:'j.faure@boutique.fr', cotis:'168 € / mois' },
  { ini:'TP', av:'av5', nom:'Thomas Petit', ville:'Toulouse', metier:'Kinésithérapeute', statut:'devis', source:'Salon pro', revenu:'58 000 €', conseiller:'Inès Khelifi', avC:'av5', maj:'il y a 3 j',
    tel:'06 50 22 11 03', email:'t.petit@kine-tlse.fr', cotis:'124 € / mois' },
  { ini:'LG', av:'av8', nom:'Laurent Girard', ville:'Strasbourg', metier:'Expert-comptable', statut:'lead', source:'LinkedIn', revenu:'110 000 €', conseiller:'Marc Lefèvre', avC:'av1', maj:'il y a 5 j',
    tel:'06 61 90 44 28', email:'l.girard@ec-conseil.fr', cotis:'236 € / mois' },
];

const STATUTS = {
  lead:  { label:'Nouveau lead',    badge:'b-gray',   pip:'pip-gray' },
  etude: { label:'Étude gratuite',  badge:'b-amber',  pip:'pip-amber' },
  devis: { label:'Devis envoyé',    badge:'b-blue',   pip:'pip-blue' },
  rdv:   { label:'RDV planifié',    badge:'b-purple', pip:'pip-purple' },
  signe: { label:'Signé',           badge:'b-green',  pip:'pip-green' },
};

const CONTRATS = [
  { ini:'JF', av:'av2', nom:'Julien Faure', metier:'Commerçant', assureur:'Swiss Life', insC:'#c8102e', gar:['IJ 150€/j','Capital invalidité','Décès 200k€'], cotis:'168 €/mois', statut:'actif' },
  { ini:'MB', av:'av4', nom:'Me Marie Blanc', metier:'Notaire', assureur:'Generali', insC:'#0a2540', gar:['IJ 220€/j','Invalidité 1%','Décès 350k€','Reconversion'], cotis:'298 €/mois', statut:'actif' },
  { ini:'PD', av:'av3', nom:'Pascal Dubois', metier:'Plombier (BTP)', assureur:'Swiss Life', insC:'#c8102e', gar:['IJ 120€/j','Capital invalidité'], cotis:'109 €/mois', statut:'actif' },
  { ini:'HC', av:'av6', nom:'Hélène Caron', metier:'Pharmacienne', assureur:'AXA', insC:'#00008f', gar:['IJ 200€/j','Décès 300k€','Hospi. enfant'], cotis:'241 €/mois', statut:'actif' },
  { ini:'RM', av:'av5', nom:'Dr. Raphaël Morel', metier:'Chirurgien-dentiste', assureur:'Swiss Life', insC:'#c8102e', gar:['IJ 300€/j','Invalidité 1%','Décès 500k€','Reconversion','Trésorerie 3 ans'], cotis:'412 €/mois', statut:'actif' },
  { ini:'VL', av:'av7', nom:'Valérie Lemoine', metier:'Architecte', assureur:'Generali', insC:'#0a2540', gar:['IJ 180€/j','Capital invalidité','Décès 250k€'], cotis:'196 €/mois', statut:'préavis' },
];

const ETUDES = [
  { ini:'KB', av:'av3', nom:'Karim Benali', metier:'Artisan BTP — maçon', ville:'Marseille', recu:"Aujourd'hui · 10:42", delai:'Réponse attendue sous 48h', prio:'urgent' },
  { ini:'NE', av:'av7', nom:'Nadia El Amrani', metier:'Gérante SARL', ville:'Lille', recu:'Hier · 17:08', delai:'Devis en préparation', prio:'normal' },
  { ini:'SM', av:'av6', nom:'Sophie Marchand', metier:'Infirmière libérale', ville:'Nantes', recu:'Hier · 09:15', delai:'Questionnaire médical reçu', prio:'normal' },
  { ini:'LG', av:'av8', nom:'Laurent Girard', metier:'Expert-comptable', ville:'Strasbourg', recu:'18 juin · 14:30', delai:'À rappeler', prio:'tiede' },
];

const AGENDA = [
  { d:'19', m:'Juin', h:'09:30', t:'Dr. Camille Rousseau', s:'Présentation devis · Médecin généraliste · Visio', type:'devis' },
  { d:'19', m:'Juin', h:'14:00', t:'Me Antoine Berger', s:'Signature contrat · Avocat · Agence Paris', type:'signe' },
  { d:'20', m:'Juin', h:'11:15', t:'Sophie Marchand', s:'Étude des besoins · Infirmière libérale · Téléphone', type:'etude' },
  { d:'21', m:'Juin', h:'16:45', t:'Nadia El Amrani', s:'Relance devis · Gérante SARL · Visio', type:'devis' },
  { d:'23', m:'Juin', h:'10:00', t:'Karim Benali', s:'Premier contact · Artisan BTP · Téléphone', type:'lead' },
];

// ---------- Rendu : tableau prospects ----------
function renderProspects() {
  const tb = document.getElementById('prospect-rows');
  tb.innerHTML = PROSPECTS.map((p, i) => {
    const s = STATUTS[p.statut];
    return `<tr data-idx="${i}">
      <td><div class="person"><div class="avatar ${p.av}">${p.ini}</div><div><div class="nm">${p.nom}</div><div class="sb">${p.ville}</div></div></div></td>
      <td><span class="metier">${p.metier}</span></td>
      <td><span class="badge ${s.badge}"><span class="pip ${s.pip}"></span>${s.label}</span></td>
      <td><span class="metier">${p.source}</span></td>
      <td>${p.revenu}</td>
      <td><div class="person"><div class="avatar ${p.avC}" style="width:28px;height:28px;font-size:11px">${p.conseiller.split(' ').map(x=>x[0]).join('')}</div><span class="sb" style="color:var(--ink)">${p.conseiller}</span></div></td>
      <td><span class="metier">${p.maj}</span></td>
    </tr>`;
  }).join('');
  tb.querySelectorAll('tr').forEach(tr => tr.addEventListener('click', () => openDrawer(+tr.dataset.idx)));
}

// ---------- Rendu : kanban pipeline ----------
function renderKanban() {
  const cols = [
    { key:'lead',  dot:'#94a3b8', titre:'Nouveau lead' },
    { key:'etude', dot:'#d97706', titre:'Étude gratuite' },
    { key:'devis', dot:'#2d6cdf', titre:'Devis envoyé' },
    { key:'rdv',   dot:'#7c3aed', titre:'RDV planifié' },
    { key:'signe', dot:'#16a34a', titre:'Signé' },
  ];
  const k = document.getElementById('kanban');
  k.innerHTML = cols.map(c => {
    const items = PROSPECTS.filter(p => p.statut === c.key);
    const cards = items.map(p => `
      <div class="kcard" data-idx="${PROSPECTS.indexOf(p)}">
        <div class="kc-top"><div class="avatar ${p.av}" style="width:30px;height:30px;font-size:11px">${p.ini}</div>
          <div><div class="nm">${p.nom}</div><div class="mt">${p.metier}</div></div></div>
        <div class="kc-row"><span>${p.ville}</span><span class="kc-amount">${p.cotis}</span></div>
      </div>`).join('') || `<div style="color:var(--muted-2);font-size:12px;text-align:center;padding:14px 0">Aucun prospect</div>`;
    return `<div class="kcol">
      <div class="kcol-head"><span class="dot" style="background:${c.dot}"></span><span class="t">${c.titre}</span><span class="c">${items.length}</span></div>
      ${cards}
    </div>`;
  }).join('');
  k.querySelectorAll('.kcard').forEach(c => c.addEventListener('click', () => openDrawer(+c.dataset.idx)));
}

// ---------- Rendu : contrats ----------
function renderContracts() {
  const tb = document.getElementById('contract-rows');
  tb.innerHTML = CONTRATS.map(c => {
    const st = c.statut === 'actif'
      ? `<span class="badge b-green"><span class="pip pip-green"></span>Actif</span>`
      : `<span class="badge b-amber"><span class="pip pip-amber"></span>Préavis</span>`;
    return `<tr>
      <td><div class="person"><div class="avatar ${c.av}">${c.ini}</div><div class="nm">${c.nom}</div></div></td>
      <td><span class="metier">${c.metier}</span></td>
      <td><span class="insurer"><span class="ins-dot" style="background:${c.insC}"></span>${c.assureur}</span></td>
      <td><div class="gar">${c.gar.map(g=>`<span class="g">${g}</span>`).join('')}</div></td>
      <td><b>${c.cotis}</b></td>
      <td>${st}</td>
    </tr>`;
  }).join('');
}

// ---------- Rendu : études gratuites ----------
function renderEtudes() {
  const prio = { urgent:['b-red','pip-red','Prioritaire · &lt; 48h'], normal:['b-blue','pip-blue','En traitement'], tiede:['b-gray','pip-gray','À relancer'] };
  document.getElementById('etude-cards').innerHTML = ETUDES.map(e => {
    const [bc, pc, lbl] = prio[e.prio];
    return `<div class="card"><div class="card-body">
      <div style="display:flex;align-items:center;justify-content:space-between">
        <div class="person"><div class="avatar ${e.av}">${e.ini}</div><div><div class="nm">${e.nom}</div><div class="sb">${e.metier} · ${e.ville}</div></div></div>
        <span class="badge ${bc}"><span class="pip ${pc}"></span>${lbl}</span>
      </div>
      <div style="display:flex;justify-content:space-between;margin-top:16px;padding-top:14px;border-top:1px solid var(--line);font-size:12.5px;color:var(--muted)">
        <span>📥 Reçu : ${e.recu}</span><span>⏱ ${e.delai}</span>
      </div>
      <div style="display:flex;gap:9px;margin-top:14px">
        <button class="btn btn-primary" style="flex:1">Générer l'étude</button>
        <button class="btn">Appeler</button>
      </div>
    </div></div>`;
  }).join('');
}

// ---------- Rendu : agenda ----------
function renderAgenda() {
  const col = { devis:'var(--blue)', signe:'var(--green)', etude:'var(--amber)', lead:'var(--muted-2)' };
  document.getElementById('agenda-list').innerHTML = AGENDA.map(a => `
    <div class="rdv">
      <div class="when" style="border-color:${col[a.type]}"><div class="d">${a.d}</div><div class="m">${a.m}</div><div class="h" style="color:${col[a.type]}">${a.h}</div></div>
      <div class="rdv-b"><div class="t">${a.t}</div><div class="s">${a.s}</div></div>
      <div style="margin-left:auto;display:flex;gap:8px"><button class="btn">Déplacer</button><button class="btn btn-primary">Préparer</button></div>
    </div>`).join('');
}

// ---------- Drawer (fiche prospect) ----------
const overlay = document.getElementById('overlay');
const drawer = document.getElementById('drawer');
function openDrawer(idx) {
  const p = PROSPECTS[idx]; if (!p) return;
  const s = STATUTS[p.statut];
  document.getElementById('d-avatar').className = 'avatar ' + p.av;
  document.getElementById('d-avatar').textContent = p.ini;
  document.getElementById('d-name').textContent = p.nom;
  document.getElementById('d-metier').textContent = p.metier + ' · ' + p.ville;
  document.getElementById('d-badge').innerHTML = `<span class="badge ${s.badge}"><span class="pip ${s.pip}"></span>${s.label}</span>`;
  document.getElementById('d-tel').textContent = p.tel;
  document.getElementById('d-email').textContent = p.email;
  document.getElementById('d-revenu').textContent = p.revenu + ' / an';
  document.getElementById('d-cotis').textContent = p.cotis;
  overlay.classList.add('open');
  drawer.classList.add('open');
}
function closeDrawer() { overlay.classList.remove('open'); drawer.classList.remove('open'); }
overlay.addEventListener('click', closeDrawer);
document.getElementById('drawer-close').addEventListener('click', closeDrawer);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeDrawer(); });

// ---------- Navigation entre vues ----------
function switchView(view) {
  document.querySelectorAll('.view').forEach(v => v.classList.toggle('active', v.id === view));
  document.querySelectorAll('.nav-item[data-view]').forEach(n => n.classList.toggle('active', n.dataset.view === view));
  document.querySelector('.content').scrollTo?.(0, 0);
  window.scrollTo(0, 0);
}
document.querySelectorAll('[data-view]').forEach(el => {
  el.addEventListener('click', () => switchView(el.dataset.view));
});

// ---------- Filtres chips (prospects) ----------
document.addEventListener('click', e => {
  const chip = e.target.closest('.chip');
  if (!chip) return;
  const bar = chip.closest('.toolbar');
  bar.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  chip.classList.add('active');
  const map = { 'Tous':null, 'Nouveau lead':'lead', 'Étude gratuite':'etude', 'Devis envoyé':'devis', 'RDV planifié':'rdv' };
  const key = map[chip.textContent.trim()];
  document.querySelectorAll('#prospect-rows tr').forEach(tr => {
    const p = PROSPECTS[+tr.dataset.idx];
    tr.style.display = (!key || p.statut === key) ? '' : 'none';
  });
});

// ---------- Init ----------
renderProspects();
renderKanban();
renderContracts();
renderEtudes();
renderAgenda();

// Deep-link : ?view=pipeline ouvre directement une vue
const initial = new URLSearchParams(location.search).get('view');
if (initial && document.getElementById(initial)) switchView(initial);
