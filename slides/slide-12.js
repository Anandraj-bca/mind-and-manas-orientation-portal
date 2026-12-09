window.MIND_MANAS_SLIDES[15] = {
  id: 'slide-16-closing',
  number: 16,
  title: 'Your Journey Starts Today',
  durationHint: '1.5 min',
  notes: 'Wrap up with energy! Encourage students to download the app, find their school, and start Chapter 1 today. Thank the school principal, teachers, and students on behalf of Rathinam Group of Institutions, Coimbatore.',
  render() {
    const { headerBar, qrPlaceholder } = window.MIND_MANAS_COMPONENTS;
    return `
      <div class="slide slide--closing" data-slide="16">
        <div class="slide-inner">
          ${headerBar({ dark: true })}

          <div class="closing-grid">
            <div>
              <div class="tagline-badge" style="font-size: 16px; padding: 10px 22px; margin-bottom: 14px;">
                THINK BETTER. LIVE BETTER.
              </div>
              <h2 class="slide-title" style="color: #FFFFFF; font-size: 46px;">YOUR JOURNEY STARTS TODAY.</h2>
              <p style="margin-top: 12px; font-size: 20px; line-height: 1.45; color: var(--mm-mint); font-weight: 600;">
                Every learning journey begins with one step. Let&rsquo;s take that step together.
              </p>

              <div class="closing-actions">
                <div class="closing-action-card" data-interactive-card>
                  <div class="closing-action-step">Action 01</div>
                  <div class="closing-action-text">Download Mind &amp; Manas.</div>
                </div>
                <div class="closing-action-card" data-interactive-card>
                  <div class="closing-action-step">Action 02</div>
                  <div class="closing-action-text">Find your school.</div>
                </div>
                <div class="closing-action-card" data-interactive-card>
                  <div class="closing-action-step">Action 03</div>
                  <div class="closing-action-text">Start Chapter 1.</div>
                </div>
              </div>

              <div style="margin-top: 22px; display: flex; align-items: center; gap: 16px; flex-wrap: wrap;">
                <a href="https://www.mindandmanas.in/" target="_blank" rel="noopener noreferrer"
                   style="display: inline-flex; align-items: center; gap: 10px; padding: 10px 18px; border-radius: 999px; background: #FFFFFF; color: var(--mm-deep-green); font-family: var(--font-heading); font-weight: 800; font-size: 15px; text-decoration: none;">
                  <img src="assets/web/logos/logo-mind-manas.webp" alt="Mind & Manas Logo" style="height: 24px; width: auto;" />
                  <span>www.mindandmanas.in</span>
                </a>
                <div class="presenter-card" style="padding: 10px 20px;">
                  <div>
                    <div class="presenter-label">Presented by</div>
                    <div class="presenter-name" style="font-size: 18px;">Rathinam Group of Institutions, Coimbatore</div>
                  </div>
                </div>
              </div>
            </div>

            <div style="display: flex; align-items: flex-end; justify-content: center; gap: 16px;">
              <img src="assets/web/scenes/mascot-celebrate.webp"
                alt="Mind & Manas mascot cheering students to start their journey today"
                style="height: 375px; width: auto; object-fit: contain; border-radius: 24px; box-shadow: 0 20px 36px rgba(0,0,0,0.32);" />
              <div style="background: #F7F8F4; padding: 10px; border-radius: 22px; box-shadow: 0 18px 40px rgba(0,0,0,0.3); margin-bottom: 10px;">
                ${qrPlaceholder({ compact: true })}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }
};
