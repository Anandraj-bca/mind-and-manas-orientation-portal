window.MIND_MANAS_SLIDES[5] = {
  id: 'slide-06',
  number: 6,
  title: 'Step 1 – Download Mind & Manas',
  durationHint: '1.5 min',
  notes: 'Guide students on finding the exact official app: "Mind & Manas" by Vimi Magic on Google Play Store or Apple App Store. Point to the QR placeholder area if your team has inserted the official QR.',
  render() {
    const { headerBar, qrPlaceholder } = window.MIND_MANAS_COMPONENTS;
    return `
      <div class="slide" data-slide="6">
        <div class="slide-inner">
          ${headerBar({ stepLabel: { num: '1', label: '5-Step Student Onboarding' } })}
          <div style="margin-bottom: 16px;">
            <h2 class="slide-title">STEP 1 &ndash; DOWNLOAD MIND &amp; MANAS.</h2>
            <p class="slide-subtitle">Get the official app on Android or iOS.</p>
          </div>

          <div class="step1-grid">
            <ol class="instruction-list">
              <li class="instruction-item" data-interactive-card>
                <div class="instruction-num">1</div>
                <div class="instruction-text">Open Google Play Store or Apple App Store.</div>
              </li>
              <li class="instruction-item" data-interactive-card>
                <div class="instruction-num">2</div>
                <div class="instruction-text">Search for <strong>Mind &amp; Manas</strong>.</div>
              </li>
              <li class="instruction-item is-highlighted" data-interactive-card>
                <div class="instruction-num">3</div>
                <div class="instruction-text">Select the app by <strong>Vimi Magic</strong>.</div>
              </li>
              <li class="instruction-item" data-interactive-card>
                <div class="instruction-num">4</div>
                <div class="instruction-text">Install the application.</div>
              </li>
            </ol>

            <div class="download-visual-panel" style="height: 472px;">
              <div class="phone-frame phone-frame--md">
                <div class="phone-screen-wrap" style="padding: 12px 16px 20px; display: flex; flex-direction: column; align-items: center; text-align: center; background: linear-gradient(180deg, #FFFFFF 0%, #F4FAF7 100%);">
                  <div style="width: 100%; display: flex; align-items: center; justify-content: space-between; font-size: 10px; font-weight: 800; color: #111C18; margin-bottom: 10px;">
                    <span>9:41</span>
                    <span style="width: 52px; height: 14px; border-radius: 999px; background: #111C18; display: inline-block;"></span>
                    <span>100%</span>
                  </div>
                  <img src="assets/web/logos/logo-mind-manas.webp" alt="Official Mind & Manas Logo" style="height: 112px; width: auto; object-fit: contain; margin-top: 6px;" />
                  <div style="font-family: var(--font-heading); font-weight: 800; font-size: 18px; color: var(--mm-ink); margin-top: 8px;">Mind &amp; Manas</div>
                  <div style="font-size: 12px; font-weight: 700; color: var(--mm-teal); margin-top: 2px;">by Vimi Magic</div>
                  <div style="margin-top: 12px; padding: 7px 28px; border-radius: 999px; background: var(--mm-deep-green); color: #FFFFFF; font-family: var(--font-heading); font-weight: 700; font-size: 12px; box-shadow: 0 6px 14px rgba(6,78,59,0.2);">
                    Install Free
                  </div>
                  <div class="store-badges-col" style="margin-top: 16px;">
                    <img src="assets/web/screens/badge-appstore.webp" alt="Download on the App Store" style="width: 142px;" />
                    <img src="assets/web/screens/badge-googleplay.webp" alt="Get it on Google Play" style="width: 142px;" />
                  </div>
                </div>
              </div>
              ${qrPlaceholder()}
            </div>
          </div>
        </div>
      </div>
    `;
  }
};
