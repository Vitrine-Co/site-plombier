/* Rémi Cabanel, plombier à Castres */

/* ------------------------------------------------------------------
   CLÉ WEB3FORMS : à remplacer pour mettre le formulaire en service.
   1. Créer une clé gratuite sur https://web3forms.com avec l'adresse
      qui doit recevoir les demandes.
   2. La coller ci-dessous à la place de VOTRE_CLE_WEB3FORMS.
   Tant que ce texte est en place, le site n'envoie rien lui-même :
   deux boutons préparent l'e-mail ou le SMS dans la messagerie du
   visiteur. Dès que la clé est collée, un seul bouton « Envoyer la
   demande » apparaît et l'envoi passe par Web3Forms.
   ------------------------------------------------------------------ */
const CLE_WEB3FORMS = 'VOTRE_CLE_WEB3FORMS';

(() => {
  'use strict';
  const N = '\u00a0';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calme = matchMedia('(prefers-reduced-motion: reduce)');

  /* ---- Horaires et statut, à l'heure de Castres ---- */
  const HORAIRES = { semaine: [[480, 720], [810, 1110]], samedi: [[540, 720]], ferme: [] };
  const paris = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Paris', year: 'numeric', month: 'numeric', day: 'numeric',
    hour: 'numeric', minute: 'numeric', hourCycle: 'h23'
  });
  const heure = m => `${Math.floor(m / 60)}${N}h${m % 60 ? N + String(m % 60).padStart(2, '0') : ''}`;

  function paques(a) {
    const g = a % 19, c = Math.floor(a / 100), h = (c - Math.floor(c / 4) - Math.floor((8 * c + 13) / 25) + 19 * g + 15) % 30;
    const i = h - Math.floor(h / 28) * (1 - Math.floor(29 / (h + 1)) * Math.floor((21 - g) / 11));
    const j = (a + Math.floor(a / 4) + i + 2 - c + Math.floor(c / 4)) % 7, l = i - j;
    const mois = 3 + Math.floor((l + 40) / 44);
    return Date.UTC(a, mois - 1, l + 28 - 31 * Math.floor(mois / 4));
  }
  // Les dates sont manipulées en jours UTC : pas d'effet du changement d'heure.
  function typeDeJour(t) {
    const d = new Date(t), cle = `${d.getUTCDate()}/${d.getUTCMonth() + 1}`;
    const ecart = Math.round((t - paques(d.getUTCFullYear())) / 864e5);
    if (['1/1', '1/5', '8/5', '14/7', '15/8', '1/11', '11/11', '25/12'].includes(cle) || [1, 39, 50].includes(ecart)) return 'ferme';
    return d.getUTCDay() === 0 ? 'ferme' : d.getUTCDay() === 6 ? 'samedi' : 'semaine';
  }
  function statut() {
    const p = Object.fromEntries(paris.formatToParts(new Date()).map(x => [x.type, +x.value]));
    const jour = Date.UTC(p.year, p.month - 1, p.day), min = p.hour * 60 + p.minute, type = typeDeJour(jour);
    const plage = HORAIRES[type].find(([a, b]) => min >= a && min < b);
    if (plage) return { type, ouvert: true, texte: `Ouvert jusqu’à ${heure(plage[1])}` };
    if (type === 'semaine' && min >= 720 && min < 810) return { type, texte: `Pause jusqu’à ${heure(810)}, sauf pour les fuites` };
    if (min >= 420 && min < 1260) return { type, texte: `Fermé, sauf pour les fuites jusqu’à ${heure(1260)}` };
    return { type, texte: `Fermé, je décroche pour les fuites à ${heure(420)}` };
  }
  function afficherStatut() {
    const s = statut();
    $$('[data-statut]').forEach(el => {
      if (el.dataset.lu === s.texte) return;
      el.dataset.lu = s.texte;
      const carre = document.createElement('span');
      carre.className = 'pastille' + (s.ouvert ? ' ouverte' : '');
      el.replaceChildren(carre, document.createTextNode(s.texte));
    });
    $$('[data-jours]').forEach(l => l.classList.toggle('jour', l.dataset.jours === s.type));
  }
  if ($('[data-statut]')) {
    afficherStatut();
    setInterval(afficherStatut, 60000);
    document.addEventListener('visibilitychange', () => document.hidden || afficherStatut());
  }

  /* ---- Menu : un bouton, un panneau ---- */
  const btnMenu = $('.btn-menu'), menu = $('#menu');
  if (btnMenu && menu) {
    const reste = $$('main, .pied');
    const basculer = (ouvert, rendreFocus) => {
      menu.hidden = !ouvert;
      btnMenu.setAttribute('aria-expanded', ouvert);
      $('.btn-menu-mot', btnMenu).textContent = ouvert ? 'Fermer' : 'Menu';
      document.documentElement.classList.toggle('menu-ouvert', ouvert);
      reste.forEach(e => { e.inert = ouvert; });
      if (rendreFocus) btnMenu.focus({ preventScroll: true });
    };
    btnMenu.addEventListener('click', () => basculer(menu.hidden));
    menu.addEventListener('click', e => { if (e.target.closest('a')) basculer(false); });
    document.addEventListener('click', e => { if (!menu.hidden && !e.target.closest('.menu, .btn-menu')) basculer(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { e.stopImmediatePropagation(); basculer(false, true); } });
    // Changement de disposition : le bouton peut disparaître.
    ['(min-width: 600px)', '(min-width: 1100px)'].forEach(q => matchMedia(q).addEventListener('change', () => basculer(false)));
  }

  /* ---- Avis : trois visibles sur petit écran ---- */
  const voir = $('.voir-avis');
  if (voir) voir.addEventListener('click', () => {
    $('.avis-suite').classList.add('tout');
    voir.setAttribute('aria-expanded', 'true');
    voir.hidden = true;
    $('.avis-plus').focus({ preventScroll: true });
  });

  /* ---- Téléphone : les compléments sont repliés ; ordinateur : toujours ouverts ---- */
  const etroit = matchMedia('(max-width: 599px)'), replis = $$('.repli, .plus');
  const replier = () => replis.forEach(d => {
    d.open = !etroit.matches;
    $('summary', d).tabIndex = etroit.matches ? 0 : -1;
  });
  replier();
  etroit.addEventListener('change', replier);
  document.addEventListener('click', e => { if (e.target.closest('a[href="#majorations"]')) $('#majorations').open = true; });
  if (location.hash === '#majorations' && $('#majorations')) $('#majorations').open = true;

  /* ---- La phrase : « J'ai une fuite sous l'évier à Castres » donne le prix, le délai et le geste ---- */
  const phrase = $('#phrase'), choisi = { nature: '', commune: '' };
  if (phrase) {
    const panne = $('#ma-panne'), commune = $('#ma-commune'), hero = $('.hero');
    const dire = () => {
      const c = commune.selectedOptions[0], loin = 'loin' in c.dataset, id = 'p-' + panne.value;
      [panne, commune].forEach(s => { s.previousElementSibling.textContent = s.selectedOptions[0].textContent; });
      $$('.fiche').forEach(f => f.classList.toggle('montree', f.id === id));
      // Au-delà de 15 km de Castres : 10 € de plus, sur le déplacement comme sur les forfaits.
      $$('[data-pres]', hero).forEach(p => { p.textContent = loin ? p.dataset.loin : p.dataset.pres; });
      $$('[data-delai-note]').forEach(n => {
        n.textContent = c.value ? `environ pour arriver, de 7${N}h à 21${N}h, 7${N}jours sur${N}7` : 'pour savoir en combien de temps je peux être là, et le prix du déplacement';
        n.previousElementSibling.textContent = c.value ? c.dataset.delai : 'Appelez';
      });
      $$('[data-panne]').forEach(b => b.setAttribute('aria-pressed', b.dataset.panne === panne.value));
      $('#vers-devis').dataset.nature = document.getElementById(id).dataset.natureFiche;
      choisi.commune = c.value;
    };
    const choisir = () => { dire(); choisi.nature = $('#vers-devis').dataset.nature; $('.barre-devis').dataset.nature = choisi.nature; };
    phrase.addEventListener('change', choisir);
    phrase.addEventListener('submit', e => e.preventDefault());
    $$('[data-panne]').forEach(b => b.addEventListener('click', () => {
      panne.value = b.dataset.panne;
      choisir();
      // La réponse est au-dessus : on y remonte si elle est sortie de l'écran.
      if (phrase.getBoundingClientRect().top < $('.entete').offsetHeight) phrase.scrollIntoView({ block: 'start', behavior: calme.matches ? 'instant' : 'smooth' });
    }));
    dire();
  }

  /* ---- Formulaire ---- */
  const form = $('#formulaire');
  if (!form) return;
  const retour = $('#retour'), champs = form.elements;
  const [bouton, boutonSms] = $$('.envoyer', form);
  const enLigne = CLE_WEB3FORMS !== 'VOTRE_CLE' + '_WEB3FORMS';
  form.noValidate = true;
  if (enLigne) {
    $('#mode').hidden = true;
    boutonSms.remove();
    bouton.textContent = 'Envoyer la demande';
  } else {
    // Le SMS n'est proposé que là où il peut partir : téléphone ou tablette.
    const tactile = matchMedia('(pointer: coarse)');
    const proposerSms = () => { boutonSms.hidden = $('.mode-sms').hidden = !tactile.matches; };
    proposerSms();
    tactile.addEventListener('change', proposerSms);
  }

  // Un lien « devis » reprend la panne et la commune déjà choisies.
  document.addEventListener('click', e => {
    const l = e.target.closest('[data-nature]');
    if (!l) return;
    champs.nature.value = l.dataset.nature;
    if (choisi.nature && choisi.commune && !champs.commune.value) champs.commune.value = choisi.commune;
    if (champs.nature.closest('.faux')) verifier(champs.nature);
  });

  const REGLES = {
    nom: c => c.value.trim().length > 1,
    telephone: c => /^(?:(?:\+|00)33|0)[1-9]\d{8}$/.test(c.value.replace(/\(0\)/, '').replace(/[\s.\-/()]/g, '')),
    commune: c => c.value.trim().length > 1,
    nature: c => c.value !== '',
    consentement: c => c.checked
  };
  const INCOMPLET = $('#e-telephone').textContent;
  function verifier(c) {
    if (!REGLES[c.name]) return true;
    const ok = REGLES[c.name](c);
    const message = $('#e-' + c.name);
    if (c.name === 'telephone' && !ok) message.textContent = c.value.trim() ? INCOMPLET : 'Il me faut un numéro pour vous rappeler.';
    message.hidden = ok;
    c.closest('.champ').classList.toggle('faux', !ok);
    if (ok) c.removeAttribute('aria-invalid'); else c.setAttribute('aria-invalid', 'true');
    return ok;
  }
  const revoir = e => { if (e.target.getAttribute('aria-invalid')) verifier(e.target); };
  form.addEventListener('input', revoir);
  form.addEventListener('change', revoir);

  const saisie = () => ({
    nom: champs.nom.value.trim(), telephone: champs.telephone.value.trim(), commune: champs.commune.value.trim(),
    nature: champs.nature.value, message: champs.message.value.trim()
  });
  const objet = s => `Demande depuis le site : ${s.nature}, ${s.commune}`;
  const lien = (href, texte) => { const a = document.createElement('a'); a.href = href; a.textContent = texte; return a; };
  const TEL = `05${N}36${N}49${N}27${N}14`;
  const appel = () => lien('tel:+33536492714', TEL);
  const corps = s => `Nom : ${s.nom}\r\nTéléphone : ${s.telephone}\r\nCommune : ${s.commune}\r\nNature : ${s.nature}` + (s.message ? `\r\n\r\n${s.message.replace(/\r?\n/g, '\r\n')}` : '');
  const courriel = (s, texte) => lien('mailto:contact@cabanel-plombier.fr?subject=' + encodeURIComponent(objet(s)) + '&body=' + encodeURIComponent(corps(s)), texte);
  // « ?&body= » est la forme comprise à la fois par iOS et par Android.
  const sms = s => lien('sms:+33639984163?&body=' + encodeURIComponent(corps(s).replace(/\r/g, '')), 'SMS');

  function preparer(s, parSms) {
    (parSms ? sms(s) : courriel(s, 'e-mail')).click();
    const p = document.createElement('p'), b = document.createElement('b');
    p.className = 'pret';
    b.textContent = 'Votre messagerie s’ouvre avec le message prêt. Il ne part que si vous l’envoyez.';
    p.append(b, ` Rien ne s’est ouvert${N}? Appelez le `, appel(), ' ou écrivez à contact@cabanel-plombier.fr. Votre texte est toujours là.');
    retour.replaceChildren(p);
    p.scrollIntoView({ block: 'nearest', behavior: calme.matches ? 'instant' : 'smooth' });
  }

  function echec(s, titre, suite) {
    const p = document.createElement('p'), b = document.createElement('b');
    p.className = 'echec';
    b.textContent = titre;
    p.append(b, ` ${suite} Appelez le `, appel(), ' ou ', courriel(s, 'envoyez votre texte par e-mail'), '.');
    retour.replaceChildren(p);
    p.scrollIntoView({ block: 'center', behavior: calme.matches ? 'instant' : 'smooth' });
  }
  function succes(s) {
    const d = document.createElement('div'), h = document.createElement('h3'), p = document.createElement('p');
    d.className = 'recu';
    h.textContent = 'C’est bien arrivé';
    p.append(`Merci ${s.nom}. Je vous rappelle au ${s.telephone.replace(/\s+/g, N)}, dans la journée ou le matin ouvré suivant. Si ça se met à couler entre-temps, appelez le `, appel(), '.');
    d.append(h, p);
    form.hidden = true;
    retour.replaceChildren(d);
    retour.focus({ preventScroll: true });
    d.scrollIntoView({ block: 'center', behavior: calme.matches ? 'instant' : 'smooth' });
  }

  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (bouton.disabled) return;
    retour.replaceChildren();
    const faux = Object.keys(REGLES).filter(n => !verifier(champs[n]));
    if (faux.length) { champs[faux[0]].focus(); return; }
    const s = saisie();
    if (!enLigne) {
      preparer(s, e.submitter === boutonSms);
      return;
    }
    bouton.disabled = true;
    bouton.textContent = 'Envoi en cours…';
    try {
      const r = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        signal: AbortSignal.timeout(15000),
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: CLE_WEB3FORMS, subject: objet(s), from_name: 'Site Rémi Cabanel',
          ...s, consentement: 'oui', botcheck: champs.botcheck.checked
        })
      });
      const rep = await r.json();
      if (!r.ok || rep.success !== true) throw new Error('refus');
      succes(s);
    } catch {
      echec(s, 'L’envoi n’a pas abouti.', 'Votre texte est toujours là.');
    } finally {
      bouton.disabled = false;
      bouton.textContent = 'Envoyer la demande';
    }
  });
})();
