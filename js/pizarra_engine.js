/**
 * PIZARRA_ENGINE.JS — Motor de la Infografía Interactiva
 * Pantalla de bienvenida con máquina de escribir, cuadrícula de 7 puntos y línea conectora normal
 */

class PizarraEngine {
  constructor() {
    this.introScreen = document.getElementById('intro-screen');
    this.introTextEl = document.getElementById('intro-text');
    this.introPromptEl = document.getElementById('intro-prompt');

    this.mainPanel = document.getElementById('main-panel');
    this.connectingPath = document.getElementById('main-connecting-path');
    this.cards = Array.from(document.querySelectorAll('.station-card'));

    this.zoomedOverlay = document.getElementById('zoomed-stage-overlay');
    this.bgA = document.getElementById('stage-hero-bg-a') || document.getElementById('stage-hero-bg');
    this.bgB = document.getElementById('stage-hero-bg-b');
    this.bgOverlay = document.getElementById('stage-hero-bg-overlay');
    this.stageBg = this.bgA;
    this.stageChars = document.getElementById('stage-characters-layer');
    this.stageDecorations = document.getElementById('stage-decorations-layer');
    this.stageParticles = document.getElementById('stage-particles-layer');
    this.btnBackToPanel = document.getElementById('btn-back-to-panel');
    this.activeBg = 'A';
    this.currentBgAsset = null;

    this.narrationBox = document.getElementById('pizarra-narration-box');
    this.speakerTag = document.getElementById('narration-speaker');
    this.narrTextEl = document.getElementById('narration-text');
    this.narrCounter = document.getElementById('narration-counter');
    this.btnPrev = document.getElementById('btn-narr-prev');
    this.btnContinue = document.getElementById('btn-narr-continue');

    // Estado
    this.currentStationIndex = 0;
    this.visitedStations = new Set();
    this.shownChapterIntros = new Set();

    // Mecanografiado de narración
    this.currentLineIndex = 0;
    this.isTyping = false;
    this.typewriterTimer = null;
    this.currentFullLine = '';
    this.calloutTimer = null;

    // Estado de la introducción
    this.introTyping = false;

    // Audio WebAudio
    this.soundEnabled = true;
    this.audioCtx = null;

    this.init();
  }

  init() {
    if (window.location.hash) {
      try {
        history.replaceState(null, '', window.location.pathname);
      } catch (e) {}
    }
    this.cargarProgreso();
    this.iniciarIntro();
    this.setupEventListeners();
    this.actualizarUI();

    // Dibujar la línea conectora normal entre los 7 puntos
    setTimeout(() => {
      this.actualizarLineaConectora();
    }, 100);
  }

  // =========================================================================
  // 0. INTRODUCCIÓN CON EFECTO MÁQUINA DE ESCRIBIR
  // =========================================================================

  iniciarIntro() {
    const textoCompleto = "Hola, profe, esta es mi infografía/novela visual de los factores de coagulación.\n\nVes recorriendo los capítulos para descubrir la historia completa.";
    this.introTextEl.textContent = '';
    this.introTyping = true;
    let i = 0;
    const velocidad = 30;

    const timer = setInterval(() => {
      if (i < textoCompleto.length) {
        this.introTextEl.textContent += textoCompleto.charAt(i);
        i++;
      } else {
        clearInterval(timer);
        this.introTyping = false;
        if (this.introPromptEl) {
          this.introPromptEl.classList.add('visible');
        }
      }
    }, velocidad);

    const finalizarIntro = () => {
      if (this.introTyping) {
        clearInterval(timer);
        this.introTextEl.textContent = textoCompleto;
        this.introTyping = false;
        if (this.introPromptEl) this.introPromptEl.classList.add('visible');
        return;
      }

      this.reproducirSonido('whoosh_out');
      this.introScreen.classList.add('fade-out');
      setTimeout(() => {
        this.introScreen.style.display = 'none';
        this.actualizarLineaConectora();
      }, 650);
    };

    this.introScreen.addEventListener('click', finalizarIntro);
    window.addEventListener('keydown', (e) => {
      if (this.introScreen && this.introScreen.style.display !== 'none' && (e.key === ' ' || e.key === 'Enter')) {
        e.preventDefault();
        finalizarIntro();
      }
    });
  }

  // =========================================================================
  // 1. DIBUJAR LÍNEA NORMAL CONECTORA ENTRE LOS 7 PUNTOS
  // =========================================================================

  actualizarLineaConectora() {
    if (!this.connectingPath) return;
    if (!this.cards || this.cards.length < 2) {
      this.connectingPath.setAttribute('d', '');
      return;
    }

    const panelRect = this.mainPanel.getBoundingClientRect();
    if (panelRect.width === 0 || panelRect.height === 0) return;

    // Obtener centros exactos de cada una de las 7 tarjetas
    const pts = this.cards.map(card => {
      const r = card.getBoundingClientRect();
      return {
        x: r.left + r.width / 2 - panelRect.left,
        y: r.top + r.height / 2 - panelRect.top
      };
    });

    // Fila superior: 1 -> 2 -> 3 -> 4
    let d = `M ${pts[0].x} ${pts[0].y}`;
    d += ` L ${pts[1].x} ${pts[1].y}`;
    d += ` L ${pts[2].x} ${pts[2].y}`;
    d += ` L ${pts[3].x} ${pts[3].y}`;

    // Conexión suave desde el punto 4 (fin fila 1) al punto 5 (inicio fila 2):
    const midY = (pts[3].y + pts[4].y) / 2 + 10;
    const cp1x = pts[3].x + 70;
    const cp2x = pts[4].x - 70;
    d += ` C ${cp1x} ${midY}, ${cp2x} ${midY}, ${pts[4].x} ${pts[4].y}`;

    // Fila inferior: 5 -> 6 -> 7
    d += ` L ${pts[5].x} ${pts[5].y}`;
    d += ` L ${pts[6].x} ${pts[6].y}`;

    this.connectingPath.setAttribute('d', d);
  }

