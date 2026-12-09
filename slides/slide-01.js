window.MIND_MANAS_SLIDES[0] = {
  id: 'slide-01',
  number: 1,
  title: 'Mind & Manas – Cover',
  durationHint: '1 min',
  notes: 'Welcome students warmly. Introduce yourselves as student volunteers from Rathinam Group of Institutions, Coimbatore, presenting the Mind & Manas Student Awareness & App Orientation (NCB × CBSE).',
  render() {
    const { mainLogosPill } = window.MIND_MANAS_COMPONENTS;
    return `
      <div class="slide slide--cover" data-slide="1">
        <img class="cover-bg" src="assets/web/scenes/slide01-cover-app.webp" alt="Mind & Manas mascot holding smartphone with Mind & Manas app interface alongside school students" />
        <div class="cover-scrim"></div>
        <div class="cover-content">
          <div class="slide-header-bar" style="margin-bottom: 0;">
            ${mainLogosPill()}
          </div>

          <div class="cover-main">
            <div class="tagline-badge">THINK BETTER. LIVE BETTER.</div>
            <h1 class="cover-title">MIND &amp; MANAS</h1>
            <p class="cover-subtitle">A Student Awareness &amp; App Orientation</p>
            <p class="cover-initiative">An initiative of Narcotics Control Bureau (NCB) &times; CBSE.</p>
          </div>

          <div class="cover-footer">
            <div class="presenter-card">
              <div>
                <div class="presenter-label">Presented by</div>
                <div class="presenter-name">Rathinam Group of Institutions, Coimbatore</div>
              </div>
            </div>
            <div style="font-size: 14px; font-weight: 700; color: rgba(247,248,244,0.86); letter-spacing: 0.03em;">
              www.mindandmanas.in
            </div>
          </div>
        </div>
      </div>
    `;
  }
};
