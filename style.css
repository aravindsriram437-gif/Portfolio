// 1. Live Oscilloscope Waveform Renderer
const canvas = document.getElementById('scopeCanvas');
const ctx = canvas.getContext('2d');
let waveType = 'sine';
let phase = 0;

function resizeCanvas() {
  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

document.querySelectorAll('.wave-btn[data-wave]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.wave-btn[data-wave]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    waveType = btn.dataset.wave;
  });
});

function getWaveY(x, width, height) {
  const mid = height / 2;
  const amp = height * 0.22;
  const freq = 0.015;
  const t = x * freq + phase;

  if (waveType === 'sine') {
    return mid + Math.sin(t) * amp + Math.sin(t * 2.5) * (amp * 0.25);
  }
  if (waveType === 'square') {
    return mid + (Math.sin(t) >= 0 ? -amp * 0.85 : amp * 0.85);
  }
  if (waveType === 'ecg') {
    const cycle = ((t % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    if (cycle > 2.6 && cycle < 2.8) return mid - amp * 0.3;      // P wave
    if (cycle >= 2.9 && cycle < 3.0) return mid + amp * 0.35;    // Q dip
    if (cycle >= 3.0 && cycle < 3.15) return mid - amp * 1.45;   // R spike
    if (cycle >= 3.15 && cycle < 3.3) return mid + amp * 0.5;    // S dip
    if (cycle > 3.6 && cycle < 4.1) return mid - amp * 0.4;      // T wave
    return mid;
  }
  return mid;
}

function drawScope() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Center Axis
  ctx.strokeStyle = 'rgba(0, 229, 255, 0.15)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, canvas.height / 2);
  ctx.lineTo(canvas.width, canvas.height / 2);
  ctx.stroke();

  // Main Trace
  ctx.strokeStyle = waveType === 'ecg' ? '#00e676' : '#00e5ff';
  ctx.lineWidth = 2.2;
  ctx.shadowBlur = 10;
  ctx.shadowColor = ctx.strokeStyle;
  ctx.beginPath();

  for (let x = 0; x < canvas.width; x += 2) {
    const y = getWaveY(x, canvas.width, canvas.height);
    if (x === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.shadowBlur = 0;

  phase += 0.04;
  requestAnimationFrame(drawScope);
}
drawScope();

// 2. Interactive Terminal CLI
const termOutput = document.getElementById('termOutput');
const termInput = document.getElementById('termInput');

const commands = {
  help: 'Available commands: <span class="cyan">about</span>, <span class="cyan">skills</span>, <span class="cyan">robocon</span>, <span class="cyan">beyond</span>, <span class="cyan">clear</span>',
  about: 'Aravind — 2nd-year B.Tech ECE student at Amrita Vishwa Vidyapeetham, Bengaluru. Focused on Embedded Systems, VLSI, IoT & DSP.',
  skills: 'MCU: Arduino, ESP8266, RPi | Tools: MATLAB, LTspice | Code: C/C++, Python (FastAPI, NumPy, Pandas), SQL.',
  robocon: 'Team Amrita Robotics: Stage 1 score 82/100 in ABU Robocon 2026; 96/100 in 2025 (National Finalist at IIT Delhi).',
  beyond: 'When away from the breadboard: playing Carnatic swaras & rock melodies on mandolin and electric guitar.'
};

function runCommand(raw) {
  const cmd = raw.trim().toLowerCase();
  if (!cmd) return;

  if (cmd === 'clear') {
    termOutput.innerHTML = '';
    return;
  }

  const line = document.createElement('div');
  line.innerHTML = `<span class="prompt">aravind@ece:~$</span> ${cmd}`;
  termOutput.appendChild(line);

  const reply = document.createElement('div');
  reply.innerHTML = commands[cmd] || `Command not found: "${cmd}". Type <span class="cyan">help</span>.`;
  termOutput.appendChild(reply);
  termOutput.scrollTop = termOutput.scrollHeight;
}

termInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    runCommand(termInput.value);
    termInput.value = '';
  }
});

// 3. Project Category Filtering
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;

    document.querySelectorAll('.project-card').forEach(card => {
      const cats = card.dataset.category;
      card.style.display = (filter === 'all' || cats.includes(filter)) ? 'flex' : 'none';
    });
  });
});

// 4. Project Gallery Modal
const modalData = {
  smartHome: {
    title: 'ESP8266 Smart Home & Security System',
    details: 'Built on NodeMCU (ESP8266) using non-blocking millis() state logic so sensor polling, 472 NTC thermistor fan PWM, LDR lighting, and dual IR intrusion alarms execute concurrently without blocking servo door actuation.',
    images: ['assets/smart-home-main.jpg', 'assets/smart-home-detail.jpg']
  },
  smartParking: {
    title: 'AraJaAs Smart Parking Gate',
    details: 'Dual-ultrasonic vehicle entry/exit detection paired with IR parking bay sensors, a 16x2 LCD live slot counter, dual servo barrier arms, and SoftwareSerial Bluetooth access verification.',
    images: ['assets/arajaas-parking-main.jpg', 'assets/arajaas-parking-angle2.jpg']
  }
};

function openModal(key) {
  const data = modalData[key];
  if (!data) return;
  const body = document.getElementById('modalBody');
  body.innerHTML = `
    <h3 class="cyan" style="font-family: var(--mono); margin-bottom: 0.75rem;">${data.title}</h3>
    <p style="color: var(--muted); font-size: 0.92rem;">${data.details}</p>
    <div class="modal-gallery">
      ${data.images.map(src => `<img src="${src}" alt="${data.title}">`).join('')}
    </div>
  `;
  document.getElementById('projectModal').style.display = 'flex';
}

function forceCloseModal() {
  document.getElementById('projectModal').style.display = 'none';
}

function closeModal(e) {
  if (e.target.id === 'projectModal') forceCloseModal();
}
