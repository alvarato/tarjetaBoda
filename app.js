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
  const btnBackHome = document.getElementById('btn-back-home');

  const rsvpForm = document.getElementById('rsvp-form');
  const guestList = document.getElementById('guest-list');
  const companionTemplate = document.getElementById('companion-template');
  const contactInput = document.getElementById('guest-contact');
  const botcheckInput = document.getElementById('botcheck');
  const btnSubmitRsvp = document.getElementById('btn-submit-rsvp');
  const btnSubmitLabel = btnSubmitRsvp?.querySelector('.btn-embroidered__inner');
  const formError = document.getElementById('form-error');
  const confirmedStatus = document.getElementById('confirmed-status');

  let currentScreen = 'envelope';
  let isEnvelopeOpen = false;
  let isSubmitting = false;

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
    envelope.setAttribute('aria-label', 'Sobre abierto, pulsa para ver más información');
    envelopeFooter.setAttribute('aria-hidden', 'false');
  }

  /**
   * Reinicia al sobre cerrado (Volver al inicio)
   */
  function resetToStart() {
    isEnvelopeOpen = false;
    envelope.classList.remove('is-open');
    envelopeStage.classList.remove('is-open');
    envelope.setAttribute('aria-expanded', 'false');
    envelope.setAttribute('aria-label', 'Abrir sobre de invitación');
    envelopeFooter.setAttribute('aria-hidden', 'true');
    showScreen('envelope');
  }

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
    showScreen('details');
  });

  btnMoreInfo.addEventListener('click', () => showScreen('details'));
  btnCoupleInfo.addEventListener('click', () => showScreen('details'));
  btnGoRsvp.addEventListener('click', () => showScreen('rsvp'));
  btnBackHome.addEventListener('click', resetToStart);

  /**
   * Renumera dinámicamente las tarjetas de acompañantes ("Acompañante 1", "Acompañante 2", ...)
   */
  function renumberCompanions() {
    const companions = guestList.querySelectorAll('.guest-card[data-guest-role="companion"]');
    companions.forEach((card, index) => {
      const number = index + 1;
      const title = card.querySelector('.guest-card__title');
      const removeBtn = card.querySelector('.guest-card__remove');
      if (title) title.textContent = `Acompañante ${number}`;
      if (removeBtn) removeBtn.setAttribute('aria-label', `Eliminar acompañante ${number}`);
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
      Invitado_Principal: primary.name,
      Asistencia: attendanceLabel,
      Total_Personas: payload.guests.length,
      Contacto: payload.contact || 'No indicado',
      Alergias_Principal: primary.allergies || 'Ninguna',
      Acompanantes: companionsText,
      Datos_JSON: JSON.stringify({
        submittedAt: payload.submittedAt,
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
      formError.textContent = 'Por favor, indica el nombre del invitado/a principal.';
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
      btnSubmitLabel.textContent = 'Enviando…';
    }

    try {
      await submitRSVP(payload);

      // Ajusta la etiqueta del parche final según si confirmó o marcó "Tal vez"
      confirmedStatus.textContent = primaryAttendance === 'si' ? 'Confirmado' : '¡Anotado!';
      showScreen('thanks');
    } catch (error) {
      console.error('[Boda RSVP] Error de envío:', error);
      formError.textContent = 'No pudimos enviar tu confirmación. Revisa tu conexión e inténtalo de nuevo.';
    } finally {
      isSubmitting = false;
      if (btnSubmitRsvp) {
        btnSubmitRsvp.disabled = false;
        btnSubmitRsvp.classList.remove('is-loading');
      }
      if (btnSubmitLabel) {
        btnSubmitLabel.textContent = 'Enviar confirmación';
      }
    }
  });
})();