  // =========================================================================
  // 2. ABRIR Y CARGAR ESCENA DE UN PUNTO
  // =========================================================================

  abrirPunto(index, pushHistory = true) {
    const data = window.PIZARRA_DATA;
    if (index < 0 || index >= data.ESTACIONES.length) return;

    this.currentStationIndex = index;
    this.visitedStations.add(index);
    this.guardarProgreso();

    const est = data.ESTACIONES[index];

    const enterScene = () => {
      this.reproducirSonido('whoosh_in');

      // Limpiar decorados, partículas y overlay previos
      this.currentBgAsset = null;
      if (this.stageParticles) this.stageParticles.innerHTML = '';
      if (this.stageDecorations) this.stageDecorations.innerHTML = '';
      this.setOverlay(null);

      // Iniciar narración en el primer paso (mostrarLineaNarracion cargará fondo y personajes dinámicos)
      this.currentLineIndex = 0;
      this.zoomedOverlay.classList.add('active');
      this.mostrarLineaNarracion(0);
      this.actualizarUI();

      // Sincronizar con el historial del navegador para soporte de flecha atrás y botón de ratón
      if (pushHistory) {
        try {
          history.pushState({ inScene: true, stationIndex: index }, '', '#punto-' + (index + 1));
        } catch (err) {
          console.warn('history.pushState no disponible:', err);
        }
      }
    };

    // Si es la primera vez que entra a este capítulo, mostrar título en grande con efecto máquina de escribir
    if (!this.shownChapterIntros.has(index)) {
      this.shownChapterIntros.add(index);
      this.guardarProgreso();
      this.mostrarChapterIntro(index, enterScene);
    } else {
      enterScene();
    }
  }

  mostrarChapterIntro(index, onComplete) {
    const est = window.PIZARRA_DATA.ESTACIONES[index];
    const text = est.titulo || "Recorrido: La Coagulación Sanguínea";
    const screen = document.getElementById('chapter-intro-screen');
    const textEl = document.getElementById('chapter-intro-text');
    const promptEl = document.getElementById('chapter-intro-prompt');

    if (!screen || !textEl) {
      onComplete();
      return;
    }

    screen.style.display = 'flex';
    screen.classList.remove('fade-out');
    textEl.textContent = '';
    if (promptEl) promptEl.classList.remove('visible');

    let i = 0;
    let isTyping = true;
    const timer = setInterval(() => {
      if (i < text.length) {
        textEl.textContent += text.charAt(i);
        i++;
      } else {
        clearInterval(timer);
        isTyping = false;
        if (promptEl) promptEl.classList.add('visible');
      }
    }, 28);

    let dismissed = false;
    const dismiss = () => {
      if (dismissed) return;
      if (isTyping) {
        clearInterval(timer);
        textEl.textContent = text;
        isTyping = false;
        if (promptEl) promptEl.classList.add('visible');
        return;
      }
      dismissed = true;
      screen.classList.add('fade-out');
      setTimeout(() => {
        screen.style.display = 'none';
        screen.removeEventListener('click', dismiss);
        window.removeEventListener('keydown', keyDismiss);
        onComplete();
      }, 450);
    };

    const keyDismiss = (e) => {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        dismiss();
      }
    };

