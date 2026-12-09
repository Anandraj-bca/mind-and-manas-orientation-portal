window.MIND_MANAS_SLIDES[9] = {
  id: 'slide-10',
  number: 9,
  title: 'Step 5 – Your First Chapter Awaits',
  durationHint: '1.5 min',
  notes: 'Show students their chapter dashboard. Point out Chapter 1 – The Big Choice as their starting point, and read the upcoming chapter titles.',
  render() {
    const { headerBar, phoneMockup } = window.MIND_MANAS_COMPONENTS;
    return `
      <div class="slide" data-slide="9">
        <div class="slide-inner">
          ${headerBar({ stepLabel: { num: '5', label: '5-Step Student Onboarding' } })}
          <div style="margin-bottom: 14px;">
            <h2 class="slide-title">STEP 5 &ndash; YOUR FIRST CHAPTER AWAITS.</h2>
            <p class="slide-subtitle">Tap <strong>Start</strong> on Chapter 1 and begin exploring.</p>
          </div>

          <div class="walkthrough-grid">
            <div class="phone-showcase-panel phone-showcase-panel--split" style="background: linear-gradient(135deg, #064E3B 0%, #087F69 100%); border-color: rgba(184,231,212,0.3); overflow: hidden;">
              <div style="position: relative; z-index: 3;">
                ${phoneMockup({
                  imgSrc: 'assets/web/screens/app-chapters-hd.webp',
                  alt: 'Actual Mind & Manas student chapter dashboard screen',
                  size: 'lg',
                  overlaysHtml: `
                    <div class="ext-callout ext-callout--amber" data-pointer-sync="1" style="top: 56%; right: -144px;">
                      <span>&larr; Tap Start Here</span>
                    </div>
                  `
                })}
              </div>
              <img src="assets/web/scenes/mascot-celebrate.webp"
                alt="Mind & Manas mascot cheering students on to start Chapter 1"
                style="height: 360px; width: auto; object-fit: contain; border-radius: 18px; align-self: flex-end;" />
            </div>

            <div style="display: flex; flex-direction: column; gap: 16px;">
              <div class="chapter-card chapter-card--focus" data-interactive-card data-step-sync="1">
                <div>
                  <div style="font-size: 12px; font-weight: 800; letter-spacing: 0.08em; color: var(--mm-amber); margin-bottom: 4px;">BEGIN NOW</div>
                  <div class="chapter-title">CHAPTER 1 &ndash; THE BIG CHOICE</div>
                </div>
                <div class="chapter-action-pill">Start</div>
              </div>

              <div class="chapter-card" data-interactive-card>
                <div>
                  <div class="chapter-title" style="color: var(--mm-deep-green);">CHAPTER 2 &ndash; THE REAL STORY</div>
                </div>
                <div class="chapter-locked-pill">Up Next</div>
              </div>

              <div class="chapter-card" data-interactive-card>
                <div>
                  <div class="chapter-title" style="color: var(--mm-deep-green);">CHAPTER 3 &ndash; STRONG CHOICES, SAFE LIFE</div>
                </div>
                <div class="chapter-locked-pill">Up Next</div>
              </div>

              <div class="card card-mint" style="padding: 16px 20px;">
                <div style="font-family: var(--font-heading); font-weight: 700; font-size: 17px; color: var(--mm-deep-green);">
                  Tap Start on Chapter 1 and begin exploring.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }
};
