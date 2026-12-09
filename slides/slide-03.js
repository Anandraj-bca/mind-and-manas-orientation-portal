window.MIND_MANAS_SLIDES[2] = {
  id: 'slide-03',
  number: 3,
  title: 'Meet Mind & Manas',
  durationHint: '1.5 min',
  notes: 'Introduce the Mind & Manas platform and explain why NCB × CBSE created this student-first digital story journey.',
  render() {
    const { headerBar } = window.MIND_MANAS_COMPONENTS;
    return `
      <div class="slide" data-slide="3">
        <div class="slide-inner">
          ${headerBar()}
          <div class="meet-grid">
            <div class="mascot-hero-card">
              <img src="assets/web/mascot-original.webp" alt="Original Mind & Manas Mascot" />
            </div>

            <div>
              <div class="tagline-badge" style="margin-bottom: 14px;">NCB &times; CBSE Initiative</div>
              <h2 class="slide-title">MEET MIND &amp; MANAS.</h2>
              <p class="slide-subtitle" style="color: var(--mm-teal); font-weight: 800;">A learning journey that starts with you.</p>

              <p style="margin-top: 16px; font-size: 19px; line-height: 1.5; color: var(--mm-ink); font-weight: 600;">
                Mind &amp; Manas is a digital learning initiative designed to introduce students to meaningful learning experiences through stories and interactive chapters.
              </p>

              <div class="highlight-pillars">
                <div class="pillar-card" data-interactive-card>
                  <div class="pillar-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5Z"/><path d="M3 21a9 9 0 0 1 18 0"/></svg>
                  </div>
                  <div class="pillar-title">Student-focused learning.</div>
                </div>
                <div class="pillar-card" data-interactive-card>
                  <div class="pillar-icon" style="background: var(--mm-amber-soft); color: var(--mm-deep-green);">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/></svg>
                  </div>
                  <div class="pillar-title">Stories and meaningful choices.</div>
                </div>
                <div class="pillar-card" data-interactive-card>
                  <div class="pillar-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><rect x="7" y="2" width="10" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>
                  </div>
                  <div class="pillar-title">An engaging digital experience.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }
};