    screen.addEventListener('click', dismiss);
    window.addEventListener('keydown', keyDismiss);
  }

  cerrarEscena(triggerHistory = false) {
    if (!this.zoomedOverlay.classList.contains('active')) return;

    if (this.calloutTimer) {
      clearTimeout(this.calloutTimer);
      this.calloutTimer = null;
    }

    this.reproducirSonido('whoosh_out');
    this.zoomedOverlay.classList.remove('active');
    this.setOverlay(null);
    if (this.stageParticles) this.stageParticles.innerHTML = '';
    if (this.stageDecorations) this.stageDecorations.innerHTML = '';
    this.cerrarFichaPersonaje();
    this.renderizarMapa(null);
    this.juegoBloqueo = false;
    this.actualizarUI();
    this.actualizarLineaConectora();

    // Si se cerró por botón o teclado/ratón, volver atrás en el historial si hay hash
    if (triggerHistory && window.location.hash) {
      try {
        history.back();
      } catch (err) {
        if (window.location.hash) history.replaceState(null, '', window.location.pathname);
      }
    }
  }

  // =========================================================================
  // DINAMISMO BIOLÓGICO: FONDOS, OVERLAYS, DECORADOS Y PARTÍCULAS
  // =========================================================================

  cambiarFondo(assetId, animClass = null) {
    if (!assetId) return;
    const data = window.PIZARRA_DATA;
    const src = data.ASSETS[assetId];
    if (!src) return;

    if (this.currentBgAsset === assetId) {
      if (animClass) {
        const activeEl = this.activeBg === 'A' ? this.bgA : this.bgB;
        if (activeEl) {
          activeEl.classList.remove(animClass);
          void activeEl.offsetWidth;
          activeEl.classList.add(animClass);
        }
      }
      return;
    }

    this.currentBgAsset = assetId;

    if (this.bgA && this.bgB) {
      const nextTarget = this.activeBg === 'A' ? this.bgB : this.bgA;
      const currentTarget = this.activeBg === 'A' ? this.bgA : this.bgB;

      nextTarget.src = src;
      const applyActive = () => {
        nextTarget.className = 'stage-hero-background active' + (animClass ? ' ' + animClass : '');
        currentTarget.className = 'stage-hero-background';
        this.activeBg = this.activeBg === 'A' ? 'B' : 'A';
        this.stageBg = nextTarget;
      };

      if (nextTarget.complete && nextTarget.naturalWidth > 0) {
        applyActive();
      } else {
        nextTarget.onload = applyActive;
      }
    } else if (this.stageBg) {
      this.stageBg.src = src;
      this.stageBg.className = 'stage-hero-background active' + (animClass ? ' ' + animClass : '');
    }
  }

  setOverlay(overlayAssetId) {
    if (!this.bgOverlay) return;
    if (overlayAssetId && window.PIZARRA_DATA.ASSETS[overlayAssetId]) {
      this.bgOverlay.src = window.PIZARRA_DATA.ASSETS[overlayAssetId];
      this.bgOverlay.classList.add('visible');
    } else {
      this.bgOverlay.classList.remove('visible');
    }
  }

  aplicarShakeStage() {
    if (!this.zoomedOverlay) return;
    this.zoomedOverlay.classList.remove('stage-shake');
    void this.zoomedOverlay.offsetWidth;
    this.zoomedOverlay.classList.add('stage-shake');
  }

  crearParticulas(burstConfig) {
    if (!burstConfig || !this.stageParticles) return;
    const x = (burstConfig.x || 0.5) * 100;
    const y = (burstConfig.y || 0.5) * 100;
    const count = burstConfig.tipo === 'gold' ? 22 : 16;

    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.className = 'stage-particle';
      p.style.left = `${x}%`;
      p.style.top = `${y}%`;

      const angle = (Math.PI * 2 / count) * i + (Math.random() - 0.5) * 0.5;
      const dist = 30 + Math.random() * (burstConfig.tipo === 'gold' ? 90 : 65);
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist;
      p.style.setProperty('--dx', `${dx}px`);
      p.style.setProperty('--dy', `${dy}px`);

      if (burstConfig.tipo === 'gold') {
        p.style.width = '10px';
        p.style.height = '10px';
        p.style.backgroundColor = '#fbbf24';
        p.style.boxShadow = '0 0 10px #f59e0b';
      } else if (burstConfig.tipo === 'aerosol') {
        p.style.width = '6px';
        p.style.height = '6px';
        p.style.backgroundColor = 'rgba(255, 255, 255, 0.85)';
        p.style.boxShadow = '0 0 8px rgba(255, 255, 255, 0.6)';
      } else {
        p.style.width = '8px';
        p.style.height = '8px';
        p.style.backgroundColor = '#38bdf8';
        p.style.boxShadow = '0 0 8px rgba(56, 189, 248, 0.8)';
      }

      this.stageParticles.appendChild(p);
      setTimeout(() => p.remove(), 850);
    }
    this.reproducirSonido('pop');
  }

  renderizarDecorados(decoradoTipo) {
    if (!this.stageDecorations) return;
    this.stageDecorations.innerHTML = '';
    this.juegoBloqueo = false;
    if (!decoradoTipo) return;

    if (decoradoTipo === 'portada') {
      const box = document.createElement('div');
      box.className = 'portada-decor';
      box.innerHTML = `
        <svg class="portada-gota" viewBox="0 0 100 130" width="150" height="195" aria-hidden="true">
          <path d="M50 6 C50 6 12 56 12 84 a38 38 0 0 0 76 0 C88 56 50 6 50 6 Z" fill="#e11d48" stroke="#9f1239" stroke-width="4"/>
          <path d="M30 80 a20 20 0 0 0 14 22" fill="none" stroke="#fda4af" stroke-width="6" stroke-linecap="round"/>
        </svg>
        <svg class="portada-tirita" viewBox="0 0 200 70" width="260" height="91" aria-hidden="true">
          <g transform="rotate(-14 100 35)">
            <rect x="8" y="12" width="184" height="46" rx="23" fill="#f5c9a0" stroke="#c28e5c" stroke-width="3"/>
            <rect x="72" y="12" width="56" height="46" fill="#fde7cf" stroke="#c28e5c" stroke-width="2"/>
            <circle cx="30" cy="25" r="2.5" fill="#c28e5c"/><circle cx="30" cy="45" r="2.5" fill="#c28e5c"/>
            <circle cx="170" cy="25" r="2.5" fill="#c28e5c"/><circle cx="170" cy="45" r="2.5" fill="#c28e5c"/>
          </g>
        </svg>
        <button class="portada-btn" type="button">Empezar</button>`;
      box.querySelector('.portada-btn').addEventListener('click', (ev) => {
        ev.stopPropagation();
        this.avanzarNarracion();
      });
      this.stageDecorations.appendChild(box);
    } else if (decoradoTipo === 'equilibrio') {
      const banner = document.createElement('div');
      banner.className = 'two-paths-banner';
      banner.innerHTML = `
        <div class="path-badge innata">
          <div class="path-title">Falta algún factor</div>
          <div class="path-desc">🩸 Sangramos de más (hemofilias)</div>
        </div>
        <div class="path-badge adaptativa">
          <div class="path-title">Sobra o no se apaga</div>
          <div class="path-desc">🧱 Coagulamos de más: trombos, infarto, ictus</div>
        </div>`;
      this.stageDecorations.appendChild(banner);
    } else if (decoradoTipo === 'juego_zonas') {
      this.renderizarJuego();
    } else if (decoradoTipo === 'final') {
      const box = document.createElement('div');
      box.className = 'final-botones';
      box.innerHTML = `
        <button class="final-btn" id="btn-reiniciar" type="button">Reiniciar</button>
        <button class="final-btn principal" id="btn-resumen" type="button">Ver infografía resumen</button>`;
      box.querySelector('#btn-reiniciar').addEventListener('click', (ev) => {
        ev.stopPropagation();
        this.reproducirSonido('click');
        this.mostrarLineaNarracion(0);
      });
      box.querySelector('#btn-resumen').addEventListener('click', (ev) => {
        ev.stopPropagation();
        this.abrirResumen();
      });
      this.stageDecorations.appendChild(box);
    }
  }

  // Mapa de las tres zonas (extrínseca / intrínseca / común) con los factores ya presentados
  renderizarMapa(m) {
    let el = document.getElementById('pathway-map');
    if (!el) {
      el = document.createElement('div');
      el.id = 'pathway-map';
      this.zoomedOverlay.appendChild(el);
    }
    if (!m) {
      el.style.display = 'none';
      el.innerHTML = '';
      this._mapaPrev = new Set();
      return;
    }
    const data = window.PIZARRA_DATA;
    const prev = this._mapaPrev || new Set();
    const zonas = [
      ['extrinseca', 'Vía extrínseca', 'Arranca con algo de fuera de la sangre'],
      ['intrinseca', 'Vía intrínseca', 'Arranca con algo de dentro'],
      ['comun', 'Vía común', 'Aquí se juntan y se fabrica la fibrina']
    ];
    const icono = (k) => {
      const f = data.MAPA[k];
      return `<div class="mapa-icon ${prev.has(k) ? '' : 'nuevo'}" title="Factor ${f.rom}"><img src="${data.ASSETS[f.img]}" alt="Factor ${f.rom}"><span>${f.rom}</span></div>`;
    };
    let html = `<div class="mapa-zonas">`;
    zonas.forEach(([id, nombre, desc]) => {
      const ks = m.factores.filter(k => data.MAPA[k].zona === id);
      html += `<div class="mapa-zona ${id}"><div class="mapa-zona-titulo">${nombre}</div>${m.grande ? `<div class="mapa-zona-desc">${desc}</div>` : ''}<div class="mapa-iconos">${ks.map(icono).join('')}</div></div>`;
    });
    html += `</div>`;
    const todas = m.factores.filter(k => data.MAPA[k].zona === 'todas');
    html += `<div class="mapa-todas ${todas.length ? 'activa' : ''}"><span>Todas las vías</span>${todas.map(icono).join('')}</div>`;
    el.className = m.grande ? 'big' : 'mini';
    el.innerHTML = html;
    el.style.display = 'block';
    this._mapaPrev = new Set(m.factores);
  }

  // ----- Minijuego: ¿dónde actúa? (arrastrar fichas a su zona; pointer events) -----
  renderizarJuego() {
    const data = window.PIZARRA_DATA;
    const J = data.JUEGO;
    this.juegoBloqueo = true;
    this.juegoColocadas = 0;
    const wrap = document.createElement('div');
    wrap.className = 'juego-wrap';
    wrap.innerHTML = `
      <div class="juego-zonas">
        ${J.zonas.map(z => `<div class="juego-zona ${z.id}" data-zona="${z.id}"><div class="jz-titulo">${z.nombre}</div><div class="jz-desc">${z.desc}</div><div class="jz-slots"></div></div>`).join('')}
      </div>
      <div class="juego-bandeja"></div>
      <div class="juego-pie"><span class="juego-contador">0 / ${J.fichas.length}</span><button class="juego-saltar" type="button">Saltar</button></div>
      <svg class="juego-fibrina" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"></svg>
      <div class="juego-exito">¡Coágulo formado!</div>`;
    this.stageDecorations.appendChild(wrap);
    this.juegoEl = wrap;

    const bandeja = wrap.querySelector('.juego-bandeja');
    const fichas = J.fichas.slice();
    for (let i = fichas.length - 1; i > 0; i--) {
      const r = (i * 7 + 3) % (i + 1);
      [fichas[i], fichas[r]] = [fichas[r], fichas[i]];
    }
    fichas.forEach(f => {
      const chip = document.createElement('div');
      chip.className = 'juego-ficha';
      chip.dataset.key = f.key;
      chip.dataset.zona = f.zona;
      chip.innerHTML = `<img src="${data.ASSETS[f.img]}" alt="Factor ${f.rom}" draggable="false"><span>${f.rom}</span>`;
      this.activarFicha(chip, wrap);
      bandeja.appendChild(chip);
    });
    wrap.querySelector('.juego-saltar').addEventListener('click', (ev) => {
      ev.stopPropagation();
      wrap.querySelectorAll('.juego-ficha:not(.colocada)').forEach(c => this.juegoColocar(c, c.dataset.zona, wrap));
    });
  }

  activarFicha(chip, wrap) {
    let drag = null;
    chip.addEventListener('pointerdown', (e) => {
      if (chip.classList.contains('colocada') || chip.classList.contains('error')) return;
      e.preventDefault();
      try { chip.setPointerCapture(e.pointerId); } catch (err) {}
      drag = { sx: e.clientX, sy: e.clientY };
      chip.classList.add('arrastrando');
      chip.style.transition = 'none';
    });
    chip.addEventListener('pointermove', (e) => {
      if (!drag) return;
      chip.style.transform = `translate(${e.clientX - drag.sx}px, ${e.clientY - drag.sy}px) scale(1.15)`;
    });
    const soltar = (e) => {
      if (!drag) return;
      drag = null;
      chip.classList.remove('arrastrando');
      try { chip.releasePointerCapture(e.pointerId); } catch (err) {}
      const els = document.elementsFromPoint(e.clientX, e.clientY);
      const zona = els.find(n => n.classList && n.classList.contains('juego-zona'));
      if (zona && zona.dataset.zona === chip.dataset.zona) {
        this.juegoColocar(chip, zona.dataset.zona, wrap);
      } else if (zona) {
        this.reproducirSonido('whoosh_out');
        chip.classList.add('error');
        setTimeout(() => {
          chip.classList.remove('error');
          chip.style.transition = 'transform 0.3s ease';
          chip.style.transform = '';
        }, 480);
      } else {
        chip.style.transition = 'transform 0.3s ease';
        chip.style.transform = '';
      }
    };
    chip.addEventListener('pointerup', soltar);
    chip.addEventListener('pointercancel', soltar);
  }

  juegoColocar(chip, zonaId, wrap) {
    const slots = wrap.querySelector(`.juego-zona[data-zona="${zonaId}"] .jz-slots`);
    if (!slots || chip.classList.contains('colocada')) return;
    chip.style.transition = 'none';
    chip.style.transform = '';
    chip.classList.add('colocada');
    slots.appendChild(chip);
    this.reproducirSonido('pop');
    this.juegoColocadas = (this.juegoColocadas || 0) + 1;
    const total = window.PIZARRA_DATA.JUEGO.fichas.length;
    wrap.querySelector('.juego-contador').textContent = `${this.juegoColocadas} / ${total}`;
    if (this.juegoColocadas >= total) this.juegoCompletar(wrap);
  }

  juegoCompletar(wrap) {
    this.juegoBloqueo = false;
    const svg = wrap.querySelector('.juego-fibrina');
    let paths = '';
    for (let i = 0; i < 9; i++) {
      const a = 4 + i * 11.5;
      paths += `<path class="hilo" style="animation-delay:${i * 0.12}s" d="M${a} 2 Q${50 + (i - 4) * 4} 50 ${100 - a} 98"/>`;
      paths += `<path class="hilo" style="animation-delay:${0.5 + i * 0.12}s" d="M${100 - a} 2 Q${50 - (i - 4) * 4} 50 ${a} 98"/>`;
    }
    svg.innerHTML = paths;
    wrap.classList.add('completado');
    const sal = wrap.querySelector('.juego-saltar');
    if (sal) sal.style.display = 'none';
    this.reproducirSonido('chime');
  }

  avisarJuego() {
    if (!this.juegoEl) return;
    const pie = this.juegoEl.querySelector('.juego-pie');
    if (pie) { pie.classList.remove('aviso'); void pie.offsetWidth; pie.classList.add('aviso'); }
  }

  // ----- Infografía resumen -----
  abrirResumen() {
    const data = window.PIZARRA_DATA;
    const t = document.getElementById('summary-table');
    t.innerHTML = '<thead><tr><th>Factor</th><th>Vía</th><th>Qué hace</th></tr></thead><tbody>' +
      data.RESUMEN.map(r => `<tr class="${r.via === '—' ? 'inexistente' : ''}"><td><b>${r.rom}</b> · ${r.nombre}</td><td>${r.via}</td><td>${r.que}</td></tr>`).join('') + '</tbody>';
    document.getElementById('summary-modal').classList.add('active');
    this.reproducirSonido('pop');
  }

  cerrarResumen() {
    const m = document.getElementById('summary-modal');
    if (m) m.classList.remove('active');
  }

  renderizarCallout(config) {
    if (!config || !this.stageDecorations) return;
    const prev = this.stageDecorations.querySelector('.character-spotlight-callout');
    if (prev) prev.remove();

    const calloutEl = document.createElement('div');
    calloutEl.className = 'character-spotlight-callout';
    calloutEl.style.left = `${(config.x || 0.38) * 100}%`;
    calloutEl.style.top = `${(config.y || 0.44) * 100}%`;

    const arrowDir = config.flechaDir || 'up';
    let arrowHtml = '';
    if (arrowDir === 'up') {
      calloutEl.classList.add('dir-up');
      arrowHtml = `
        <div class="callout-arrow dir-up">
          <svg width="30" height="28" viewBox="0 0 30 28" fill="none">
            <path d="M15 26 V6" stroke="#facc15" stroke-width="4.5" stroke-linecap="round"/>
            <polygon points="6,9 15,2 24,9" fill="#facc15"/>
          </svg>
        </div>
      `;
      calloutEl.innerHTML = `
        ${arrowHtml}
        <div class="callout-bubble">
          <span class="callout-title">${config.texto}</span>
        </div>
      `;
    } else if (arrowDir === 'right') {
      calloutEl.classList.add('dir-right');
      arrowHtml = `
        <div class="callout-arrow dir-right">
          <svg width="68" height="28" viewBox="0 0 68 28" fill="none">
            <path d="M4 14 H52" stroke="#facc15" stroke-width="4.5" stroke-linecap="round"/>
            <polygon points="50,5 66,14 50,23" fill="#facc15"/>
          </svg>
        </div>
      `;
      calloutEl.innerHTML = `
        <div class="callout-bubble">
          <span class="callout-title">${config.texto}</span>
        </div>
        ${arrowHtml}
      `;
    } else {
      calloutEl.innerHTML = `
        <div class="callout-bubble">
          <span class="callout-title">${config.texto}</span>
        </div>
      `;
    }

    this.stageDecorations.appendChild(calloutEl);
    this.reproducirSonido('chime');
  }

  renderizarPersonajesPaso(personajes, est) {
    if (!this.stageChars) return;
    this.stageChars.innerHTML = '';
    if (!personajes || personajes.length === 0) return;

    const data = window.PIZARRA_DATA;
    personajes.forEach(p => {
      const charEl = document.createElement('div');
      charEl.className = 'stage-character-item';
      charEl.style.left = `${p.x * 100}%`;
      charEl.style.top = `${p.y * 100}%`;

      // Capa de movimiento de entrada independiente
      const motionEl = document.createElement('div');
      const enterCls = p.entra ? `anim-enter-${p.entra}` : '';
      const shakeCls = p.shake ? 'char-shaking' : '';
      motionEl.className = `stage-character-motion ${enterCls} ${shakeCls}`.trim();

      // Capa de animación continua (idle)
      const innerEl = document.createElement('div');
      const animCls = p.anim ? `anim-${p.anim}` : 'anim-float';
      innerEl.className = `stage-character-inner ${animCls}${p.tachado ? ' tachado' : ''}`;

      const imgSrc = data.ASSETS[p.img];
      const imgEl = document.createElement('img');
      imgEl.src = imgSrc;
      imgEl.alt = p.nombre;

      // Tamaño duplicado en pantalla para protagonismo visual máximo,
      // EXCEPTO para la célula madre hematopoyética multipotente (P08) según instrucción explícita del usuario
      const isStemCell = (p.id === 'celula_madre' || p.img === 'P08');
      const numChars = personajes ? personajes.length : 1;
      let baseMin, baseVh, baseMax, maxW;

      if (isStemCell) {
        // La célula madre conserva su escala equilibrada para los esquemas de la médula
        baseMin = 190;
        baseVh = 25;
        baseMax = 260;
        maxW = 340;
      } else if (numChars >= 5) {
        // Escenas con 5 células alineadas (ej. paso 19 en la cinta de la fábrica)
        baseMin = 210;
        baseVh = 27;
        baseMax = 270;
        maxW = 300;
      } else if (numChars === 4) {
        // Escenas con 4 células (ej. paso 21, paso 30)
        baseMin = 260;
        baseVh = 33;
        baseMax = 330;
        maxW = 360;
      } else if (numChars === 3) {
        // Escenas con 3 células (ej. paso 5, paso 22)
        baseMin = 320;
        baseVh = 40;
        baseMax = 410;
        maxW = 460;
      } else {
        // Escenas con 1 o 2 elementos (antígeno, virus, epitelial, plasmática, macrófago, CD8, etc.)
        // TAMAÑO DUPLICADO EN PANTALLA
        baseMin = 420;
        baseVh = 52;
        baseMax = 550;
        maxW = 720;
      }

      let scaleMult = (typeof p.scale === 'number' && p.scale >= 0.5) ? p.scale : 1;
      const finalMin = Math.round(baseMin * (scaleMult >= 1.5 ? scaleMult : (0.85 + scaleMult * 0.15)));
      const finalVh = Math.round(baseVh * (scaleMult >= 1.5 ? scaleMult : (0.85 + scaleMult * 0.15)));
      const finalMax = Math.round(baseMax * (scaleMult >= 1.5 ? scaleMult : (0.85 + scaleMult * 0.15)));
      const finalMaxW = Math.round(maxW * (scaleMult >= 1.5 ? scaleMult : (0.85 + scaleMult * 0.15)));

      imgEl.style.height = `clamp(${finalMin}px, ${finalVh}vh, ${finalMax}px)`;
      imgEl.style.maxWidth = `${finalMaxW}px`;

      innerEl.appendChild(imgEl);

      // Mostrar badge de nombre si no está explícitamente desactivado
      if (!p.sinBadge) {
        const badge = document.createElement('span');
        badge.className = 'stage-character-badge';
        badge.textContent = p.nombre;
        innerEl.appendChild(badge);
      }

      motionEl.appendChild(innerEl);
      charEl.appendChild(motionEl);

      charEl.addEventListener('click', (e) => {
        e.stopPropagation();
        this.abrirFichaPersonaje(p, est);
      });

      this.stageChars.appendChild(charEl);

      if (p.entra === 'pop' || p.entra === 'zoom' || p.entra === 'slideRight') {
        this.reproducirSonido('pop');
      }
    });
  }

  mostrarLineaNarracion(index) {
    const est = window.PIZARRA_DATA.ESTACIONES[this.currentStationIndex];
    if (!est || !est.narracion || index >= est.narracion.length) {
      this.completarPunto();
      return;
    }

    this.currentLineIndex = index;
    const totalLines = est.narracion.length;
    if (this.narrCounter) this.narrCounter.textContent = `${index + 1} / ${totalLines}`;
    if (this.speakerTag) this.speakerTag.textContent = `NARRADOR · ${est.faseNombre}`;

    // Limpiar temporizador de callout previo y callouts huérfanos
    if (this.calloutTimer) {
      clearTimeout(this.calloutTimer);
      this.calloutTimer = null;
    }
    if (this.stageDecorations) {
      const prevCallout = this.stageDecorations.querySelector('.character-spotlight-callout');
      if (prevCallout) prevCallout.remove();
    }

    // Ejecutar dinamismo biológico de la escena (si la estación define pasos específicos)
    if (est.pasos && est.pasos[index]) {
      const paso = est.pasos[index];
      this.cambiarFondo(paso.fondo, paso.fondoAnim);
      this.setOverlay(paso.overlay);
      if (paso.shakeStage) this.aplicarShakeStage();
      if (paso.burst) this.crearParticulas(paso.burst);
      this.renderizarDecorados(paso.decorado || null);
      this.renderizarMapa(paso.mapa || null);
      this.renderizarPersonajesPaso(paso.personajes || [], est);

      // Si el paso tiene un cartel destacado / flecha indicadora
      if (paso.callout) {
        this.calloutTimer = setTimeout(() => {
          this.renderizarCallout(paso.callout);
        }, paso.callout.delay || 650);
      }
    } else {
      // Fallback para estaciones estándar
      this.cambiarFondo(est.fondo);
      this.setOverlay(null);
      this.renderizarDecorados(null);
      this.renderizarPersonajesPaso(est.personajes || [], est);
    }

    const text = est.narracion[index];
    this.currentFullLine = text;

    if (this.typewriterTimer) clearInterval(this.typewriterTimer);
    this.isTyping = true;
    this.narrTextEl.innerHTML = '';
    let charIdx = 0;

    const speed = 18;
    this.typewriterTimer = setInterval(() => {
      if (charIdx < text.length) {
        if (text.charAt(charIdx) === '<') {
          const closeIdx = text.indexOf('>', charIdx);
          if (closeIdx !== -1) {
            charIdx = closeIdx + 1;
          } else {
            charIdx++;
          }
        } else {
          charIdx++;
        }
        this.narrTextEl.innerHTML = text.substring(0, charIdx);
      } else {
        clearInterval(this.typewriterTimer);
        this.typewriterTimer = null;
        this.isTyping = false;
        this.narrTextEl.innerHTML = text;
      }
    }, speed);

    // Estado del botón anterior
    if (this.btnPrev) {
      if (index === 0) {
        this.btnPrev.disabled = true;
        this.btnPrev.classList.add('disabled');
      } else {
        this.btnPrev.disabled = false;
        this.btnPrev.classList.remove('disabled');
      }
    }

    if (index === totalLines - 1) {
      this.btnContinue.textContent = 'Volver al Inicio';
    } else {
      this.btnContinue.textContent = 'Siguiente';
    }
  }

  avanzarNarracion() {
    if (this.isTyping) {
      clearInterval(this.typewriterTimer);
      this.typewriterTimer = null;
      this.isTyping = false;
      this.narrTextEl.innerHTML = this.currentFullLine;
      this.reproducirSonido('click');
      return;
    }

    if (this.juegoBloqueo) { this.avisarJuego(); return; }
    this.reproducirSonido('click');
    const est = window.PIZARRA_DATA.ESTACIONES[this.currentStationIndex];
    if (this.currentLineIndex < est.narracion.length - 1) {
      this.mostrarLineaNarracion(this.currentLineIndex + 1);
    } else {
      this.completarPunto();
    }
  }

  retrocederNarracion() {
    if (this.isTyping) {
      clearInterval(this.typewriterTimer);
      this.typewriterTimer = null;
      this.isTyping = false;
    }
    if (this.currentLineIndex > 0) {
      this.reproducirSonido('click');
      this.mostrarLineaNarracion(this.currentLineIndex - 1);
    }
  }

  completarPunto() {
    this.reproducirSonido('chime');
    const nextIdx = this.currentStationIndex + 1;
    if (nextIdx < window.PIZARRA_DATA.ESTACIONES.length) {
      this.currentStationIndex = nextIdx;
    }
    this.cerrarEscena(true);
  }

  // =========================================================================
  // 3. FICHA EDUCATIVA DE PERSONAJE
  // =========================================================================

  abrirFichaPersonaje(p, est) {
    this.reproducirSonido('pop');
    const modal = document.getElementById('character-detail-modal');
    const imgEl = document.getElementById('modal-char-img');
    const titleEl = document.getElementById('modal-char-title');

    if (imgEl) imgEl.src = window.PIZARRA_DATA.ASSETS[p.img];
    if (titleEl) titleEl.textContent = p.nombre;
    const fichaEl = document.getElementById('modal-char-ficha');
    if (fichaEl) {
      const f = p.ficha;
      let html = '';
      if (f) {
        if (f.nota) html += `<div class="ficha-nota">${f.nota}</div>`;
        (f.items || []).forEach(it => {
          html += `<div class="ficha-row"><span class="ficha-k">${it.ic ? it.ic + ' ' : ''}${it.k}</span><span class="ficha-v">${it.v}</span></div>`;
        });
        if (f.leyenda) html += `<div class="ficha-leyenda">${f.leyenda}</div>`;
      } else if (p.desc) {
        html = `<div class="ficha-row"><span class="ficha-v">${p.desc}</span></div>`;
      }
      fichaEl.innerHTML = html;
    }
    modal.classList.add('active');
  }

  cerrarFichaPersonaje() {
    const modal = document.getElementById('character-detail-modal');
    if (modal && modal.classList.contains('active')) {
      this.reproducirSonido('click');
      modal.classList.remove('active');
    }
  }

  // =========================================================================
  // 4. EVENT LISTENERS
  // =========================================================================

  setupEventListeners() {
    window.addEventListener('resize', () => {
      this.actualizarLineaConectora();
    });

    // Clic en las tarjetas de la cuadrícula
    this.cards.forEach((card, idx) => {
      card.addEventListener('click', () => {
        this.abrirPunto(idx, true);
      });
    });

    // Botón en pantalla volver al panel
    this.btnBackToPanel.addEventListener('click', (e) => {
      e.stopPropagation();
      this.cerrarEscena(true);
    });

    // Avanzar narración
    this.narrationBox.addEventListener('click', () => this.avanzarNarracion());
    this.btnContinue.addEventListener('click', (e) => {
      e.stopPropagation();
      this.avanzarNarracion();
    });

    // Retroceder narración con botón Anterior
    if (this.btnPrev) {
      this.btnPrev.addEventListener('click', (e) => {
        e.stopPropagation();
        this.retrocederNarracion();
      });
    }

    const sm = document.getElementById('summary-modal');
    if (sm) {
      sm.addEventListener('click', (ev) => { if (ev.target === sm || ev.target.id === 'btn-close-summary') this.cerrarResumen(); });
    }

    // Cerrar modal personaje
    document.getElementById('btn-close-modal-char').addEventListener('click', () => {
      this.cerrarFichaPersonaje();
    });
    document.getElementById('character-detail-modal').addEventListener('click', () => {
      this.cerrarFichaPersonaje();
    });

    // --- NAVEGACIÓN HACIA ATRÁS ---

    // 1. Flecha atrás del navegador (History API popstate)
    window.addEventListener('popstate', () => {
      if (this.zoomedOverlay.classList.contains('active')) {
        this.cerrarEscena(false);
      }
      this.cerrarFichaPersonaje();
    });

    // 2. Botón del ratón para volver atrás
    // Botón físico 3 (botón lateral "Atrás" de ratones de 4/5 botones)
    const handleMouseBackButton = (e) => {
      if (e.button === 3) {
        if (this.zoomedOverlay.classList.contains('active')) {
          e.preventDefault();
          e.stopPropagation();
          this.cerrarEscena(true);
        }
      }
    };
    window.addEventListener('mouseup', handleMouseBackButton);
    window.addEventListener('auxclick', handleMouseBackButton);
    window.addEventListener('pointerdown', handleMouseBackButton);

    // Clic secundario (botón derecho del ratón) dentro de la escena para volver atrás
    this.zoomedOverlay.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.cerrarEscena(true);
    });

    // 3. Teclado: Navegación de diapositivas (Flechas / Espacio / Escape)
    window.addEventListener('keydown', (e) => {
      const isSceneOpen = this.zoomedOverlay.classList.contains('active');
      const modalChar = document.getElementById('character-detail-modal');
      const isCharModalOpen = modalChar && modalChar.classList.contains('active');

      if (!isSceneOpen && !isCharModalOpen) {
        if (this.introScreen && this.introScreen.style.display !== 'none') return;
      }

      const sm2 = document.getElementById('summary-modal');
      if (sm2 && sm2.classList.contains('active')) {
        if (e.key === 'Escape') { e.preventDefault(); this.cerrarResumen(); }
        return;
      }
      if (e.key === 'ArrowLeft' || e.key === 'Backspace' || e.key === 'Escape') {
        if (isCharModalOpen) {
          e.preventDefault();
          this.cerrarFichaPersonaje();
          return;
        }
        if (isSceneOpen) {
          e.preventDefault();
          if (e.key === 'Escape') {
            this.cerrarEscena(true);
          } else if (this.currentLineIndex > 0) {
            this.retrocederNarracion();
          } else {
            this.cerrarEscena(true);
          }
        }
      } else if (e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowRight') {
        if (isSceneOpen && !isCharModalOpen) {
          e.preventDefault();
          this.avanzarNarracion();
        }
      }
    });
  }

  actualizarUI() {
    this.cards.forEach((card, idx) => {
      const isVisited = this.visitedStations.has(idx);
      const isCurrent = idx === this.currentStationIndex;

      card.classList.remove('current-active', 'completed');
      if (isVisited) card.classList.add('completed');
      if (isCurrent) card.classList.add('current-active');
    });
  }

  // =========================================================================
  // 5. AUDIO WEBAUDIO (FAIL-PROOF)
  // =========================================================================

  reproducirSonido(tipo) {
    if (!this.soundEnabled) return;
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      if (!this.audioCtx) this.audioCtx = new AudioContext();
      if (this.audioCtx.state === 'suspended') this.audioCtx.resume();

      const ctx = this.audioCtx;
      const now = ctx.currentTime;

      if (tipo === 'whoosh_in') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(140, now);
        osc.frequency.exponentialRampToValueAtTime(520, now + 0.35);
        gain.gain.setValueAtTime(0.01, now);
        gain.gain.linearRampToValueAtTime(0.18, now + 0.15);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.45);
      } else if (tipo === 'whoosh_out') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(460, now);
        osc.frequency.exponentialRampToValueAtTime(130, now + 0.35);
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.4);
      } else if (tipo === 'chime') {
        [523.25, 659.25, 783.99, 1046.50].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.value = freq;
          gain.gain.setValueAtTime(0, now + i * 0.08);
          gain.gain.linearRampToValueAtTime(0.09, now + i * 0.08 + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.4);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + i * 0.08);
          osc.stop(now + i * 0.08 + 0.45);
        });
      } else if (tipo === 'click') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(600, now);
        gain.gain.setValueAtTime(0.04, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.07);
      } else if (tipo === 'pop') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(350, now);
        osc.frequency.exponentialRampToValueAtTime(800, now + 0.09);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.13);
      }
    } catch (err) {
      console.warn('Audio:', err);
    }
  }

  // =========================================================================
  // 6. PERSISTENCIA
  // =========================================================================

  guardarProgreso() {
    try {
      const data = {
        visited: Array.from(this.visitedStations),
        current: this.currentStationIndex,
        shownIntros: Array.from(this.shownChapterIntros)
      };
      localStorage.setItem('pizarra_inmuno_save', JSON.stringify(data));
    } catch (e) {}
  }

  cargarProgreso() {
    try {
      const saved = localStorage.getItem('pizarra_inmuno_save');
      if (saved) {
        const data = JSON.parse(saved);
        if (data.visited) this.visitedStations = new Set(data.visited);
        if (typeof data.current === 'number') this.currentStationIndex = data.current;
        if (data.shownIntros) this.shownChapterIntros = new Set(data.shownIntros);
      }
    } catch (e) {}
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.appPizarra = new PizarraEngine();
});
