window.MIND_MANAS_SLIDES[4] = {
  id: 'slide-05',
  number: 5,
  title: 'Meet the Mind & Manas App',
  durationHint: '1.5 min',
  notes: 'Show the actual app welcome screen. Highlight the three roles — Student, Educator, and Parent — and explain that we will explore the Student path today.',
  render() {
    const { headerBar, phoneMockup } = window.MIND_MANAS_COMPONENTS;
    return `
      <div class="slide" data-slide="5">
        <div class="slide-inner">
          ${headerBar()}
          <div style="margin-bottom: 14px;">
            <h2 class="slide-title">MEET THE MIND &amp; MANAS APP.</h2>
            <p class="slide-subtitle">Three dedicated entry paths &mdash; starting with your student journey.</p>
          </div>

          <div class="app-showcase-grid">
            <div class="app-hero-canvas">
              <div style="padding-left: 86px;">
                ${phoneMockup({
                  imgSrc: 'assets/web/screens/app-role-select.webp',
                  alt: 'Actual Mind & Manas app landing screen showing Student, Educator, and Parent options',
                  size: 'md',
                  overlaysHtml: `
                    <div class="ext-callout ext-callout--amber" style="top: 51%; left: -108px;">
                      <span>Student Entry</span>
                    </div>
                  `
                })}
              </div>
              <img src="assets/web/scenes/mascot-guide-left.webp"
                alt="Mascot warmly welcoming students to the Mind & Manas app"
                style="height: 415px; width: auto; object-fit: contain; border-radius: 18px;" />
            </div>

            <div style="display: flex; flex-direction: column; gap: 16px;">
              <div class="role-card role-card--primary">
                <div style="width: 44px; height: 44px; border-radius: 12px; background: var(--mm-amber); color: var(--mm-deep-green-dark); display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
                </div>
                <div style="flex: 1;">
                  <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 4px;">
                    <span style="font-family: var(--font-heading); font-weight: 800; font-size: 22px;">I&rsquo;m a Student</span>
                    <span class="role-badge">Start Here</span>
                  </div>
                  <div style="font-size: 14px; color: var(--mm-mint); font-weight: 600;">Story-driven chapters &amp; smart choices</div>
                </div>
              </div>

              <div class="role-card">
                <div style="width: 42px; height: 42px; border-radius: 12px; background: var(--mm-mint-soft); color: var(--mm-teal); display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/></svg>
                </div>
                <div>
                  <div style="font-family: var(--font-heading); font-weight: 700; font-size: 19px; color: var(--mm-ink);">I&rsquo;m an Educator</div>
                  <div style="font-size: 13px; color: var(--mm-ink-muted); font-weight: 600;">Dedicated guidance for teachers</div>
                </div>
              </div>

              <div class="role-card">
                <div style="width: 42px; height: 42px; border-radius: 12px; background: var(--mm-mint-soft); color: var(--mm-teal); display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>
                </div>
                <div>
                  <div style="font-family: var(--font-heading); font-weight: 700; font-size: 19px; color: var(--mm-ink);">I&rsquo;m a Parent</div>
                  <div style="font-size: 13px; color: var(--mm-ink-muted); font-weight: 600;">Practical guidance for families</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }
};
