window.MIND_MANAS_SLIDES[6] = {
  id: 'slide-07',
  number: 6,
  title: 'Step 2 – Meet the App & Choose Your Role',
  durationHint: '1.5 min',
  notes: 'Show the actual Mind & Manas landing screen with Student, Educator, and Parent paths. Emphasize tapping "I\'m a Student", following the welcome screens, and tapping Get started.',
  render() {
    const { headerBar, phoneMockup } = window.MIND_MANAS_COMPONENTS;
    return `
      <div class="slide" data-slide="6">
        <div class="slide-inner">
          ${headerBar({ stepLabel: { num: '2', label: '5-Step Student Onboarding' } })}
          <div style="margin-bottom: 12px;">
            <h2 class="slide-title">STEP 2 &ndash; MEET THE APP &amp; CHOOSE YOUR ROLE.</h2>
            <p class="slide-subtitle">Three paths on the welcome screen &mdash; select <strong>I&rsquo;m a Student</strong> to begin.</p>
          </div>

          <div class="walkthrough-grid">
            <div class="phone-showcase-panel phone-showcase-panel--split" style="overflow: hidden;">
              <div style="padding-left: 8px; position: relative; z-index: 3;">
                ${phoneMockup({
                  imgSrc: 'assets/web/screens/app-role-select-hd.webp',
                  alt: 'Actual Mind & Manas student selection screen',
                  size: 'md',
                  overlaysHtml: `
                    <div class="ext-callout ext-callout--amber" data-pointer-sync="2" style="top: 50%; right: -172px;">
                      <span>&larr; Tap &ldquo;I&rsquo;m a Student&rdquo;</span>
                    </div>
                  `
                })}
              </div>
              <img src="assets/web/scenes/mascot-point-left.webp"
                alt="Mind & Manas mascot pointing to I'm a Student"
                style="height: 365px; width: auto; object-fit: contain; border-radius: 18px; align-self: flex-end;" />
            </div>

            <div style="display: flex; flex-direction: column; gap: 12px;">
              <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px;">
                <div class="role-card role-card--primary" data-interactive-card style="padding: 12px 14px; transform: none;">
                  <div>
                    <div style="font-family: var(--font-heading); font-weight: 800; font-size: 15px;">I&rsquo;m a Student</div>
                    <div style="font-size: 11px; color: var(--mm-amber); font-weight: 800; margin-top: 2px;">START HERE</div>
                  </div>
                </div>
                <div class="role-card" data-interactive-card style="padding: 12px 14px;">
                  <div>
                    <div style="font-family: var(--font-heading); font-weight: 700; font-size: 14px; color: var(--mm-ink);">I&rsquo;m an Educator</div>
                    <div style="font-size: 11px; color: var(--mm-ink-muted); font-weight: 600;">Teachers</div>
                  </div>
                </div>
                <div class="role-card" data-interactive-card style="padding: 12px 14px;">
                  <div>
                    <div style="font-family: var(--font-heading); font-weight: 700; font-size: 14px; color: var(--mm-ink);">I&rsquo;m a Parent</div>
                    <div style="font-size: 11px; color: var(--mm-ink-muted); font-weight: 600;">Families</div>
                  </div>
                </div>
              </div>

              <ol class="instruction-list" style="gap: 11px;">
                <li class="instruction-item" data-interactive-card data-step-sync="1" style="padding: 13px 18px;">
                  <div class="instruction-num">1</div>
                  <div class="instruction-text" style="font-size: 19px;">Open Mind &amp; Manas.</div>
                </li>
                <li class="instruction-item is-highlighted" data-interactive-card data-step-sync="2" style="padding: 13px 18px;">
                  <div class="instruction-num">2</div>
                  <div class="instruction-text" style="font-size: 19px;">Tap <strong>I&rsquo;m a Student</strong>.</div>
                </li>
                <li class="instruction-item" data-interactive-card data-step-sync="3" style="padding: 13px 18px;">
                  <div class="instruction-num">3</div>
                  <div class="instruction-text" style="font-size: 19px;">Follow the welcome screens.</div>
                </li>
                <li class="instruction-item" data-interactive-card data-step-sync="4" style="padding: 13px 18px;">
                  <div class="instruction-num">4</div>
                  <div class="instruction-text" style="font-size: 19px;">Tap <strong>Get started</strong>.</div>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    `;
  }
};
