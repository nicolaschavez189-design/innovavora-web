/* InnovaVora, bilingual landing page (ES / EN) */
(function () {
  "use strict";

  var I18N = {
    es: {
      "meta.title": "InnovaVora | Marketing digital para tu negocio",
      "meta.desc": "Páginas web, publicaciones automáticas en Facebook, Instagram y TikTok, Google Ads y mantención mensual. Precios claros en pesos chilenos, con IVA incluido.",
      "skip": "Saltar al contenido",
      "nav.services": "Servicios",
      "nav.process": "Proceso",
      "nav.plans": "Planes",
      "nav.audit": "Auditoría",
      "nav.cta": "Agendar",
      "hero.eyebrow": "Marketing digital · Santiago, Chile",
      "hero.h1": "Tu negocio en internet, <em>bien hecho.</em>",
      "hero.lead": "Páginas web que se ven profesionales, redes activas y publicidad que trabaja por ti. Tú te dedicas a tu negocio; nosotros, a que te encuentren.",
      "hero.cta1": "Agendar auditoría",
      "hero.cta2": "Ver planes",
      "hero.fact1": "Precios en CLP, IVA incluido",
      "hero.fact2": "Atención en español e inglés",
      "hero.fact3": "Pago 50% inicio / 50% entrega",
      "m.web": "Páginas web",
      "m.social": "Facebook e Instagram",
      "m.tiktok": "TikTok",
      "m.ads": "Google Ads",
      "m.auto": "Publicidad automatizada",
      "m.care": "Mantención web",
      "services.eyebrow": "Qué hacemos",
      "services.title": "Todo lo que tu negocio necesita para <em>verse profesional.</em>",
      "services.lead": "Puedes partir con una página web o sumar redes, publicidad y mantención. Nos adaptamos a lo que tu negocio necesita hoy, sin venderte cosas que no vas a usar.",
      "s1.t": "Página web",
      "s1.d": "Una web clara, rápida y pensada para celulares. Presenta tu negocio, resuelve dudas y recibe contactos.",
      "s2.t": "Facebook e Instagram",
      "s2.d": "Publicaciones y contenido para que tu negocio se vea activo y cercano, aunque no tengas tiempo de estar publicando.",
      "s3.t": "TikTok",
      "s3.d": "Videos cortos con buen gusto para que nuevas personas te descubran y conozcan lo que haces.",
      "s4.t": "Google Ads",
      "s4.d": "Campañas para aparecer cuando alguien busca lo que vendes, con seguimiento claro de los resultados.",
      "s5.t": "Publicidad automatizada",
      "s5.d": "Programamos tus publicaciones y gestionamos tus anuncios cada mes. Tú recibes un informe simple de lo que pasó.",
      "s6.t": "Mantención web",
      "s6.d": "Actualizaciones, respaldos y cambios de contenido para que tu página siga rápida, segura y funcionando.",
      "process.eyebrow": "Cómo trabajamos",
      "process.title": "Simple para ti, <em>de principio a fin.</em>",
      "process.lead": "Sin palabras raras ni reuniones eternas. Cuatro pasos claros y tu negocio en marcha.",
      "p1.t": "Hablamos",
      "p1.d": "Nos cuentas qué haces, a quién quieres llegar y qué necesitas. Por WhatsApp o una llamada corta.",
      "p2.t": "Propuesta clara",
      "p2.d": "Te decimos qué plan te conviene, qué incluye y cuánto cuesta. Sin letra chica.",
      "p3.t": "Lo hacemos",
      "p3.d": "Diseñamos tu web, preparamos tus perfiles y campañas. Ves avances y apruebas antes de publicar.",
      "p4.t": "Acompañamos",
      "p4.d": "Publicamos, medimos y te enviamos un resumen mensual simple de lo que pasó y lo que viene.",
      "plans.eyebrow": "Planes",
      "plans.title": "Elige tu <em>punto de partida.</em>",
      "plans.lead": "Precios por proyecto, pago único en pesos chilenos con IVA incluido. Pagas 50% al inicio y 50% al entregar.",
      "plan.badge": "Nuestra recomendación",
      "plan.cta": "Quiero este plan",
      "plan.once": "Pago único · IVA incluido",
      "plan.esencial.name": "Esencial",
      "plan.esencial.for": "Para dar el primer paso y tener presencia online.",
      "plan.esencial.old": "$100.000",
      "plan.esencial.now": "$80.000",
      "plan.esencial.save": "Ahorras $20.000",
      "plan.esencial.f1": "Web de 1 página con hasta 5 secciones",
      "plan.esencial.f2": "Dominio propio incluido el primer año",
      "plan.esencial.f3": "Botón de WhatsApp",
      "plan.esencial.f4": "Formulario de contacto",
      "plan.esencial.f5": "Ubicación con Google Maps",
      "plan.esencial.f6": "1 ronda de cambios",
      "plan.esencial.f7": "1 mes de mantención incluido",
      "plan.crecimiento.name": "Crecimiento",
      "plan.crecimiento.for": "Para negocios que quieren una web más completa y empezar a vender en serio.",
      "plan.crecimiento.old": "$180.000",
      "plan.crecimiento.now": "$130.000",
      "plan.crecimiento.save": "Ahorras $50.000",
      "plan.crecimiento.f1": "Todo lo del plan Esencial",
      "plan.crecimiento.f2": "Sitio de hasta 4 páginas o catálogo",
      "plan.crecimiento.f3": "Textos de venta para tu web",
      "plan.crecimiento.f4": "Formulario de cotización o agenda",
      "plan.crecimiento.f5": "SEO básico para aparecer en Google",
      "plan.crecimiento.f6": "Ficha de Google de tu negocio",
      "plan.crecimiento.f7": "Estadísticas de visitas",
      "plan.crecimiento.f8": "2 rondas de cambios",
      "plan.crecimiento.f9": "2 meses de mantención incluidos",
      "plan.impulso.name": "Impulso",
      "plan.impulso.for": "Para negocios listos para atraer más clientes con web, redes y publicidad.",
      "plan.impulso.old": "$200.000",
      "plan.impulso.now": "$180.000",
      "plan.impulso.save": "Ahorras $20.000",
      "plan.impulso.f1": "Todo lo del plan Crecimiento",
      "plan.impulso.f2": "Sitio de hasta 6 páginas",
      "plan.impulso.f3": "Primera campaña de Google Ads configurada",
      "plan.impulso.f4": "Perfiles de Instagram, Facebook y TikTok configurados",
      "plan.impulso.f5": "Calendario de contenidos del primer mes",
      "plan.impulso.f6": "Atención prioritaria",
      "plan.impulso.f7": "3 meses de mantención incluidos",
      "plan.impulso.note": "El presupuesto de anuncios de Google Ads se paga aparte a la plataforma.",
      "plans.fine1": "Precios en pesos chilenos (CLP) con IVA incluido.",
      "plans.fine2": "50% al inicio y 50% al entregar.",
      "plans.fine3": "Dominio propio incluido el primer año en todos los planes.",
      "monthly.eyebrow": "Servicio mensual",
      "monthly.title": "Publicidad automatizada <em>+ mantención.</em>",
      "monthly.lead": "Tu presencia digital activa cada mes, sin que tengas que estar publicando ni revisando anuncios.",
      "monthly.f1": "Publicaciones programadas en Facebook, Instagram y TikTok",
      "monthly.f2": "Gestión de campañas en Google Ads",
      "monthly.f3": "Mantención de tu página web",
      "monthly.f4": "Informe mensual simple y claro",
      "monthly.fine": "No incluye el presupuesto de anuncios, que se paga aparte a las plataformas. No garantiza ventas ni cantidad de seguidores.",
      "monthly.label": "Plan mensual",
      "monthly.per": "/mes",
      "monthly.note": "IVA incluido · Se paga mes a mes",
      "monthly.cta": "Quiero este servicio",
      "audit.eyebrow": "Auditoría inicial",
      "audit.title": "Conversemos y revisemos <em>tu negocio.</em>",
      "audit.lead": "Revisamos cómo te encuentran hoy en Google y en redes, y te decimos con claridad por dónde empezar. El día y la hora los acordamos por WhatsApp, según tu semana.",
      "audit.s1": "Escríbenos por WhatsApp",
      "audit.s2": "Acordamos día y hora",
      "audit.s3": "Revisamos tu presencia digital",
      "audit.cta": "Agendar por WhatsApp",
      "audit.hint": "Se abre WhatsApp con el mensaje listo. Solo tienes que enviarlo.",
      "contact.eyebrow": "Contacto",
      "contact.title": "Cuéntanos de tu negocio y te decimos <em>por dónde empezar.</em>",
      "contact.lead": "Atendemos en español e inglés. Escríbenos por WhatsApp o correo y te respondemos a la brevedad.",
      "contact.wa": "WhatsApp",
      "contact.mail": "Correo",
      "contact.loc": "Ubicación",
      "footer.rights": "© 2026 InnovaVora. Todos los derechos reservados.",
      "footer.note": "Santiago, Chile · Atención en español e inglés",
      "wa.float": "Escríbenos por WhatsApp"
    },
    en: {
      "meta.title": "InnovaVora | Digital marketing for your business",
      "meta.desc": "Websites, scheduled posts on Facebook, Instagram and TikTok, Google Ads and monthly maintenance. Clear prices in Chilean pesos, VAT included.",
      "skip": "Skip to content",
      "nav.services": "Services",
      "nav.process": "Process",
      "nav.plans": "Plans",
      "nav.audit": "Audit",
      "nav.cta": "Book a call",
      "hero.eyebrow": "Digital marketing · Santiago, Chile",
      "hero.h1": "Your business online, <em>done right.</em>",
      "hero.lead": "Websites that look professional, active social media and advertising that works for you. You run your business; we make sure people find you.",
      "hero.cta1": "Book an audit",
      "hero.cta2": "See plans",
      "hero.fact1": "Prices in CLP, VAT included",
      "hero.fact2": "Service in Spanish and English",
      "hero.fact3": "50% upfront / 50% on delivery",
      "m.web": "Websites",
      "m.social": "Facebook & Instagram",
      "m.tiktok": "TikTok",
      "m.ads": "Google Ads",
      "m.auto": "Automated advertising",
      "m.care": "Website maintenance",
      "services.eyebrow": "What we do",
      "services.title": "Everything your business needs to <em>look professional.</em>",
      "services.lead": "Start with a website, or add social media, advertising and maintenance. We adapt to what your business needs today, without selling you things you won't use.",
      "s1.t": "Website",
      "s1.d": "A clear, fast website built for phones. It presents your business, answers questions and brings you enquiries.",
      "s2.t": "Facebook & Instagram",
      "s2.d": "Posts and content so your business looks active and approachable, even when you have no time to post.",
      "s3.t": "TikTok",
      "s3.d": "Short, well-crafted videos that help new people discover you and see what you do.",
      "s4.t": "Google Ads",
      "s4.d": "Campaigns so you show up when someone searches for what you sell, with clear tracking of results.",
      "s5.t": "Automated advertising",
      "s5.d": "We schedule your posts and manage your ads every month. You get a simple report of what happened.",
      "s6.t": "Website maintenance",
      "s6.d": "Updates, backups and content changes so your site stays fast, safe and running.",
      "process.eyebrow": "How we work",
      "process.title": "Simple for you, <em>from start to finish.</em>",
      "process.lead": "No jargon and no endless meetings. Four clear steps and your business is up and running.",
      "p1.t": "We talk",
      "p1.d": "You tell us what you do, who you want to reach and what you need. Over WhatsApp or a short call.",
      "p2.t": "Clear proposal",
      "p2.d": "We tell you which plan fits, what it includes and what it costs. No fine print.",
      "p3.t": "We build it",
      "p3.d": "We design your site and set up your profiles and campaigns. You see progress and approve before anything goes live.",
      "p4.t": "We stay with you",
      "p4.d": "We publish, measure and send you a simple monthly summary of what happened and what's next.",
      "plans.eyebrow": "Plans",
      "plans.title": "Choose your <em>starting point.</em>",
      "plans.lead": "Project-based prices, one-time payment in Chilean pesos with VAT included. Pay 50% upfront and 50% on delivery.",
      "plan.badge": "Our recommendation",
      "plan.cta": "I want this plan",
      "plan.once": "One-time payment · VAT included",
      "plan.esencial.name": "Esencial",
      "plan.esencial.for": "To take the first step and get online.",
      "plan.esencial.old": "$100,000",
      "plan.esencial.now": "$80,000",
      "plan.esencial.save": "You save $20,000",
      "plan.esencial.f1": "1-page website with up to 5 sections",
      "plan.esencial.f2": "Own domain included for the first year",
      "plan.esencial.f3": "WhatsApp button",
      "plan.esencial.f4": "Contact form",
      "plan.esencial.f5": "Google Maps location",
      "plan.esencial.f6": "1 round of changes",
      "plan.esencial.f7": "1 month of maintenance included",
      "plan.crecimiento.name": "Crecimiento",
      "plan.crecimiento.for": "For businesses that want a fuller website and to start selling seriously.",
      "plan.crecimiento.old": "$180,000",
      "plan.crecimiento.now": "$130,000",
      "plan.crecimiento.save": "You save $50,000",
      "plan.crecimiento.f1": "Everything in the Esencial plan",
      "plan.crecimiento.f2": "Up to 4 pages or a product catalogue",
      "plan.crecimiento.f3": "Sales copy for your website",
      "plan.crecimiento.f4": "Quote or booking form",
      "plan.crecimiento.f5": "Basic SEO to show up on Google",
      "plan.crecimiento.f6": "Google Business Profile for your business",
      "plan.crecimiento.f7": "Visitor statistics",
      "plan.crecimiento.f8": "2 rounds of changes",
      "plan.crecimiento.f9": "2 months of maintenance included",
      "plan.impulso.name": "Impulso",
      "plan.impulso.for": "For businesses ready to attract more customers with a website, social media and advertising.",
      "plan.impulso.old": "$200,000",
      "plan.impulso.now": "$180,000",
      "plan.impulso.save": "You save $20,000",
      "plan.impulso.f1": "Everything in the Crecimiento plan",
      "plan.impulso.f2": "Up to 6 pages",
      "plan.impulso.f3": "First Google Ads campaign set up",
      "plan.impulso.f4": "Instagram, Facebook and TikTok profiles set up",
      "plan.impulso.f5": "First-month content calendar",
      "plan.impulso.f6": "Priority support",
      "plan.impulso.f7": "3 months of maintenance included",
      "plan.impulso.note": "The Google Ads budget is paid separately to the platform.",
      "plans.fine1": "Prices in Chilean pesos (CLP), VAT included.",
      "plans.fine2": "50% upfront and 50% on delivery.",
      "plans.fine3": "Own domain included for the first year in every plan.",
      "monthly.eyebrow": "Monthly service",
      "monthly.title": "Automated advertising <em>+ maintenance.</em>",
      "monthly.lead": "Your digital presence stays active every month, without you having to post or check ads.",
      "monthly.f1": "Scheduled posts on Facebook, Instagram and TikTok",
      "monthly.f2": "Google Ads campaign management",
      "monthly.f3": "Maintenance of your website",
      "monthly.f4": "A simple, clear monthly report",
      "monthly.fine": "Does not include the ad budget, which is paid separately to the platforms. Does not guarantee sales or follower counts.",
      "monthly.label": "Monthly plan",
      "monthly.per": "/month",
      "monthly.note": "VAT included · Billed month by month",
      "monthly.cta": "I want this service",
      "audit.eyebrow": "Initial audit",
      "audit.title": "Let's talk and review <em>your business.</em>",
      "audit.lead": "We review how people find you today on Google and social media, and tell you clearly where to start. We agree on the day and time over WhatsApp, around your week.",
      "audit.s1": "Message us on WhatsApp",
      "audit.s2": "We agree on a day and time",
      "audit.s3": "We review your digital presence",
      "audit.cta": "Book on WhatsApp",
      "audit.hint": "WhatsApp opens with the message ready. You just send it.",
      "contact.eyebrow": "Contact",
      "contact.title": "Tell us about your business and we'll tell you <em>where to start.</em>",
      "contact.lead": "We serve clients in Spanish and English. Write to us on WhatsApp or by email and we'll get back to you shortly.",
      "contact.wa": "WhatsApp",
      "contact.mail": "Email",
      "contact.loc": "Location",
      "footer.rights": "© 2026 InnovaVora. All rights reserved.",
      "footer.note": "Santiago, Chile · Service in Spanish and English",
      "wa.float": "Message us on WhatsApp"
    }
  };

  var WA = {
    es: {
      nav: "Hola Nicolás, vengo desde la web de InnovaVora. Quiero agendar una auditoría para mi negocio.",
      hero: "Hola Nicolás, vengo desde la web de InnovaVora. Quiero agendar una auditoría para mi negocio.",
      audit: "Hola Nicolás, quiero agendar una auditoría en InnovaVora. ¿Qué día y hora te acomoda?",
      esencial: "Hola Nicolás, me interesa el plan Esencial ($80.000) de InnovaVora. ¿Me cuentas cómo seguimos?",
      crecimiento: "Hola Nicolás, me interesa el plan Crecimiento ($130.000) de InnovaVora. ¿Me cuentas cómo seguimos?",
      impulso: "Hola Nicolás, me interesa el plan Impulso ($180.000) de InnovaVora. ¿Me cuentas cómo seguimos?",
      mensual: "Hola Nicolás, me interesa el servicio mensual de publicidad automatizada + mantención ($50.000/mes) de InnovaVora.",
      float: "Hola Nicolás, vengo desde la web de InnovaVora y tengo una consulta.",
      contact: "Hola Nicolás, vengo desde la web de InnovaVora y tengo una consulta."
    },
    en: {
      nav: "Hi Nicolás, I'm coming from the InnovaVora website. I'd like to book an audit for my business.",
      hero: "Hi Nicolás, I'm coming from the InnovaVora website. I'd like to book an audit for my business.",
      audit: "Hi Nicolás, I'd like to book an audit at InnovaVora. What day and time works for you?",
      esencial: "Hi Nicolás, I'm interested in the Esencial plan ($80,000 CLP) from InnovaVora. How do we get started?",
      crecimiento: "Hi Nicolás, I'm interested in the Crecimiento plan ($130,000 CLP) from InnovaVora. How do we get started?",
      impulso: "Hi Nicolás, I'm interested in the Impulso plan ($180,000 CLP) from InnovaVora. How do we get started?",
      mensual: "Hi Nicolás, I'm interested in the monthly automated advertising + maintenance service ($50,000 CLP/month) from InnovaVora.",
      float: "Hi Nicolás, I'm coming from the InnovaVora website and I have a question.",
      contact: "Hi Nicolás, I'm coming from the InnovaVora website and I have a question."
    }
  };

  var PHONE = "56982754409";
  var current = "es";

  function waLink(key, lang) {
    var msg = (WA[lang] && WA[lang][key]) || WA[lang].contact;
    return "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(msg);
  }

  function setMeta(attr, name, value) {
    var el = document.querySelector('meta[' + attr + '="' + name + '"]');
    if (el) el.setAttribute("content", value);
  }

  function applyLang(lang) {
    if (!I18N[lang]) lang = "es";
    current = lang;
    var dict = I18N[lang];

    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key] != null) el.innerHTML = dict[key];
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-aria");
      if (dict[key] != null) el.setAttribute("aria-label", dict[key]);
    });
    document.querySelectorAll("[data-wa]").forEach(function (a) {
      a.href = waLink(a.getAttribute("data-wa"), lang);
    });
    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      var active = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    document.title = dict["meta.title"];
    setMeta("name", "description", dict["meta.desc"]);
    setMeta("property", "og:title", dict["meta.title"]);
    setMeta("property", "og:description", dict["meta.desc"]);
    setMeta("property", "og:locale", lang === "en" ? "en_US" : "es_CL");

    try { localStorage.setItem("iv_lang", lang); } catch (e) {}
  }

  // language buttons
  document.querySelectorAll("[data-lang]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLang(btn.getAttribute("data-lang"));
    });
  });

  // initial language: saved choice, else browser language (Spanish by default)
  var saved = null;
  try { saved = localStorage.getItem("iv_lang"); } catch (e) {}
  var qs = "";
  try { qs = new URLSearchParams(window.location.search).get("lang") || ""; } catch (e) {}
  var initial = (qs === "en" || qs === "es") ? qs : (saved || ((navigator.language || "es").toLowerCase().indexOf("en") === 0 ? "en" : "es"));
  applyLang(initial);

  // nav background on scroll
  var nav = document.getElementById("nav");
  function onScroll() {
    if (!nav) return;
    nav.classList.toggle("scrolled", window.scrollY > 24);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // scroll reveal
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -36px 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  // 3D interactions for pointer devices
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (fine && !reduced) {
    var hero = document.getElementById("inicio");
    var inner = document.getElementById("stageInner");
    if (hero && inner) {
      hero.addEventListener("pointermove", function (e) {
        var r = hero.getBoundingClientRect();
        var nx = ((e.clientX - r.left) / r.width) * 2 - 1;
        var ny = ((e.clientY - r.top) / r.height) * 2 - 1;
        inner.style.setProperty("--ry", (nx * 11).toFixed(2) + "deg");
        inner.style.setProperty("--rx", (-6 - ny * 7).toFixed(2) + "deg");
      });
      hero.addEventListener("pointerleave", function () {
        inner.style.setProperty("--ry", "0deg");
        inner.style.setProperty("--rx", "-6deg");
      });
    }

    document.querySelectorAll(".card").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = "perspective(900px) rotateX(" + (-py * 5).toFixed(2) + "deg) rotateY(" + (px * 6).toFixed(2) + "deg) translateY(-6px)";
      });
      card.addEventListener("pointerleave", function () {
        card.style.transform = "";
      });
    });
  }
})();
