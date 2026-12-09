(function () {
  const decks = window.MIND_MANAS_DECKS || {};
  const roleOrder = ['students', 'educators', 'parents', 'coordinators'];

  let activeRole = null;
  let currentIndex = 0;
  let idleTimer = null;

  const portalHome = document.getElementById('portalHome');
  const portalCards = document.getElementById('portalCards');
  const heroMascotBtn = document.getElementById('heroMascotBtn');
  const heroMascotBubble = document.getElementById('heroMascotBubble');
  const deckApp = document.getElementById('deckApp');
  const stageWrapper = document.getElementById('stageWrapper');
  const slidesStage = document.getElementById('slidesStage');
  const progressFill = document.getElementById('progressFill');
  const slideCounter = document.getElementById('slideCounter');
  const roleSwitcherBar = document.getElementById('roleSwitcherBar');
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
  const overviewTitle = document.getElementById('overviewTitle');
  const overviewSubtitle = document.getElementById('overviewSubtitle');
  const overviewGrid = document.getElementById('overviewGrid');
  const btnCloseOverview = document.getElementById('btnCloseOverview');
  const sessionTimerDisplay = document.getElementById('sessionTimerDisplay');
  const btnTimerToggle = document.getElementById('btnTimerToggle');
  const btnTimerReset = document.getElementById('btnTimerReset');

  let timerSeconds = 0;
  let timerInterval = null;

  function renderTimer() {
    if (!sessionTimerDisplay) return;
    const mins = String(Math.floor(timerSeconds / 60)).padStart(2, '0');
    const secs = String(timerSeconds % 60).padStart(2, '0');
    sessionTimerDisplay.textContent = `${mins}:${secs}`;
    sessionTimerDisplay.style.color = timerSeconds >= 1200 ? '#FF8B8B' : timerSeconds >= 900 ? '#F5B544' : '#B8E7D4';
  }

  if (btnTimerToggle && btnTimerReset) {
    btnTimerToggle.addEventListener('click', () => {
      if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
        btnTimerToggle.textContent = 'Start';
      } else {
        timerInterval = setInterval(() => {
          timerSeconds++;
          renderTimer();
        }, 1000);
        btnTimerToggle.textContent = 'Pause';
      }
    });
    btnTimerReset.addEventListener('click', () => {
      if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
        btnTimerToggle.textContent = 'Start';
      }
      timerSeconds = 0;
      renderTimer();
    });
  }

  // Touch swipe navigation on phone/tablet screens
  let touchStartX = 0;
  let touchStartY = 0;
  slidesStage.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) {
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    }
  }, { passive: true });
  slidesStage.addEventListener('touchend', (e) => {
    if (!activeRole || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) next();
      else prev();
    }
  }, { passive: true });

  const roleIcons = {
    students: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>',
    educators: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/></svg>',
    parents: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
    coordinators: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>',
  };

  function buildPortalHome() {
    portalCards.innerHTML = roleOrder
      .map((key) => {
        const d = decks[key];
        if (!d) return '';
        return `
          <button type="button" class="portal-role-card" data-open-role="${key}">
            <div class="portal-role-top">
              <div class="portal-role-icon">${roleIcons[key] || ''}</div>
              <span class="portal-role-count">${d.slides.length} Slides</span>
            </div>
            <div>
              <div class="portal-role-badge">${d.badge}</div>
              <div class="portal-role-title">${d.label}</div>
            </div>
            <div class="portal-role-desc">${d.subtitle}</div>
            <div class="portal-role-cta">
              <span>Launch ${d.label} Deck</span>
              <span>&rarr;</span>
            </div>
          </button>
        `;
      })
      .join('');

    const rolePrompts = {
      students: 'Students: Ready for Chapter 1 — The Big Choice?',
      educators: 'Educators: Unlock 5 private teacher chapters!',
      parents: 'Parents: Support your child & keep home safe!',
      coordinators: 'Coordinators: Manage your school web portal!',
    };
    const defaultPrompt = 'Hi! Pick a section below to start!';
    const cheerQuotes = [
      'THINK BETTER. LIVE BETTER.',
      'Every choice has a story!',
      'Let’s explore Mind & Manas together!',
      'Presented by Rathinam Group of Institutions!',
    ];
    let quoteIdx = 0;

    function triggerMascotCheer(msg) {
      if (!heroMascotBtn || !heroMascotBubble) return;
      heroMascotBubble.textContent = msg;
      heroMascotBtn.classList.remove('is-cheering');
      void heroMascotBtn.offsetWidth;
      heroMascotBtn.classList.add('is-cheering');
    }

    if (heroMascotBtn) {
      heroMascotBtn.addEventListener('click', () => {
        quoteIdx = (quoteIdx + 1) % cheerQuotes.length;
        triggerMascotCheer(cheerQuotes[quoteIdx]);
      });
      heroMascotBtn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          heroMascotBtn.click();
        }
      });
    }

    portalCards.querySelectorAll('[data-open-role]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openRole(btn.dataset.openRole, 0);
      });
      btn.addEventListener('mouseenter', () => {
        if (heroMascotBtn && heroMascotBubble) {
          heroMascotBtn.classList.add('is-reacting');
          heroMascotBubble.textContent = rolePrompts[btn.dataset.openRole] || defaultPrompt;
        }
      });
      btn.addEventListener('mouseleave', () => {
        if (heroMascotBtn && heroMascotBubble) {
          heroMascotBtn.classList.remove('is-reacting');
          heroMascotBubble.textContent = defaultPrompt;
        }
      });
    });

    roleSwitcherBar.innerHTML =
      `<button type="button" class="role-tab role-tab--home" data-go-home="1">&larr; All Roles</button>` +
      roleOrder
        .map((key) => {
          const d = decks[key];
          return d ? `<button type="button" class="role-tab" data-switch-role="${key}">${d.label}</button>` : '';
        })
        .join('');

    roleSwitcherBar.querySelector('[data-go-home]').addEventListener('click', showHome);
    roleSwitcherBar.querySelectorAll('[data-switch-role]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openRole(btn.dataset.switchRole, 0);
      });
    });
  }

  function showHome() {
    activeRole = null;
    portalHome.classList.remove('is-hidden');
    overviewModal.classList.remove('is-open');
    notesDrawer.classList.remove('is-open');
    if (history.replaceState) {
      history.replaceState(null, '', '#home');
    }
  }

  function openRole(roleKey, slideIdx = 0) {
    const deck = decks[roleKey];
    if (!deck || !deck.slides.length) return;

    activeRole = roleKey;
    portalHome.classList.add('is-hidden');
    overviewModal.classList.remove('is-open');

    roleSwitcherBar.querySelectorAll('[data-switch-role]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.switchRole === roleKey);
    });

    mountSlides(deck);
    currentIndex = Math.max(0, Math.min(deck.slides.length - 1, slideIdx));
    updateStageScale();
    renderState(deck);
  }

  function mountSlides(deck) {
    slidesStage.innerHTML = deck.slides
      .map((s) => {
        try {
          return s.render();
        } catch (err) {
          console.error('Slide render error:', s.id, err);
          return `<div class="slide"><div class="slide-inner"><h2>Slide unavailable</h2></div></div>`;
        }
      })
      .join('');

    slidesStage.querySelectorAll('img').forEach((img) => {
      img.decoding = 'async';
    });

    slidesStage.querySelectorAll('[data-interactive-card]').forEach((card) => {
      card.addEventListener('click', () => {
        const slideEl = card.closest('.slide');
        const group = card.parentElement;
        const wasActive = card.classList.contains('is-active') || card.classList.contains('is-selected');
        group.querySelectorAll('[data-interactive-card]').forEach((el) => {
          el.classList.remove('is-active', 'is-selected');
        });
        if (!wasActive) {
          card.classList.add(card.classList.contains('choice-btn') ? 'is-active' : 'is-selected');
        }

        // Sync pointer callouts on phone/portal screens if data-step-sync is present
        const syncId = card.dataset.stepSync;
        if (slideEl) {
          slideEl.querySelectorAll('[data-pointer-sync]').forEach((ptr) => {
            ptr.classList.toggle('is-focused', !wasActive && syncId && ptr.dataset.pointerSync === syncId);
          });
        }

        const poseSrc = card.dataset.poseSrc;
        const poseAlt = card.dataset.poseAlt;
        if (poseSrc) {
          const poseImg = slideEl?.querySelector('[data-pose-target]');
          if (poseImg) {
            const targetSrc = wasActive ? poseImg.dataset.defaultSrc : poseSrc;
            const targetAlt = wasActive ? poseImg.dataset.defaultAlt : poseAlt || poseImg.alt;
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

    overviewTitle.textContent = `Mind & Manas – ${deck.label} (${deck.slides.length} Slides)`;
    overviewSubtitle.textContent = `${deck.subtitle} • Recommended time: ${deck.duration}`;
    overviewGrid.innerHTML = deck.slides
      .map(
        (s, idx) => `
      <button type="button" class="overview-tile" data-jump="${idx}">
        <div class="overview-tile-num">SLIDE ${String(idx + 1).padStart(2, '0')}</div>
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

    const isNarrow = window.innerWidth <= 720;
    const padX = isFullscreen ? 0 : isNarrow ? 12 : 32;
    const padY = isFullscreen ? 0 : isNarrow ? 114 : 124; // Room for top role bar and bottom HUD
    const vw = Math.max(280, window.innerWidth - padX);
    const vh = Math.max(200, window.innerHeight - padY);
    const scale = Math.min(vw / 1280, vh / 720);
    stageWrapper.style.transform = `scale(${scale})`;
  }

  function renderState(deckArg) {
    const deck = deckArg || decks[activeRole];
    if (!deck) return;
    const total = deck.slides.length;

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

    const currentSlide = deck.slides[currentIndex];
    if (currentSlide) {
      notesMeta.textContent = `${deck.label} • Slide ${numStr} • ${currentSlide.title} (${currentSlide.durationHint})`;
      notesBody.textContent = currentSlide.notes;
    }

    overviewGrid.querySelectorAll('.overview-tile').forEach((tile, idx) => {
      tile.classList.toggle('is-current', idx === currentIndex);
    });

    if (history.replaceState) {
      history.replaceState(null, '', `#${activeRole}/${numStr}`);
    }
  }

  function goTo(index) {
    const deck = decks[activeRole];
    if (!deck) return;
    const clamped = Math.max(0, Math.min(deck.slides.length - 1, index));
    if (clamped !== currentIndex || slidesStage.querySelector('.slide.is-active') === null) {
      currentIndex = clamped;
      renderState(deck);
    }
  }

  function next() {
    const deck = decks[activeRole];
    if (deck && currentIndex < deck.slides.length - 1) goTo(currentIndex + 1);
  }

  function prev() {
    if (activeRole && currentIndex > 0) goTo(currentIndex - 1);
  }

  function restart() {
    if (activeRole) goTo(0);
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
    roleSwitcherBar.classList.remove('is-idle');
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => {
      if (document.fullscreenElement) {
        presenterHud.classList.add('is-idle');
        roleSwitcherBar.classList.add('is-idle');
      }
    }, 3000);
  }

  btnPrev.addEventListener('click', prev);
  btnNext.addEventListener('click', next);
  btnRestart.addEventListener('click', restart);
  btnFullscreen.addEventListener('click', toggleFullscreen);
  btnNotes.addEventListener('click', () => notesDrawer.classList.toggle('is-open'));
  btnOverview.addEventListener('click', () => overviewModal.classList.toggle('is-open'));
  btnCloseOverview.addEventListener('click', () => overviewModal.classList.remove('is-open'));
  btnPrint.addEventListener('click', () => window.print());

  document.addEventListener('keydown', (e) => {
    if (!activeRole) return;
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
      const deck = decks[activeRole];
      if (deck) goTo(deck.slides.length - 1);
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
  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(updateStageScale).observe(deckApp);
  }
  document.addEventListener('fullscreenchange', () => {
    updateStageScale();
    bumpHudActivity();
  });
  document.addEventListener('mousemove', bumpHudActivity);

  buildPortalHome();

  // Route from URL hash: #students/01, #educators/02, #parents/01, #coordinators/01, or #home
  const hashMatch = window.location.hash.match(/^#(students|educators|parents|coordinators)(?:\/(\d+))?$/);
  if (hashMatch && decks[hashMatch[1]]) {
    const idx = hashMatch[2] ? parseInt(hashMatch[2], 10) - 1 : 0;
    openRole(hashMatch[1], Number.isNaN(idx) ? 0 : idx);
  } else {
    showHome();
  }
})();
