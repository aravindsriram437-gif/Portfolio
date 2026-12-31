(() => {
  'use strict';

  // Portfolio data: descriptions are based on the supplied original website.
  const projectData = {
    smartHome: {
      title: 'ESP8266 Smart Home & Security System',
      details: 'Built on NodeMCU (ESP8266) with 4.7 kΩ NTC thermistor fan switching, LDR lighting, dual IR intrusion alarms and a push-button servo door, using millis()-based timing for the buzzer and door.',
      architecture: 'Inputs: NTC thermistor, LDR, IR sensors and push button. Controller: ESP8266. Outputs: fan control, lighting, buzzer and servo-operated door.',
      components: ['ESP8266 / NodeMCU', '4.7 kΩ NTC thermistor', 'LDR', 'IR sensors', 'Servo motor'],
      images: ['smart-home-main.jpg', 'smart-home-detail.jpg', 'smart-home-circuit.png'],
      links: [['Arduino code', 'smart-home.ino'], ['Project report (PDF)', 'smart-home-report.pdf']]
    },
    smartParking: {
      title: 'AraJaAs Smart Parking Gate',
      details: 'Dual-ultrasonic vehicle entry/exit detection paired with IR parking-bay sensors, a 16×2 LCD live slot counter, dual servo barrier arms and SoftwareSerial Bluetooth access verification.',
      architecture: 'Inputs: ultrasonic distance sensors, IR bay sensors and Bluetooth verification. Controller: Arduino. Outputs: servo barriers and 16×2 LCD status display.',
      components: ['Arduino', 'Ultrasonic sensors', 'IR slot sensors', 'Servo motors', '16×2 LCD', 'HC-05 Bluetooth'],
      images: ['arajaas-parking-main.jpg', 'arajaas-parking-angle2.jpg'],
      links: []
    },
    ecgCircuit: {
      title: 'Analog Biometric ECG Circuit',
      details: 'Breadboard and custom PCB signal-conditioning circuit combining an AD8232 ECG sensor with 741 op-amp filtering, LM393 comparator peak detection and 555 timer pulse output.',
      architecture: 'Signal chain described in the project: AD8232 ECG sensor → analog filtering / conditioning → LM393 comparator peak detection → 555 timer pulse output.',
      components: ['AD8232 ECG sensor', '741 op-amp', 'LM393 comparator', '555 timer', 'Custom PCB', 'LTspice'],
      images: [],
      links: []
    },
    voiceAssistant: {
      title: 'Offline Edge Voice Assistant',
      details: 'Local speech interface built for Raspberry Pi using Vosk offline speech-to-text, Piper neural text-to-speech and a FastAPI WebSocket web interface with GPIO hardware simulation.',
      architecture: 'Vosk offline STT → FastAPI WebSocket interface → Piper neural TTS. The project also includes GPIO hardware simulation on Raspberry Pi.',
      components: ['Raspberry Pi', 'Python', 'Vosk STT', 'Piper TTS', 'FastAPI', 'WebSockets'],
      images: [],
      links: []
    }
  };

  // Terminal: use textContent for user-entered commands to prevent HTML injection.
  const termOutput = document.getElementById('termOutput');
  const termInput = document.getElementById('termInput');
  const terminalForm = document.getElementById('terminalForm');
  const commands = {
    help: 'Available commands: about, skills, robocon, beyond, clear.',
    about: 'Aravind — 2nd-year B.Tech ECE student at Amrita Vishwa Vidyapeetham, Bengaluru. Interested in embedded systems, VLSI, IoT, robotics and DSP.',
    skills: 'MCU: Arduino, ESP8266, Raspberry Pi | Tools: MATLAB, LTspice | Code: C/C++, Python, FastAPI, NumPy, Pandas, SQL.',
    robocon: 'Executive at Team Amrita Robotics (Sep 2025 – May 2026). The team scored 82/100 in ABU Robocon 2026 Stage 1.',
    beyond: 'Beyond electronics: playing Carnatic swaras and rock / Indian film melodies on mandolin and electric guitar.'
  };

  function appendTerminalLine(content, className) {
    const line = document.createElement('div');
    if (className) line.className = className;
    line.textContent = content;
    termOutput.appendChild(line);
    termOutput.scrollTop = termOutput.scrollHeight;
  }

  function runCommand(raw) {
    const cmd = String(raw).trim().toLowerCase();
    if (!cmd) return;
    if (cmd === 'clear') {
      termOutput.replaceChildren();
      return;
    }
    appendTerminalLine(`aravind@ece:~$ ${cmd}`, 'terminal-command');
    appendTerminalLine(commands[cmd] || `Command not found: "${cmd}". Type help.`);
  }

  terminalForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    runCommand(termInput.value);
    termInput.value = '';
    termInput.focus();
  });

  document.querySelectorAll('[data-command]').forEach((button) => {
    button.addEventListener('click', () => runCommand(button.dataset.command));
  });

  // Oscilloscope animation. Scale for high-density screens and pause when hidden.
  const canvas = document.getElementById('scopeCanvas');
  const ctx = canvas?.getContext('2d');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let waveType = 'sine';
  let phase = 0;
  let animationId = null;

  function resizeCanvas() {
    if (!canvas || !ctx) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.round(rect.width * dpr));
    canvas.height = Math.max(1, Math.round(rect.height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function getWaveY(x, height) {
    const mid = height / 2;
    const amp = height * 0.22;
    const t = x * 0.015 + phase;
    if (waveType === 'sine') return mid + Math.sin(t) * amp + Math.sin(t * 2.5) * amp * 0.25;
    if (waveType === 'square') return mid + (Math.sin(t) >= 0 ? -amp * 0.85 : amp * 0.85);
    if (waveType === 'ecg') {
      const cycle = ((t % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
      if (cycle > 2.6 && cycle < 2.8) return mid - amp * 0.3;
      if (cycle >= 2.9 && cycle < 3.0) return mid + amp * 0.35;
      if (cycle >= 3.0 && cycle < 3.15) return mid - amp * 1.45;
      if (cycle >= 3.15 && cycle < 3.3) return mid + amp * 0.5;
      if (cycle > 3.6 && cycle < 4.1) return mid - amp * 0.4;
      return mid;
    }
    return mid;
  }

  function drawScope() {
    if (!canvas || !ctx) return;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    ctx.clearRect(0, 0, width, height);
    ctx.strokeStyle = 'rgba(0, 229, 255, 0.15)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, height / 2);
    ctx.lineTo(width, height / 2);
    ctx.stroke();
    ctx.strokeStyle = waveType === 'ecg' ? '#00e676' : '#00e5ff';
    ctx.lineWidth = 2.2;
    ctx.shadowBlur = 10;
    ctx.shadowColor = ctx.strokeStyle;
    ctx.beginPath();
    for (let x = 0; x <= width; x += 2) {
      const y = getWaveY(x, height);
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.shadowBlur = 0;
    if (!reduceMotion.matches && !document.hidden) {
      phase += 0.04;
      animationId = window.requestAnimationFrame(drawScope);
    }
  }

  function startScope() {
    if (!ctx || animationId !== null || document.hidden || reduceMotion.matches) return;
    animationId = window.requestAnimationFrame(() => {
      animationId = null;
      drawScope();
    });
  }
  function stopScope() {
    if (animationId !== null) window.cancelAnimationFrame(animationId);
    animationId = null;
  }
  resizeCanvas();
  if (ctx) drawScope();
  window.addEventListener('resize', () => { resizeCanvas(); if (reduceMotion.matches) drawScope(); });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopScope();
    else if (reduceMotion.matches) drawScope(); else startScope();
  });
  reduceMotion.addEventListener?.('change', () => {
    stopScope();
    if (reduceMotion.matches) drawScope(); else startScope();
  });

  document.querySelectorAll('.wave-btn[data-wave]').forEach((button) => {
    button.addEventListener('click', () => {
      document.querySelectorAll('.wave-btn[data-wave]').forEach((item) => {
        item.classList.remove('active');
        item.setAttribute('aria-pressed', 'false');
      });
      button.classList.add('active');
      button.setAttribute('aria-pressed', 'true');
      waveType = button.dataset.wave;
      if (reduceMotion.matches) drawScope();
    });
  });

  // Exact token matching for project categories.
  document.querySelectorAll('.filter-btn').forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      document.querySelectorAll('.filter-btn').forEach((item) => {
        const active = item === button;
        item.classList.toggle('active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      document.querySelectorAll('.project-card').forEach((card) => {
        const categories = (card.dataset.category || '').split(/\s+/);
        card.hidden = filter !== 'all' && !categories.includes(filter);
      });
    });
  });

  // Accessible project modal with focus handling and Escape-to-close.
  const modal = document.getElementById('projectModal');
  const modalContent = modal?.querySelector('.modal-content');
  const modalBody = document.getElementById('modalBody');
  let lastFocusedElement = null;

  function createTextElement(tag, text, className) {
    const element = document.createElement(tag);
    element.textContent = text;
    if (className) element.className = className;
    return element;
  }

  function openModal(key, trigger) {
    const data = projectData[key];
    if (!data || !modal || !modalBody) return;
    lastFocusedElement = trigger || document.activeElement;
    modalBody.replaceChildren();
    const title = createTextElement('h2', data.title, 'cyan modal-title');
    title.id = 'modalTitle';
    modalBody.appendChild(title);
    const details = createTextElement('p', data.details, 'modal-description');
    details.id = 'modalDetails';
    modalBody.appendChild(details);
    modalBody.appendChild(createTextElement('h3', 'SYSTEM OVERVIEW', 'modal-subheading'));
    modalBody.appendChild(createTextElement('p', data.architecture, 'modal-copy'));
    modalBody.appendChild(createTextElement('h3', 'COMPONENTS & TECHNOLOGIES', 'modal-subheading'));
    const list = document.createElement('ul');
    list.className = 'modal-tags';
    data.components.forEach((component) => list.appendChild(createTextElement('li', component)));
    modalBody.appendChild(list);

    if (data.images.length) {
      modalBody.appendChild(createTextElement('h3', 'PROJECT GALLERY', 'modal-subheading'));
      const gallery = document.createElement('div');
      gallery.className = 'modal-gallery';
      data.images.forEach((src, index) => {
        const img = document.createElement('img');
        img.src = src;
        img.alt = `${data.title} — project image ${index + 1}`;
        img.loading = 'lazy';
        img.addEventListener('error', () => {
          const note = createTextElement('p', `Image not found: ${src}. Add this image file to the website folder to display it.`, 'image-missing');
          img.replaceWith(note);
        }, { once: true });
        gallery.appendChild(img);
      });
      modalBody.appendChild(gallery);
    } else {
      modalBody.appendChild(createTextElement('p', 'Project photographs and supporting files can be added here when available.', 'content-note'));
    }

    if (data.links.length) {
      const linksHeading = createTextElement('h3', 'PROJECT FILES', 'modal-subheading');
      modalBody.appendChild(linksHeading);
      const links = document.createElement('div');
      links.className = 'modal-links';
      data.links.forEach(([label, href]) => {
        const anchor = document.createElement('a');
        anchor.className = 'wave-btn';
        anchor.href = href;
        anchor.textContent = label;
        anchor.target = '_blank';
        anchor.rel = 'noopener noreferrer';
        links.appendChild(anchor);
      });
      modalBody.appendChild(links);
    }
    modal.hidden = false;
    document.body.classList.add('modal-open');
    modalContent?.focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastFocusedElement instanceof HTMLElement) lastFocusedElement.focus();
  }

  document.querySelectorAll('[data-project]').forEach((button) => {
    button.addEventListener('click', () => openModal(button.dataset.project, button));
  });
  modal?.querySelectorAll('[data-close-modal]').forEach((button) => button.addEventListener('click', closeModal));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeModal();
    if (event.key === 'Tab' && modal && !modal.hidden) {
      const focusable = [...modal.querySelectorAll('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')];
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });

  // Responsive navigation.
  const menuToggle = document.getElementById('menuToggle');
  const siteNav = document.getElementById('siteNav');
  menuToggle?.addEventListener('click', () => {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!expanded));
    menuToggle.setAttribute('aria-label', expanded ? 'Open navigation menu' : 'Close navigation menu');
    siteNav?.classList.toggle('open', !expanded);
  });
  siteNav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'Open navigation menu');
    siteNav.classList.remove('open');
  }));

  const year = document.getElementById('currentYear');
  if (year) year.textContent = new Date().getFullYear();
})();
