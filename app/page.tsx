"use client";

import Image from 'next/image';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, Globe2, Menu, ShieldCheck, X, LockKeyhole, ChartNoAxesCombined, Landmark, Layers, Mail } from 'lucide-react';

const missions = [
  { title: 'Gestion du risque de change', tag: 'ANTICIPER. PROTÉGER. OPTIMISER.', intro: 'Transformez votre exposition aux devises en une stratégie maîtrisée.', items: [
    ['Diagnostic & audit', 'Une cartographie précise de vos flux en devises et de vos expositions nettes pour identifier vos priorités.'],
    ['Stratégie de couverture', 'Une politique adaptée à votre activité : change à terme, options et swaps, avec un accompagnement dans la négociation bancaire.'],
    ['Optimisation du résultat', 'Analyse des spreads, du timing de conversion et des possibilités de netting pour mieux piloter votre résultat de change.'],
    ['Accompagnement continu', 'Veille EUR/MAD et USD/MAD, suivi des couvertures et points réguliers avec votre direction financière.'],
  ]},
  { title: 'Trade finance & conformité', tag: 'STRUCTURER. SÉCURISER. DÉVELOPPER.', intro: 'Donnez à vos opérations internationales des fondations solides.', items: [
    ['Instruments de trade finance', 'Conseil sur les règlements internationaux, crédits documentaires import/export et remises documentaires.'],
    ['Réglementation des changes', 'Accompagnement sur la conformité de vos opérations et la mise à jour de vos procédures internes.'],
    ['Financement international', 'Structuration des financements à l’import, optimisation du besoin en fonds de roulement et négociation des lignes trade.'],
    ['Formation de vos équipes', 'Ateliers pratiques sur les instruments de couverture, les opérations documentaires et la fonction trésorerie.'],
  ]},
];
const questions = [
  ['À quelles entreprises s’adresse Evolfin ?', 'Nous accompagnons les entreprises marocaines exposées aux devises : importateurs, exportateurs, industriels, acteurs du tourisme, de la santé et des services. Le point de départ est votre activité et la nature de vos flux internationaux.'],
  ['Comment se déroule le premier échange ?', 'Nous faisons le point sur votre activité, vos devises et vos enjeux. Cet échange permet de préciser le périmètre de l’audit et de vous proposer un accompagnement adapté.'],
  ['Travaillez-vous avec notre banque actuelle ?', 'Oui. Notre rôle de conseil indépendant consiste notamment à vous accompagner dans vos échanges avec vos partenaires bancaires. Vous conservez la maîtrise de vos relations et de vos décisions.'],
  ['Comment protégez-vous nos informations ?', 'La confidentialité fait partie de notre cadre de collaboration. Un accord de confidentialité peut être établi avant le partage de vos données financières. Ne transmettez pas de documents sensibles dans le formulaire de premier contact.'],
];

function Logo() {
  return <a className="logo" href="#accueil" aria-label="Evolfin, accueil"><span className="logo-mark" aria-hidden="true"><i/><i/><i/></span>EVOLFIN<span className="logo-dot">.</span></a>;
}

