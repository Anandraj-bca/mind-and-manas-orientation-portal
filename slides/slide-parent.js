window.MIND_MANAS_SLIDES[11] = {
  id: 'slide-12-parent',
  number: 12,
  title: 'Get Started as a Parent',
  durationHint: '1.5 min',
  notes: 'Explain how parents can join Mind & Manas: download the app from Google Play or the App Store, open it, select "I\'m a Parent", and follow the on-screen instructions.',
  render() {
    const { headerBar, phoneMockup } = window.MIND_MANAS_COMPONENTS;
    return `
      <div class="slide" data-slide="12">
        <div class="slide-inner">
          ${headerBar({ stepLabel: { num: 'PAR', label: 'Parent Orientation' } })}
          <div style="display: flex; align-items: flex-end; justify-content: space-between; margin-bottom: 14px; gap: 16px;">
            <div>
              <h2 class="slide-title">GET STARTED AS A PARENT</h2>
              <p class="slide-subtitle" style="color: var(--mm-teal); font-weight: 800; font-size: 18px; letter-spacing: 0.03em;">
                BE A PART OF YOUR CHILD&rsquo;S LEARNING JOURNEY.
              </p>
            </div>
          </div>

          <div class="walkthrough-grid">
            <div class="phone-showcase-panel phone-showcase-panel--split" style="overflow: hidden;">
              <div style="padding-left: 8px; position: relative; z-index: 3;">
                ${phoneMockup({
                  imgSrc: 'assets/web/screens/app-role-select.webp',
                  alt: "Actual Mind & Manas application landing screen highlighting I'm a Parent",
                  size: 'md',
                  overlaysHtml: `
                    <div class="ext-callout ext-callout--amber" style="top: 84%; right: -168px;">
                      <span>&larr; Select &ldquo;I&rsquo;m a Parent&rdquo;</span>
                    </div>
                  `
                })}
              </div>
              <img src="assets/web/scenes/mascot-guide-left.webp"
                alt="Original Mind & Manas mascot guiding parents to select I'm a Parent"
                style="height: 350px; width: auto; object-fit: contain; border-radius: 18px; align-self: flex-end;" />
            </div>

            <ol class="instruction-list">
              <li class="instruction-item">
                <div class="instruction-num">1</div>
                <div class="instruction-text">Download Mind &amp; Manas from Google Play Store or Apple App Store.</div>
              </li>
              <li class="instruction-item">
                <div class="instruction-num">2</div>
                <div class="instruction-text">Open the application.</div>
              </li>
              <li class="instruction-item is-highlighted">
                <div class="instruction-num">3</div>
                <div class="instruction-text">Select <strong>&ldquo;I&rsquo;m a Parent&rdquo;</strong>.</div>
              </li>
              <li class="instruction-item">
                <div class="instruction-num">4</div>
                <div class="instruction-text">Follow the instructions displayed in the application to continue.</div>
              </li>
            </ol>
          </div>
        </div>
      </div>
    `;
  }
};
