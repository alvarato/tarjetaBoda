/**
 * Invitación de Boda — 11.09.2027
 * Flujo interactivo: Sobre cerrado -> Sobre abierto -> Detalles -> RSVP -> ¡Gracias!
 */

(() => {
  /**
   * Configuración de Web3Forms (https://web3forms.com/)
   * 1. Crea tu Access Key gratuita en web3forms.com indicando tu email.
   * 2. Reemplaza 'PEGA_AQUI_TU_ACCESS_KEY' por tu clave real.
   * Mientras siga el texto de ejemplo, funcionará en modo prueba local (consola + localStorage).
   */
  const WEB3FORMS_CONFIG = {
    endpoint: 'https://api.web3forms.com/submit',
    accessKey: 'b6a05bfe-c57c-45f2-a502-2267672b591b',
    subject: '[BODA 2027 RSVP] Confirmación de asistencia',
    fromName: 'Invitación Boda 11.09.2027',
  };

  // Clave persistente en el dispositivo del invitado para recordar que ya envió su confirmación
  const RSVP_STORAGE_KEY = 'boda_2027_info_enviada';
  // Fecha objetivo de la boda (11 de septiembre de 2027, hora de España CEST UTC+2)
  const WEDDING_DATE_MS = new Date('2027-09-11T00:00:00+02:00').getTime();

  // Traducciones completas: Español (?lang=es), Inglés (?lang=en) y Ruso (?lang=ru)
  const TRANSLATIONS = {
    es: {
      pageTitle: '¡Nos casamos! — 11.09.2027',
      openMe: '¡Ábreme!',
      weAreMarried: '¡Nos casamos!',
      envelopeAriaClosed: 'Abrir sobre de invitación',
      envelopeAriaOpen: 'Sobre abierto, pulsa para ver más información',
      galleryOpenAria: 'Ver las 16 fotos en grande',
      galleryCloseAria: 'Cerrar galería',
      galleryPrevAria: 'Foto anterior',
      galleryNextAria: 'Foto siguiente',
      moreInfoCta: 'Haz clic aquí para más información',
      detailsMessage:
        'Con mucha ilusión os adelantamos nuestra boda. Más adelante os enviaremos todos los detalles y el programa completo. ¡Apuntad la fecha!',
      dateLabel: 'Fecha:',
      venueLabel: 'Lugar:',
      venueAddress: 'La Masoveria del Bosc, Finca Bosc Nou, 43800 Valls, Provincia de Tarragona, España',
      rsvpCta: 'Confirmar asistencia',
      rsvpTitle: 'Confirmar asistencia',
      rsvpSubtitle: 'Indica tu nombre, pareja o familia',
      primaryGuest: 'Invitado/a principal',
      companionTitle: (n) => `Acompañante ${n}`,
      removeCompanionAria: (n) => `Eliminar acompañante ${n}`,
      namePlaceholder: 'Nombre y apellido',
      attendYes: 'Sí, vendré',
      attendMaybe: 'Tal vez',
      allergiesPlaceholder: 'Alergias o restricciones',
      addGuest: '+ Añadir acompañante / familia',
      contactPlaceholder: 'Teléfono o email',
      submitRsvp: 'Enviar confirmación',
      submittingRsvp: 'Enviando…',
      errorMissingName: 'Por favor, indica el nombre del invitado/a principal.',
      errorNetwork: 'No pudimos enviar tu confirmación. Revisa tu conexión e inténtalo de nuevo.',
      thanksTitle: '¡Gracias!',
      thanksMessage: '¡Gracias! Con mucha ilusión esperamos veros y compartir este momento tan especial.',
      statusConfirmed: 'Confirmado',
      statusNoted: '¡Anotado!',
      countdownHeading: 'Faltan…',
      cdDays: 'Días',
      cdHours: 'Horas',
      cdMinutes: 'Min',
      cdSeconds: 'Seg',
      celebrate: '¡Hoy es el gran día! ♥',
    },
    en: {
      pageTitle: "We're getting married! — 11.09.2027",
      openMe: 'Open me!',
      weAreMarried: "We're getting married!",
      envelopeAriaClosed: 'Open wedding invitation envelope',
      envelopeAriaOpen: 'Envelope opened, tap for more details',
      galleryOpenAria: 'View all 16 photos',
      galleryCloseAria: 'Close gallery',
      galleryPrevAria: 'Previous photo',
      galleryNextAria: 'Next photo',
      moreInfoCta: 'Tap here for more information',
      detailsMessage:
        'We are so excited to share the news of our wedding with you. We will send all the details and the full schedule later on. Save the date!',
      dateLabel: 'Date:',
      venueLabel: 'Venue:',
      venueAddress: 'La Masoveria del Bosc, Finca Bosc Nou, 43800 Valls, Tarragona, Spain',
      rsvpCta: 'Confirm attendance',
      rsvpTitle: 'Confirm attendance',
      rsvpSubtitle: 'Enter your name, partner or family',
      primaryGuest: 'Main guest',
      companionTitle: (n) => `Guest ${n}`,
      removeCompanionAria: (n) => `Remove guest ${n}`,
      namePlaceholder: 'Full name',
      attendYes: "Yes, I'll be there",
      attendMaybe: 'Maybe',
      allergiesPlaceholder: 'Allergies or dietary needs',
      addGuest: '+ Add guest / family member',
      contactPlaceholder: 'Phone or email',
      submitRsvp: 'Send confirmation',
      submittingRsvp: 'Sending…',
      errorMissingName: "Please enter the main guest's name.",
      errorNetwork: "We couldn't send your confirmation. Please check your connection and try again.",
      thanksTitle: 'Thank you!',
      thanksMessage: 'Thank you! We are so excited to see you and share this special moment together.',
      statusConfirmed: 'Confirmed',
      statusNoted: 'Noted!',
      countdownHeading: 'Countdown',
      cdDays: 'Days',
      cdHours: 'Hours',
      cdMinutes: 'Min',
      cdSeconds: 'Sec',
      celebrate: 'Today is the big day! ♥',
    },
    ru: {
      pageTitle: 'Мы женимся! — 11.09.2027',
      openMe: 'Открой меня!',
      weAreMarried: 'Мы женимся!',
      envelopeAriaClosed: 'Открыть конверт с приглашением',
      envelopeAriaOpen: 'Конверт открыт, нажмите, чтобы узнать подробности',
      galleryOpenAria: 'Смотреть все 16 фотографий',
      galleryCloseAria: 'Закрыть галерею',
      galleryPrevAria: 'Предыдущее фото',
      galleryNextAria: 'Следующее фото',
      moreInfoCta: 'Нажмите здесь, чтобы узнать подробности',
      detailsMessage:
        'С огромной радостью сообщаем вам о нашей свадьбе. Позже мы пришлём все подробности и полную программу дня. Сохраните эту дату!',
      dateLabel: 'Дата:',
      venueLabel: 'Место:',
      venueAddress: 'La Masoveria del Bosc, Finca Bosc Nou, 43800 Valls, Таррагона, Испания',
      rsvpCta: 'Подтвердить участие',
      rsvpTitle: 'Подтвердить участие',
      rsvpSubtitle: 'Укажите ваше имя, пару или семью',
      primaryGuest: 'Основной гость',
      companionTitle: (n) => `Спутник ${n}`,
      removeCompanionAria: (n) => `Удалить спутника ${n}`,
      namePlaceholder: 'Имя и фамилия',
      attendYes: 'Да, приду',
      attendMaybe: 'Возможно',
      allergiesPlaceholder: 'Аллергии или ограничения в еде',
      addGuest: '+ Добавить спутника / члена семьи',
      contactPlaceholder: 'Телефон или email',
      submitRsvp: 'Отправить ответ',
      submittingRsvp: 'Отправка…',
      errorMissingName: 'Пожалуйста, укажите имя основного гостя.',
      errorNetwork: 'Не удалось отправить ответ. Проверьте интернет и попробуйте снова.',
      thanksTitle: 'Спасибо!',
      thanksMessage: 'Спасибо! Мы с нетерпением ждём встречи, чтобы разделить с вами этот особенный день.',
      statusConfirmed: 'Подтверждено',
      statusNoted: 'Записано!',
      countdownHeading: 'До свадьбы…',
      cdDays: 'Дней',
      cdHours: 'Часов',
      cdMinutes: 'Мин',
      cdSeconds: 'Сек',
      celebrate: 'Сегодня тот самый день! ♥',
    },
  };

  function resolveLanguage(savedLang) {
    const param = (new URLSearchParams(window.location.search).get('lang') || '').trim().toLowerCase();
    if (TRANSLATIONS[param]) return param;
    if (savedLang && TRANSLATIONS[savedLang]) return savedLang;
    return 'es';
  }

  let currentLang = 'es';
  let t = TRANSLATIONS.es;

  const screens = {
    envelope: document.getElementById('screen-envelope'),
    details: document.getElementById('screen-details'),
    rsvp: document.getElementById('screen-rsvp'),
    thanks: document.getElementById('screen-thanks'),
  };

  const envelopeStage = document.getElementById('envelope-stage');
  const envelope = document.getElementById('envelope');
  const envelopeFooter = document.getElementById('envelope-footer');
  const photostrip = document.getElementById('photostrip');
  const btnMoreInfo = document.getElementById('btn-more-info');
  const btnCoupleInfo = document.getElementById('btn-couple-info');
  const btnGoRsvp = document.getElementById('btn-go-rsvp');
  const btnAddGuest = document.getElementById('btn-add-guest');

  const rsvpForm = document.getElementById('rsvp-form');
  const guestList = document.getElementById('guest-list');
  const companionTemplate = document.getElementById('companion-template');
  const contactInput = document.getElementById('guest-contact');
  const botcheckInput = document.getElementById('botcheck');
  const btnSubmitRsvp = document.getElementById('btn-submit-rsvp');
  const btnSubmitLabel = btnSubmitRsvp?.querySelector('.btn-embroidered__inner');
  const formError = document.getElementById('form-error');
  const confirmedStatus = document.getElementById('confirmed-status');

  const countdownContainer = document.getElementById('wedding-countdown');
  const cdDays = document.getElementById('cd-days');
  const cdHours = document.getElementById('cd-hours');
  const cdMinutes = document.getElementById('cd-minutes');
  const cdSeconds = document.getElementById('cd-seconds');

  // Galería completa de las 16 fotos numeradas (4 bloques de 4 fotos en la tira)
  const TOTAL_PHOTOS = 16;
  const STRIP_SLOTS = 4;
  const TOTAL_STRIP_SETS = TOTAL_PHOTOS / STRIP_SLOTS;
  const STRIP_THUMBS = Array.from(
    { length: TOTAL_PHOTOS },
    (_, i) => `assets/fotos/thumb-${i + 1}.webp`
  );
  const GALLERY_PHOTOS = Array.from(
    { length: TOTAL_PHOTOS },
    (_, i) => `assets/fotos/full-${i + 1}.webp`
  );

  const lightbox = document.getElementById('photo-lightbox');
  const lightboxBackdrop = document.getElementById('lightbox-backdrop');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  let currentScreen = 'envelope';
  let isEnvelopeOpen = false;
  let isSubmitting = false;
  let countdownTimerId = null;
  let currentSetIndex = 0;
  let activeStripLayer = 'a';
  let stripRotationTimerId = null;
  let isTransitioningStrip = false;
  let lightboxIndex = 0;
  let touchStartX = null;

  /**
   * Lee el estado guardado de si este dispositivo ya confirmó asistencia
   */
  function getSavedSubmission() {
    try {
      const raw = localStorage.getItem(RSVP_STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && parsed.infoEnviada ? parsed : null;
    } catch (_) {
      return null;
    }
  }

  /**
   * Guarda en localStorage que este invitado ya envió su confirmación
   */
  function saveSubmissionState(attendance) {
    try {
      localStorage.setItem(
        RSVP_STORAGE_KEY,
        JSON.stringify({
          infoEnviada: true,
          attendance,
          lang: currentLang,
          savedAt: new Date().toISOString(),
        })
      );
    } catch (_) {
      // Ignora si el almacenamiento está bloqueado
    }
  }

  /**
   * Aplica las traducciones activas a toda la interfaz según ?lang=es|en|ru
   */
  function applyLanguage(langCode) {
    currentLang = TRANSLATIONS[langCode] ? langCode : 'es';
    t = TRANSLATIONS[currentLang];

    document.documentElement.lang = currentLang;
    document.title = t.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (typeof t[key] === 'string') {
        el.textContent = t[key];
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      if (typeof t[key] === 'string') {
        el.setAttribute('placeholder', t[key]);
      }
    });

    envelope.setAttribute('aria-label', isEnvelopeOpen ? t.envelopeAriaOpen : t.envelopeAriaClosed);
    photostrip?.setAttribute('aria-label', t.galleryOpenAria);
    lightboxClose?.setAttribute('aria-label', t.galleryCloseAria);
    lightboxPrev?.setAttribute('aria-label', t.galleryPrevAria);
    lightboxNext?.setAttribute('aria-label', t.galleryNextAria);
  }

  /**
   * Precarga las 4 miniaturas de un bloque en segundo plano para evitar parpadeos
   */
  function preloadStripSet(setIndex) {
    const start = setIndex * STRIP_SLOTS;
    for (let i = 0; i < STRIP_SLOTS; i++) {
      const img = new Image();
      img.src = STRIP_THUMBS[start + i];
    }
  }

  /**
   * Rota suavemente entre los 4 bloques de fotos (1–4, 5–8, 9–12, 13–16) en la tira
   */
  function advancePhotostripSet() {
    if (!isEnvelopeOpen || isTransitioningStrip || (lightbox && !lightbox.hidden) || currentScreen !== 'envelope') {
      return;
    }
    isTransitioningStrip = true;

    const nextSetIndex = (currentSetIndex + 1) % TOTAL_STRIP_SETS;
    const nextLayer = activeStripLayer === 'a' ? 'b' : 'a';
    const currentLayer = activeStripLayer;
    const frames = Array.from(photostrip.querySelectorAll('.photostrip__frame'));

    const loadPromises = frames.map((frame, slot) => {
      const photoIndex = nextSetIndex * STRIP_SLOTS + slot;
      const targetImg = frame.querySelector(`.photostrip__img--${nextLayer}`);
      if (!targetImg) return Promise.resolve();
      const nextSrc = STRIP_THUMBS[photoIndex];
      targetImg.alt = `Foto ${photoIndex + 1}`;
      if (targetImg.getAttribute('src') !== nextSrc) {
        targetImg.src = nextSrc;
      }
      if (targetImg.complete) return Promise.resolve();
      return new Promise((resolve) => {
        targetImg.addEventListener('load', resolve, { once: true });
        targetImg.addEventListener('error', resolve, { once: true });
      });
    });

    Promise.all(loadPromises).then(() => {
      frames.forEach((frame, slot) => {
        window.setTimeout(() => {
          frame.querySelector(`.photostrip__img--${currentLayer}`)?.classList.remove('is-visible');
          frame.querySelector(`.photostrip__img--${nextLayer}`)?.classList.add('is-visible');
        }, slot * 140);
      });

      currentSetIndex = nextSetIndex;
      activeStripLayer = nextLayer;
      isTransitioningStrip = false;

      // Precarga el siguiente bloque para que la próxima transición sea instantánea
      preloadStripSet((nextSetIndex + 1) % TOTAL_STRIP_SETS);
    });
  }

  function startPhotostripRotation() {
    if (stripRotationTimerId) return;
    preloadStripSet(1);
    stripRotationTimerId = window.setInterval(advancePhotostripSet, 4200);
  }

  function renderLightboxPhoto() {
    if (!lightboxImg || !lightboxCounter) return;
    lightboxImg.src = GALLERY_PHOTOS[lightboxIndex];
    lightboxImg.alt = `${lightboxIndex + 1} / ${GALLERY_PHOTOS.length}`;
    lightboxCounter.textContent = `${lightboxIndex + 1} / ${GALLERY_PHOTOS.length}`;
  }

  function openLightbox(index) {
    if (!lightbox) return;
    lightboxIndex = ((index % GALLERY_PHOTOS.length) + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length;
    renderLightboxPhoto();
    lightbox.hidden = false;
    void lightbox.offsetWidth;
    lightbox.classList.add('is-open');
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.classList.remove('is-open');
    window.setTimeout(() => {
      lightbox.hidden = true;
    }, 260);
  }

  function stepLightbox(delta) {
    lightboxIndex = (lightboxIndex + delta + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length;
    renderLightboxPhoto();
  }

  /**
   * Actualiza la cuenta atrás hasta el 11.09.2027
   */
  function updateCountdown() {
    const diff = WEDDING_DATE_MS - Date.now();
    if (diff <= 0) {
      if (countdownTimerId) {
        clearInterval(countdownTimerId);
        countdownTimerId = null;
      }
      if (countdownContainer) {
        countdownContainer.innerHTML = `<p class="countdown__celebrate">${t.celebrate}</p>`;
      }
      return;
    }

    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    if (cdDays) cdDays.textContent = String(days);
    if (cdHours) cdHours.textContent = String(hours).padStart(2, '0');
    if (cdMinutes) cdMinutes.textContent = String(minutes).padStart(2, '0');
    if (cdSeconds) cdSeconds.textContent = String(seconds).padStart(2, '0');
  }

  function startCountdown() {
    updateCountdown();
    if (!countdownTimerId) {
      countdownTimerId = window.setInterval(updateCountdown, 1000);
    }
  }

  /**
   * Navegación suave entre pantallas
   */
  function showScreen(targetKey) {
    if (!screens[targetKey] || targetKey === currentScreen) return;

    const prevEl = screens[currentScreen];
    const nextEl = screens[targetKey];

    prevEl.classList.remove('is-active');

    window.setTimeout(() => {
      prevEl.hidden = true;
      nextEl.hidden = false;
      window.scrollTo({ top: 0, behavior: 'instant' });

      // Fuerza reflow para activar la transición CSS de entrada
      void nextEl.offsetWidth;
      nextEl.classList.add('is-active');
      currentScreen = targetKey;
    }, 260);
  }

  /**
   * Abre el sobre (Pantalla 1 -> Pantalla 2)
   */
  function openEnvelope() {
    if (isEnvelopeOpen) return;
    isEnvelopeOpen = true;
    envelope.classList.add('is-open');
    envelopeStage.classList.add('is-open');
    envelope.setAttribute('aria-expanded', 'true');
    envelope.setAttribute('aria-label', t.envelopeAriaOpen);
    envelopeFooter.setAttribute('aria-hidden', 'false');
    startPhotostripRotation();
  }

  // Inicializa idioma (?lang=es|en|ru) y comprueba si este dispositivo ya confirmó antes
  (function initApp() {
    const params = new URLSearchParams(window.location.search);
    if (params.has('reset')) {
      try {
        localStorage.removeItem(RSVP_STORAGE_KEY);
      } catch (_) {}
      params.delete('reset');
      const cleanUrl = window.location.pathname + (params.toString() ? `?${params}` : '');
      window.history.replaceState({}, '', cleanUrl);
    }

    const saved = getSavedSubmission();
    applyLanguage(resolveLanguage(saved?.lang));

    if (!saved) return;

    confirmedStatus.textContent = saved.attendance === 'si' ? t.statusConfirmed : t.statusNoted;
    screens.envelope.classList.remove('is-active');
    screens.envelope.hidden = true;
    screens.thanks.hidden = false;
    screens.thanks.classList.add('is-active');
    currentScreen = 'thanks';
    startCountdown();
  })();

  // Interacción sobre: primer toque abre el sobre; segundo toque (o en la tira) pasa a detalles
  envelope.addEventListener('click', () => {
    if (!isEnvelopeOpen) {
      openEnvelope();
    } else {
      showScreen('details');
    }
  });

  envelope.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (!isEnvelopeOpen) {
        openEnvelope();
      } else {
        showScreen('details');
      }
    }
  });

  photostrip.addEventListener('click', (event) => {
    if (!isEnvelopeOpen) return;
    event.stopPropagation();
    const frame = event.target.closest('.photostrip__frame');
    const slot = frame ? Number(frame.dataset.slot) || 0 : 0;
    const startIndex = currentSetIndex * STRIP_SLOTS + slot;
    openLightbox(startIndex);
  });

  photostrip.addEventListener('keydown', (event) => {
    if (!isEnvelopeOpen) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      event.stopPropagation();
      openLightbox(currentSetIndex * STRIP_SLOTS);
    }
  });

  lightboxClose?.addEventListener('click', closeLightbox);
  lightboxBackdrop?.addEventListener('click', closeLightbox);
  lightboxPrev?.addEventListener('click', () => stepLightbox(-1));
  lightboxNext?.addEventListener('click', () => stepLightbox(1));

  lightbox?.addEventListener('touchstart', (event) => {
    touchStartX = event.changedTouches[0]?.clientX ?? null;
  }, { passive: true });

  lightbox?.addEventListener('touchend', (event) => {
    if (touchStartX === null) return;
    const deltaX = (event.changedTouches[0]?.clientX ?? touchStartX) - touchStartX;
    touchStartX = null;
    if (Math.abs(deltaX) > 40) {
      stepLightbox(deltaX < 0 ? 1 : -1);
    }
  }, { passive: true });

  document.addEventListener('keydown', (event) => {
    if (!lightbox || lightbox.hidden) return;
    if (event.key === 'Escape') closeLightbox();
    else if (event.key === 'ArrowLeft') stepLightbox(-1);
    else if (event.key === 'ArrowRight') stepLightbox(1);
  });

  btnMoreInfo.addEventListener('click', () => showScreen('details'));
  btnCoupleInfo.addEventListener('click', () => showScreen('details'));
  btnGoRsvp.addEventListener('click', () => showScreen('rsvp'));

  /**
   * Renumera dinámicamente las tarjetas de acompañantes según el idioma activo
   */
  function renumberCompanions() {
    const companions = guestList.querySelectorAll('.guest-card[data-guest-role="companion"]');
    companions.forEach((card, index) => {
      const number = index + 1;
      const title = card.querySelector('.guest-card__title');
      const removeBtn = card.querySelector('.guest-card__remove');
      const nameInput = card.querySelector('input[name="name"]');
      const allergiesInput = card.querySelector('input[name="allergies"]');
      if (title) title.textContent = t.companionTitle(number);
      if (removeBtn) {
        const label = t.removeCompanionAria(number);
        removeBtn.setAttribute('aria-label', label);
        removeBtn.setAttribute('title', label);
      }
      if (nameInput) nameInput.setAttribute('placeholder', t.namePlaceholder);
      if (allergiesInput) allergiesInput.setAttribute('placeholder', t.allergiesPlaceholder);
    });
  }

  /**
   * Añade una nueva tarjeta de acompañante / familia
   */
  btnAddGuest.addEventListener('click', () => {
    const clone = companionTemplate.content.cloneNode(true);
    guestList.appendChild(clone);
    renumberCompanions();

    const cards = guestList.querySelectorAll('.guest-card');
    const newestCard = cards[cards.length - 1];
    const nameInput = newestCard?.querySelector('input[name="name"]');
    if (nameInput) {
      newestCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      nameInput.focus();
    }
  });

  /**
   * Delegación de eventos en las tarjetas de invitados (botones Sí/Tal vez y eliminar)
   */
  guestList.addEventListener('click', (event) => {
    const attendanceBtn = event.target.closest('.attendance-btn');
    if (attendanceBtn) {
      const group = attendanceBtn.closest('.attendance-group');
      group.querySelectorAll('.attendance-btn').forEach((btn) => {
        const selected = btn === attendanceBtn;
        btn.classList.toggle('is-selected', selected);
        btn.setAttribute('aria-pressed', String(selected));
      });
      return;
    }

    const removeBtn = event.target.closest('.guest-card__remove');
    if (removeBtn) {
      const card = removeBtn.closest('.guest-card');
      if (card && card.dataset.guestRole === 'companion') {
        card.remove();
        renumberCompanions();
      }
    }
  });

  // Limpia el estado de error al escribir
  rsvpForm.addEventListener('input', (event) => {
    if (event.target.classList.contains('is-invalid')) {
      event.target.classList.remove('is-invalid');
    }
    if (formError.textContent) {
      formError.textContent = '';
    }
  });

  /**
   * Construye el cuerpo de correo legible + bloque JSON estructurado para pasar a Excel
   * @param {Object} payload
   */
  function buildWeb3FormsBody(payload) {
    const primary = payload.guests.find((g) => g.role === 'primary') || { name: '', allergies: '' };
    const companions = payload.guests.filter((g) => g.role === 'companion');
    const attendanceLabel = payload.attendance === 'si' ? 'Sí, vendré' : 'Tal vez';

    const companionsText = companions.length
      ? companions
          .map((c, idx) => `${idx + 1}. ${c.name || '(Sin nombre)'} — Alergias: ${c.allergies || 'Ninguna'}`)
          .join('\n')
      : 'Sin acompañantes';

    const body = {
      access_key: WEB3FORMS_CONFIG.accessKey,
      subject: WEB3FORMS_CONFIG.subject,
      from_name: WEB3FORMS_CONFIG.fromName,
      botcheck: Boolean(botcheckInput?.checked),
      Idioma: currentLang.toUpperCase(),
      Invitado_Principal: primary.name,
      Asistencia: attendanceLabel,
      Total_Personas: payload.guests.length,
      Contacto: payload.contact || 'No indicado',
      Alergias_Principal: primary.allergies || 'Ninguna',
      Acompanantes: companionsText,
      Datos_JSON: JSON.stringify({
        submittedAt: payload.submittedAt,
        lang: currentLang,
        attendance: attendanceLabel,
        contact: payload.contact,
        totalPeople: payload.guests.length,
        guests: payload.guests.map((g) => ({
          role: g.role === 'primary' ? 'Principal' : 'Acompañante',
          name: g.name,
          allergies: g.allergies || '',
        })),
      }),
    };

    if (payload.contact && payload.contact.includes('@')) {
      body.replyto = payload.contact;
    }

    return body;
  }

  /**
   * Envía la confirmación a Web3Forms (o guarda en modo prueba local si aún falta la accessKey)
   * @param {Object} payload
   */
  async function submitRSVP(payload) {
    // Copia local de respaldo en el dispositivo
    try {
      localStorage.setItem('boda_rsvp_last', JSON.stringify(payload));
    } catch (_) {
      // Ignora si el almacenamiento está deshabilitado
    }

    const emailBody = buildWeb3FormsBody(payload);
    const key = (WEB3FORMS_CONFIG.accessKey || '').trim();
    const isDemoMode = !key || key === 'PEGA_AQUI_TU_ACCESS_KEY';

    if (isDemoMode) {
      console.info('[Boda RSVP - Modo prueba local] Correo que se enviaría a Web3Forms:', emailBody);
      return { ok: true, mode: 'demo' };
    }

    const response = await fetch(WEB3FORMS_CONFIG.endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(emailBody),
    });

    const result = await response.json().catch(() => ({}));
    if (!response.ok || result.success === false) {
      throw new Error(result.message || 'Error al enviar el formulario');
    }

    return { ok: true, mode: 'web3forms', result };
  }

  /**
   * Recopila, valida y envía el formulario RSVP
   */
  rsvpForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (isSubmitting) return;
    formError.textContent = '';

    // Protección silenciosa anti-bots (honeypot)
    if (botcheckInput?.checked) {
      showScreen('thanks');
      return;
    }

    const cards = Array.from(guestList.querySelectorAll('.guest-card'));
    const guests = [];
    let primaryNameInput = null;
    let primaryAttendance = 'si';

    cards.forEach((card) => {
      const role = card.dataset.guestRole;
      const nameInput = card.querySelector('input[name="name"]');
      const allergiesInput = card.querySelector('input[name="allergies"]');

      const name = nameInput.value.trim();
      const allergies = allergiesInput.value.trim();

      if (role === 'primary') {
        primaryNameInput = nameInput;
        const selectedBtn = card.querySelector('.attendance-btn.is-selected');
        primaryAttendance = selectedBtn ? selectedBtn.dataset.value : 'si';
        guests.push({ role, name, attendance: primaryAttendance, allergies });
      } else if (name.length > 0 || allergies.length > 0) {
        guests.push({ role, name, allergies });
      }
    });

    if (!primaryNameInput || primaryNameInput.value.trim().length === 0) {
      primaryNameInput?.classList.add('is-invalid');
      formError.textContent = t.errorMissingName;
      primaryNameInput?.focus();
      return;
    }

    const payload = {
      eventDate: '2027-09-11',
      venue: 'La Masoveria del Bosc, Valls',
      submittedAt: new Date().toISOString(),
      attendance: primaryAttendance,
      contact: contactInput.value.trim(),
      guests,
    };

    isSubmitting = true;
    if (btnSubmitRsvp) {
      btnSubmitRsvp.disabled = true;
      btnSubmitRsvp.classList.add('is-loading');
    }
    if (btnSubmitLabel) {
      btnSubmitLabel.textContent = t.submittingRsvp;
    }

    try {
      await submitRSVP(payload);

      // Marca en localStorage que este dispositivo ya envió su confirmación
      saveSubmissionState(primaryAttendance);

      // Ajusta la etiqueta del parche final y arranca la cuenta atrás
      confirmedStatus.textContent = primaryAttendance === 'si' ? t.statusConfirmed : t.statusNoted;
      startCountdown();
      showScreen('thanks');
    } catch (error) {
      console.error('[Boda RSVP] Error de envío:', error);
      formError.textContent = t.errorNetwork;
    } finally {
      isSubmitting = false;
      if (btnSubmitRsvp) {
        btnSubmitRsvp.disabled = false;
        btnSubmitRsvp.classList.remove('is-loading');
      }
      if (btnSubmitLabel) {
        btnSubmitLabel.textContent = t.submitRsvp;
      }
    }
  });
})();