export default function Home() {
  const root = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState(false);
  const [mission, setMission] = useState(0);
  const [faq, setFaq] = useState<number | null>(0);
  const [emailDraft, setEmailDraft] = useState('');

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo('.hero-image', { scale: 1.06 }, { scale: 1, duration: 2.2, ease: 'power2.out' });
        gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((element) => {
          gsap.fromTo(element, { y: 32, opacity: 0 }, { y: 0, opacity: 1, duration: .8, ease: 'power2.out', scrollTrigger: { trigger: element, start: 'top 92%', once: true } });
        });
        gsap.to('.hero-image', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      }, root);
      return () => ctx.revert();
    });
    return () => media.revert();
  }, []);

  useEffect(() => {
    function onKey(event: KeyboardEvent) { if (event.key === 'Escape') setMenu(false); }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  function prepareEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = `Bonjour Evolfin,\n\nJe souhaite échanger au sujet d’un audit de notre exposition au risque de change.\n\nNom et fonction : ${data.get('name')}\nSociété : ${data.get('company')}\nEmail : ${data.get('email')}\nTéléphone : ${data.get('phone') || 'Non renseigné'}\nVolume annuel : ${data.get('volume')}\n\nMessage : ${data.get('message') || 'Je souhaite être recontacté.'}`;
    setEmailDraft(`mailto:contact@evolfin.com?subject=${encodeURIComponent('Demande d’audit — ' + data.get('company'))}&body=${encodeURIComponent(body)}`);
  }

  return <MotionConfig reducedMotion="user"><div ref={root}>
    <a href="#contenu" className="skip-link">Aller au contenu</a>
    <header className="header">
      <div className="shell header-inner">
        <Logo/>
        <nav className="desktop-nav" aria-label="Navigation principale">
          <a href="#expertises">Nos expertises</a><a href="#difference">Pourquoi Evolfin</a><a href="#approche">Notre approche</a>
        </nav>
        <a className="nav-cta" href="#contact">Parlons de vos enjeux <ArrowUpRight size={16}/></a>
        <button className="mobile-toggle" aria-expanded={menu} aria-controls="mobile-nav" aria-label={menu ? 'Fermer le menu' : 'Ouvrir le menu'} onClick={() => setMenu(!menu)}>{menu ? <X/> : <Menu/>}</button>
      </div>
      <AnimatePresence>{menu && <motion.nav id="mobile-nav" className="mobile-nav" aria-label="Navigation mobile" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
        {[['Nos expertises', '#expertises'], ['Pourquoi Evolfin', '#difference'], ['Notre approche', '#approche'], ['Demander un audit', '#contact']].map(([label, href]) => <a key={href} href={href} onClick={() => setMenu(false)}>{label}<ArrowUpRight size={18}/></a>)}
      </motion.nav>}</AnimatePresence>
    </header>

    <main id="contenu">
      <section className="hero" id="accueil">
        <div className="hero-image"><Image src="/images/forex-world.png" alt="" fill priority sizes="100vw" quality={90}/></div>
        <div className="hero-shade"/>
        <div className="shell hero-content">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
            <p className="eyebrow"><span className="status-dot"/> CONSEIL FINANCIER INDÉPENDANT</p>
            <h1>Vos ambitions<br/>sans les aléas<br/><span>du change.</span></h1>
            <p className="hero-description">Protégez vos marges. Maîtrisez votre exposition.<br className="desktop-break"/> Avancez à l’international avec une stratégie claire.</p>
            <div className="hero-actions"><a className="button button-primary" href="#contact">Parlons de votre stratégie <ArrowUpRight size={19}/></a><a className="text-link" href="#expertises">Explorer nos expertises <ArrowDown size={16}/></a></div>
            <div className="hero-proof"><ShieldCheck size={17}/><span>Indépendant par nature. Engagé à vos côtés.</span></div>
          </motion.div>
        </div>
        <div className="hero-caption"><span className="crosshair">+</span><span>UNE VISION GLOBALE.<br/>UNE STRATÉGIE QUI VOUS RESSEMBLE.</span></div>
        <div className="shell hero-bottom"><span>VOTRE EXPOSITION. NOTRE EXPERTISE.</span><a href="#expertises">DÉCOUVRIR EVOLFIN <ArrowDown size={15}/></a><span>01 / 05</span></div>
      </section>

      <div className="mandate-strip"><div className="shell mandate-inner"><span>UN PARTENAIRE,<br/><strong>UNE VISION À 360°.</strong></span><div><ChartNoAxesCombined/>Risque de change</div><div><Globe2/>Trade finance</div><div><ShieldCheck/>Conformité</div><div><Layers/>Accompagnement</div></div></div>

      <section className="section shell" id="expertises">
        <div className="section-heading" data-reveal><p className="eyebrow"><span className="blue-line"/>01 — NOS EXPERTISES</p><div className="heading-row"><h2>Le monde évolue.<br/><span>Gardez une longueur d’avance.</span></h2><p>De la gestion des devises au financement international, nous rendons vos décisions financières plus claires.</p></div></div>
        <div className="expertise-layout" data-reveal>
          <div className="expertise-visual"><Image src="/images/forex-chart.png" alt="Graphique illustrant l’évolution des marchés de devises" fill sizes="(max-width: 800px) 100vw, 45vw"/><div className="visual-overlay"/><div className="visual-top"><span className="small-badge">L’EXPERTISE EVOLFIN</span><ArrowUpRight/></div><div className="visual-bottom"><span className="visual-number">0{mission + 1}</span><h3>Anticiper les mouvements.<br/>Éclairer vos décisions.</h3><p>Du diagnostic à l’action.</p></div></div>
          <div className="expertise-detail"><div className="tabs" role="tablist" aria-label="Nos expertises">{missions.map((item, index) => <button role="tab" aria-selected={mission === index} aria-controls="mission-panel" id={`mission-tab-${index}`} key={item.title} onClick={() => setMission(index)} className={mission === index ? 'active' : ''}>{index === 0 ? 'Risque de change' : 'Trade finance'}<ArrowUpRight size={16}/></button>)}</div>
            <AnimatePresence mode="wait"><motion.div key={mission} id="mission-panel" role="tabpanel" aria-labelledby={`mission-tab-${mission}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} transition={{ duration: .2 }}><p className="micro-label">{missions[mission].tag}</p><h3>{missions[mission].title}</h3><p className="detail-intro">{missions[mission].intro}</p><div className="service-list">{missions[mission].items.map(([title, text], index) => <details key={title} open={index === 0}><summary><span className="service-index">0{index + 1}</span>{title}<ChevronDown size={17}/></summary><p>{text}</p></details>)}</div><a className="text-link blue" href="#contact">Construisons votre stratégie <ArrowRight size={17}/></a></motion.div></AnimatePresence>
          </div>
        </div>
      </section>

      <section className="difference-section" id="difference"><div className="shell section"><div className="difference-intro" data-reveal><p className="eyebrow"><span className="blue-line"/>02 — LA DIFFÉRENCE EVOLFIN</p><h2>Du côté de vos intérêts.<br/><span>Résolument.</span></h2><p>Un cabinet indépendant, issu de la salle des marchés,<br/> au service de votre direction financière.</p></div><div className="principles" data-reveal>{[
        [Landmark, 'L’expérience du terrain', 'Nous connaissons les pratiques bancaires de l’intérieur. Une expertise concrète pour mieux négocier et décider.'],
        [ShieldCheck, 'Une indépendance totale', 'Aucun produit bancaire à vendre. Des recommandations guidées par vos enjeux et vos intérêts financiers.'],
        [ChartNoAxesCombined, 'Des actions, pas du jargon', 'Une stratégie sur mesure, des outils lisibles et un accompagnement opérationnel à chaque étape.'],
      ].map(([Icon, title, text], index) => { const Symbol = Icon as typeof Landmark; return <article key={index}><div className="principle-top"><Symbol size={25} strokeWidth={1.4}/><span>0{index+1}</span></div><h3>{String(title)}</h3><p>{String(text)}</p></article>; })}</div><div className="commitment" data-reveal><span className="status-dot"/><p>Notre engagement : <strong>de la clarté dans vos décisions, de la continuité dans votre accompagnement.</strong></p><ArrowUpRight size={22}/></div></div></section>

      <section className="section shell" id="approche"><div className="section-heading" data-reveal><p className="eyebrow"><span className="blue-line"/>03 — NOTRE APPROCHE</p><div className="heading-row"><h2>Une vision claire.<br/><span>À chaque étape.</span></h2><p>Une collaboration structurée, de la première analyse au suivi de vos opérations.</p></div></div><div className="steps" data-reveal>{[
        ['Comprendre', 'Audit d’exposition', 'Nous cartographions vos flux, vos devises et les risques liés à votre activité.'],
        ['Construire', 'Stratégie sur mesure', 'Nous définissons une politique de couverture adaptée à vos objectifs.'],
        ['Mettre en œuvre', 'Optimisation & conformité', 'Nous vous accompagnons dans vos opérations et vos échanges bancaires.'],
        ['Vous accompagner', 'Un suivi dans la durée', 'Nous suivons les marchés et faisons évoluer votre stratégie avec vous.'],
      ].map(([label, title, text], index) => <article key={title}><div className="step-line"><span>0{index+1}</span><ArrowRight size={18}/></div><p className="micro-label">{label}</p><h3>{title}</h3><p>{text}</p></article>)}</div></section>

      <section className="sectors-section"><div className="shell sectors-inner" data-reveal><div><p className="eyebrow"><span className="blue-line"/>04 — VOS ENJEUX, NOTRE TERRAIN</p><h2>Votre activité est internationale.<br/><span>Notre accompagnement aussi.</span></h2></div><div className="sector-tags">{['Import & export', 'Industrie', 'Hôtellerie & tourisme', 'Santé', 'Technologie', 'Transport & logistique', 'BTP'].map(sector => <a href="#contact" key={sector}>{sector}<ArrowUpRight size={14}/></a>)}</div></div></section>

      <section className="section shell faq-section"><div data-reveal><p className="eyebrow"><span className="blue-line"/>EN TOUTE CLARTÉ</p><h2>Vos questions.<br/><span>Nos réponses.</span></h2><a className="text-link" href="mailto:contact@evolfin.com">Échangeons ensemble <ArrowUpRight size={17}/></a></div><div className="faq-list" data-reveal>{questions.map(([question, answer], index) => <div className="faq-item" key={question}><h3><button onClick={() => setFaq(faq === index ? null : index)} aria-expanded={faq === index} aria-controls={`faq-${index}`}>{question}<span>{faq === index ? '−' : '+'}</span></button></h3><AnimatePresence initial={false}>{faq === index && <motion.div id={`faq-${index}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: .25 }}><p>{answer}</p></motion.div>}</AnimatePresence></div>)}</div></section>

      <section id="contact" className="contact-section"><div className="contact-background"><Image src="/images/forex-bull.png" alt="" fill sizes="100vw"/></div><div className="shell contact-grid"><div className="contact-copy" data-reveal><p className="eyebrow"><span className="blue-line"/>05 — PASSONS À L’ACTION</p><h2>Le bon partenaire.<br/>Au bon moment.<br/><span>Ça change tout.</span></h2><p>Faisons le point sur votre exposition aux devises et dessinons ensemble votre prochaine étape.</p><a className="contact-email" href="mailto:contact@evolfin.com">contact@evolfin.com <ArrowUpRight size={22}/></a><div className="contact-promises"><span><Check size={15}/> Échange confidentiel</span><span><Check size={15}/> Approche sur mesure</span></div></div><div className="contact-form" data-reveal><div className="form-heading"><h3>Parlons de vos enjeux.</h3><span><ArrowUpRight size={24}/></span></div><p>Quelques informations pour préparer notre échange.</p><form onSubmit={prepareEmail} onChange={() => setEmailDraft('')}><div className="form-row"><label>Nom & fonction<input name="name" autoComplete="name" placeholder="Votre nom et fonction" required maxLength={120}/></label><label>Entreprise<input name="company" autoComplete="organization" placeholder="Votre société" required maxLength={120}/></label></div><label>Email professionnel<input name="email" type="email" autoComplete="email" placeholder="vous@entreprise.com" required maxLength={160}/></label><div className="form-row"><label>Volume annuel en devises<select name="volume" required defaultValue=""><option value="" disabled>Sélectionnez une tranche</option><option>Inférieur à 30 millions MAD</option><option>Entre 30 et 50 millions MAD</option><option>Entre 50 et 100 millions MAD</option><option>Supérieur à 100 millions MAD</option></select></label><label>Téléphone <span>(facultatif)</span><input name="phone" type="tel" autoComplete="tel" placeholder="+212 …" maxLength={35}/></label></div><label>Votre besoin <span>(facultatif)</span><textarea name="message" placeholder="Parlez-nous brièvement de vos enjeux…" rows={2} maxLength={1500}/></label><button type="submit" className="button button-primary w-full justify-between">Préparer ma demande d’audit <ArrowUpRight size={18}/></button><p className="form-note"><LockKeyhole size={13}/> Votre demande sera préparée dans votre messagerie. Aucune donnée n’est envoyée depuis cette page.</p>{emailDraft && <div className="draft-result" role="status"><Check size={18}/><div><strong>Votre demande est prête.</strong><p>Ouvrez votre messagerie, puis envoyez l’email à Evolfin.</p><a href={emailDraft}>Ouvrir mon email <ArrowUpRight size={15}/></a></div></div>}</form></div></div></section>
    </main>
    <footer className="footer shell"><div className="footer-top"><Logo/><p>Une vision claire dans un monde qui change.</p><a href="#accueil" aria-label="Retour en haut"><ArrowUpRight size={21}/></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Evolfin. Tous droits réservés.</span><span>Conseil indépendant · Maroc</span><a href="mailto:contact@evolfin.com"><Mail size={13}/> Contact</a></div></footer>
  </div></MotionConfig>;
}
