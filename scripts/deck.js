(function () {
  const slides = window.MIND_MANAS_SLIDES || [];
  const total = slides.length;
  let currentIndex = 0;
  let idleTimer = null;

  const deckApp = document.getElementById('deckApp');
  const stageWrapper = document.getElementById('stageWrapper');
  const slidesStage = document.getElementById('slidesStage');
  const progressFill = document.getElementById('progressFill');
  const slideCounter = document.getElementById('slideCounter');
  const btnPrev = document.getElementById('btnPrev');
  const btnNext = document.getElementById('btnNext');
  const btnRestart = document.getElementById('btnRestart');
  const btnFullscreen = document.getElementById('btnFullscreen');
  const btnNotes = document.getElementById('btnNotes');
  const btnOverview = document.getElementById('btnOverview');
  const btnPrint = document.getElementById('btnPrint');
  const presenterHud = document.getElementById('presenterHud');
  const notesDrawer = document.getElementById('notesDrawer');
  const notesBody = document.getElementById('notesBody');
  const notesMeta = document.getElementById('notesMeta');
  const overviewModal = document.getElementById('overviewModal');
  const overviewGrid = document.getElementById('overviewGrid');
  const btnCloseOverview = document.getElementById('btnCloseOverview');

  function mountSlides() {
    slidesStage.innerHTML = slides.map((s) => s.render()).join('');

    // Wire interactive cards (Slide 02 questions + pose swap, Slide 11 choices)
    slidesStage.querySelectorAll('[data-interactive-card]').forEach((card) => {
      card.addEventListener('click', () => {
        const group = card.parentElement;
        const wasActive = card.classList.contains('is-active') || card.classList.contains('is-selected');
        group.querySelectorAll('[data-interactive-card]').forEach((el) => {
          el.classList.remove('is-active', 'is-selected');
        });
        if (!wasActive) {
          card.classList.add(card.classList.contains('choice-btn') ? 'is-active' : 'is-selected');
        }

        // If the card specifies a target mascot scene pose (Slide 02), swap it smoothly
        const poseSrc = card.dataset.poseSrc;
        const poseAlt = card.dataset.poseAlt;
        if (poseSrc) {
          const slideEl = card.closest('.slide');
          const poseImg = slideEl?.querySelector('[data-pose-target]');
          if (poseImg) {
            const targetSrc = wasActive ? poseImg.dataset.defaultSrc : poseSrc;
            const targetAlt = wasActive ? poseImg.dataset.defaultAlt : (poseAlt || poseImg.alt);
            if (poseImg.getAttribute('src') !== targetSrc) {
              poseImg.style.opacity = '0.35';
              setTimeout(() => {
                poseImg.setAttribute('src', targetSrc);
                poseImg.setAttribute('alt', targetAlt);
                poseImg.style.opacity = '1';
              }, 120);
            }
          }
        }
      });
    });

    overviewGrid.innerHTML = slides
      .map(
        (s, idx) => `
      <button type="button" class="overview-tile" data-jump="${idx}">
        <div class="overview-tile-num">SLIDE ${String(s.number).padStart(2, '0')}</div>
        <div class="overview-tile-title">${s.title}</div>
        <div class="overview-tile-time">Suggested pacing: ${s.durationHint}</div>
      </button>
    `
      )
      .join('');

    overviewGrid.querySelectorAll('[data-jump]').forEach((tile) => {
      tile.addEventListener('click', () => {
        goTo(Number(tile.dataset.jump));
        overviewModal.classList.remove('is-open');
      });
    });
  }

  function updateStageScale() {
    const isFullscreen = Boolean(document.fullscreenElement);
    deckApp.classList.toggle('is-fullscreen', isFullscreen);

    const pad = isFullscreen ? 0 : 28;
    const vw = window.innerWidth - pad;
    const vh = window.innerHeight - pad;
    const scale = Math.min(vw / 1280, vh / 720);
    stageWrapper.style.transform = `scale(${scale})`;
  }

  function renderState() {
    const slideEls = slidesStage.querySelectorAll('.slide');
    slideEls.forEach((el, idx) => {
      el.classList.toggle('is-active', idx === currentIndex);
      el.classList.toggle('is-prev', idx < currentIndex);
    });

    const numStr = String(currentIndex + 1).padStart(2, '0');
    const totalStr = String(total).padStart(2, '0');
    slideCounter.textContent = `${numStr} / ${totalStr}`;
    progressFill.style.width = `${((currentIndex + 1) / total) * 100}%`;

    btnPrev.disabled = currentIndex === 0;
    btnNext.disabled = currentIndex === total - 1;

    const currentSlide = slides[currentIndex];
    if (currentSlide) {
      notesMeta.textContent = `Slide ${numStr} • ${currentSlide.title} (${currentSlide.durationHint})`;
      notesBody.textContent = currentSlide.notes;
    }

    overviewGrid.querySelectorAll('.overview-tile').forEach((tile, idx) => {
      tile.classList.toggle('is-current', idx === currentIndex);
    });

    // Update URL hash cleanly without adding history spam
    if (history.replaceState) {
      history.replaceState(null, '', `#slide-${numStr}`);
    }
  }

  function goTo(index) {
    const clamped = Math.max(0, Math.min(total - 1, index));
    if (clamped !== currentIndex || slidesStage.querySelector('.slide.is-active') === null) {
      currentIndex = clamped;
      renderState();
    }
  }

  function next() {
    if (currentIndex < total - 1) goTo(currentIndex + 1);
  }

  function prev() {
    if (currentIndex > 0) goTo(currentIndex - 1);
  }

  function restart() {
    goTo(0);
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }

  function bumpHudActivity() {
    presenterHud.classList.remove('is-idle');
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => {
      if (document.fullscreenElement) {
        presenterHud.classList.add('is-idle');
      }
    }, 3000);
  }

  // Event bindings
  btnPrev.addEventListener('click', prev);
  btnNext.addEventListener('click', next);
  btnRestart.addEventListener('click', restart);
  btnFullscreen.addEventListener('click', toggleFullscreen);
  btnNotes.addEventListener('click', () => {
    notesDrawer.classList.toggle('is-open');
  });
  btnOverview.addEventListener('click', () => {
    overviewModal.classList.toggle('is-open');
  });
  btnCloseOverview.addEventListener('click', () => {
    overviewModal.classList.remove('is-open');
  });
  btnPrint.addEventListener('click', () => {
    window.print();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
      if (document.activeElement?.tagName === 'BUTTON' && e.key === ' ') return;
      e.preventDefault();
      next();
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      prev();
    } else if (e.key === 'Home') {
      e.preventDefault();
      restart();
    } else if (e.key === 'End') {
      e.preventDefault();
      goTo(total - 1);
    } else if (e.key === 'f' || e.key === 'F') {
      toggleFullscreen();
    } else if (e.key === 'n' || e.key === 'N') {
      notesDrawer.classList.toggle('is-open');
    } else if (e.key === 'g' || e.key === 'G') {
      overviewModal.classList.toggle('is-open');
    } else if (e.key === 'Escape') {
      overviewModal.classList.remove('is-open');
      notesDrawer.classList.remove('is-open');
    }
  });

  window.addEventListener('resize', updateStageScale);
  document.addEventListener('fullscreenchange', () => {
    updateStageScale();
    bumpHudActivity();
  });
  document.addEventListener('mousemove', bumpHudActivity);

  // Initialize from hash if present
  const hashMatch = window.location.hash.match(/^#slide-(\d+)$/);
  if (hashMatch) {
    const parsed = parseInt(hashMatch[1], 10) - 1;
    if (!Number.isNaN(parsed) && parsed >= 0 && parsed < total) {
      currentIndex = parsed;
    }
  }

  mountSlides();
  updateStageScale();
  renderState();
})();
