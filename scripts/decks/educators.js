window.MIND_MANAS_DECKS = window.MIND_MANAS_DECKS || {};

(function () {
  const { headerBar, mainLogosPill, phoneMockup, qrPlaceholder } = window.MIND_MANAS_COMPONENTS;

  const slides = [
    {
      id: 'edu-01',
      number: 1,
      title: 'Educator Orientation – Cover',
      durationHint: '1 min',
      notes: 'Welcome school teachers and faculty on behalf of Rathinam Group of Institutions, Coimbatore. Introduce the Mind & Manas Educator section designed to help teachers recognize and support students at risk.',
      render() {
        return `
          <div class="slide slide--closing" data-slide="1">
            <div class="slide-inner">
              <div class="slide-header-bar">
                ${mainLogosPill()}
                <div class="step-pill" style="background: rgba(255,255,255,0.14); border: 1px solid rgba(184,231,212,0.3);">
                  <span class="step-num">EDU</span><span>Educator Orientation</span>
                </div>
              </div>

              <div class="closing-grid">
                <div>
                  <div class="tagline-badge" style="margin-bottom: 16px;">THINK BETTER. LIVE BETTER.</div>
                  <h1 class="slide-title" style="color: #FFFFFF; font-size: 48px; line-height: 1.06;">
                    MIND &amp; MANAS<br/>FOR EDUCATORS
                  </h1>
                  <p style="margin-top: 16px; font-size: 20px; line-height: 1.45; color: var(--mm-mint); font-weight: 700;">
                    Professional development for educators &mdash; know what to do when a student is at risk. Short, private, on your own time.
                  </p>
                  <p style="margin-top: 10px; font-size: 16px; color: rgba(247,248,244,0.88); font-weight: 600;">
                    An initiative of Narcotics Control Bureau (NCB) &times; CBSE.
                  </p>

                  <div class="presenter-card" style="margin-top: 24px;">
                    <div>
                      <div class="presenter-label">Presented by</div>
                      <div class="presenter-name">Rathinam Group of Institutions, Coimbatore</div>
                    </div>
                  </div>
                </div>

                <div style="display: flex; align-items: center; justify-content: center; gap: 18px;">
                  ${phoneMockup({
                    imgSrc: 'assets/web/screens/educator-chapters-hd.webp',
                    alt: 'Mind & Manas Educator chapters dashboard screen',
                    size: 'md',
                  })}
                  <img src="assets/web/scenes/mascot-educator.webp" alt="Mind & Manas Mascot assisting educators with a tablet"
                    style="height: 390px; width: auto; object-fit: contain; border-radius: 22px; box-shadow: 0 18px 32px rgba(0,0,0,0.3);" />
                </div>
              </div>
            </div>
          </div>
        `;
      },
    },
    {
      id: 'edu-02',
      number: 2,
      title: 'Step 1 – Get the App',
      durationHint: '1 min',
      notes: 'Guide educators to download Mind & Manas by Vimi Magic from Google Play Store or the Apple App Store.',
      render() {
        return `
          <div class="slide" data-slide="2">
            <div class="slide-inner">
              ${headerBar({ stepLabel: { num: '1', label: 'Educator 5-Step Setup' } })}
              <div style="margin-bottom: 16px;">
                <h2 class="slide-title">STEP 1 &ndash; GET THE APP.</h2>
                <p class="slide-subtitle">Download Mind &amp; Manas on your Android or iOS device.</p>
              </div>

              <div class="step1-grid">
                <ol class="instruction-list">
                  <li class="instruction-item" data-interactive-card><div class="instruction-num">1</div><div class="instruction-text">Open Google Play Store or Apple App Store.</div></li>
                  <li class="instruction-item" data-interactive-card><div class="instruction-num">2</div><div class="instruction-text">Search for <strong>Mind &amp; Manas</strong>.</div></li>
                  <li class="instruction-item is-highlighted" data-interactive-card><div class="instruction-num">3</div><div class="instruction-text">Select the app by <strong>Vimi Magic</strong>.</div></li>
                  <li class="instruction-item" data-interactive-card><div class="instruction-num">4</div><div class="instruction-text">Install and open the application.</div></li>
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
                      <div style="margin-top: 12px; padding: 7px 28px; border-radius: 999px; background: var(--mm-deep-green); color: #FFFFFF; font-family: var(--font-heading); font-weight: 700; font-size: 12px;">Install Free</div>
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
      },
    },
    {
      id: 'edu-03',
      number: 3,
      title: 'Step 2 – Choose "I\'m an Educator"',
      durationHint: '1 min',
      notes: 'Point out the "I\'m an Educator" option in the center of the landing screen. Click any instruction step to highlight.',
      render() {
        return `
          <div class="slide" data-slide="3">
            <div class="slide-inner">
              ${headerBar({ stepLabel: { num: '2', label: 'Educator 5-Step Setup' } })}
              <div style="margin-bottom: 14px;">
                <h2 class="slide-title">STEP 2 &ndash; CHOOSE &ldquo;I&rsquo;M AN EDUCATOR&rdquo;.</h2>
                <p class="slide-subtitle">Select the educator track on the Mind &amp; Manas welcome screen.</p>
              </div>

              <div class="walkthrough-grid">
                <div class="phone-showcase-panel phone-showcase-panel--split" style="overflow: hidden;">
                  <div style="padding-left: 8px; position: relative; z-index: 3;">
                    ${phoneMockup({
                      imgSrc: 'assets/web/screens/app-role-select-v2-hd.webp',
                      alt: "Mind & Manas landing screen highlighting I'm an Educator",
                      size: 'md',
                      overlaysHtml: `
                        <div class="ext-callout ext-callout--amber" data-pointer-sync="3" style="top: 68%; right: -175px;">
                          <span>&larr; Tap &ldquo;I&rsquo;m an Educator&rdquo;</span>
                        </div>
                      `,
                    })}
                  </div>
                  <img src="assets/web/scenes/mascot-point-left.webp" alt="Mascot pointing to I'm an Educator"
                    style="height: 360px; width: auto; object-fit: contain; border-radius: 18px; align-self: flex-end;" />
                </div>

                <ol class="instruction-list">
                  <li class="instruction-item" data-interactive-card data-step-sync="1"><div class="instruction-num">1</div><div class="instruction-text">Open the <strong>Mind &amp; Manas</strong> app.</div></li>
                  <li class="instruction-item" data-interactive-card data-step-sync="2"><div class="instruction-num">2</div><div class="instruction-text">Choose your preferred language (<strong>English</strong> or <strong>தமிழ்</strong>).</div></li>
                  <li class="instruction-item is-highlighted" data-interactive-card data-step-sync="3"><div class="instruction-num">3</div><div class="instruction-text">Tap <strong>I&rsquo;m an Educator</strong>.</div></li>
                  <li class="instruction-item" data-interactive-card data-step-sync="4"><div class="instruction-num">4</div><div class="instruction-text">Follow the short welcome screens and tap <strong>Get started</strong>.</div></li>
                </ol>
              </div>
            </div>
          </div>
        `;
      },
    },
    {
      id: 'edu-04',
      number: 4,
      title: 'Step 3 – Find Your School',
      durationHint: '1.5 min',
      notes: 'Show the Welcome, Educator screen: click steps 1–4 to highlight State, District, Search, and School selection on screen.',
      render() {
        return `
          <div class="slide" data-slide="4">
            <div class="slide-inner">
              ${headerBar({ stepLabel: { num: '3', label: 'Educator 5-Step Setup' } })}
              <div style="margin-bottom: 14px;">
                <h2 class="slide-title">STEP 3 &ndash; FIND YOUR SCHOOL.</h2>
                <p class="slide-subtitle">Click any step below to highlight where to tap on the screen.</p>
              </div>

              <div class="walkthrough-grid">
                <div class="phone-showcase-panel">
                  ${phoneMockup({
                    imgSrc: 'assets/web/screens/educator-school-search-hd.webp',
                    alt: 'Welcome, Educator school search screen',
                    size: 'lg',
                    overlaysHtml: `
                      <div class="ext-callout" data-pointer-sync="1" style="top: 41%; left: -124px;"><span class="num-badge">1</span><span>State</span></div>
                      <div class="ext-callout" data-pointer-sync="2" style="top: 41%; right: -136px;"><span class="num-badge">2</span><span>District</span></div>
                      <div class="ext-callout" data-pointer-sync="3" style="top: 50%; left: -136px;"><span class="num-badge">3</span><span>Search</span></div>
                      <div class="ext-callout ext-callout--amber" data-pointer-sync="4" style="top: 61%; right: -152px;"><span class="num-badge" style="background: #064E3B; color: #FFFFFF;">4</span><span>Select School</span></div>
                    `,
                  })}
                </div>

                <ol class="instruction-list">
                  <li class="instruction-item" data-interactive-card data-step-sync="1"><div class="instruction-num">1</div><div class="instruction-text">Choose your <strong>State</strong>.</div></li>
                  <li class="instruction-item" data-interactive-card data-step-sync="2"><div class="instruction-num">2</div><div class="instruction-text">Choose your <strong>District</strong>.</div></li>
                  <li class="instruction-item" data-interactive-card data-step-sync="3"><div class="instruction-num">3</div><div class="instruction-text">Search for your school name.</div></li>
                  <li class="instruction-item is-highlighted" data-interactive-card data-step-sync="4"><div class="instruction-num">4</div><div class="instruction-text">Tap your school from the results list.</div></li>
                </ol>
              </div>
            </div>
          </div>
        `;
      },
    },
    {
      id: 'edu-05',
      number: 5,
      title: 'Step 4 – Enter Your Access Code',
      durationHint: '1.5 min',
      notes: 'Show the actual Educator Access Code screen. Click each step (1–4) to highlight Your Email, 6-Digit Access Code, Open my chapters, and Email me a code.',
      render() {
        return `
          <div class="slide" data-slide="5">
            <div class="slide-inner">
              ${headerBar({ stepLabel: { num: '4', label: 'Educator 5-Step Setup' } })}
              <div style="margin-bottom: 14px;">
                <h2 class="slide-title">STEP 4 &ndash; ENTER YOUR ACCESS CODE.</h2>
                <p class="slide-subtitle">Enter the 6-digit code emailed by your school coordinator (valid for 10 days).</p>
              </div>

              <div class="walkthrough-grid">
                <div class="phone-showcase-panel">
                  ${phoneMockup({
                    imgSrc: 'assets/web/screens/educator-access-code.webp',
                    alt: 'Educator Access Code screen showing email, 6-digit code, Open my chapters, and Email me a code',
                    size: 'lg',
                    overlaysHtml: `
                      <div class="ext-callout" data-pointer-sync="1" style="top: 28%; left: -144px;"><span class="num-badge">1</span><span>Your Email</span></div>
                      <div class="ext-callout" data-pointer-sync="2" style="top: 38%; left: -158px;"><span class="num-badge">2</span><span>6-Digit Code</span></div>
                      <div class="ext-callout ext-callout--amber" data-pointer-sync="3" style="top: 46%; right: -162px;"><span class="num-badge" style="background: #064E3B; color: #FFFFFF;">3</span><span>Open Chapters</span></div>
                      <div class="ext-callout" data-pointer-sync="4" style="top: 53%; left: -156px;"><span class="num-badge">4</span><span>Email a Code</span></div>
                    `,
                  })}
                </div>

                <ol class="instruction-list">
                  <li class="instruction-item" data-interactive-card data-step-sync="1"><div class="instruction-num">1</div><div class="instruction-text">Enter your registered school <strong>email address</strong>.</div></li>
                  <li class="instruction-item is-highlighted" data-interactive-card data-step-sync="2"><div class="instruction-num">2</div><div class="instruction-text">Enter the <strong>6-digit access code</strong> your coordinator emailed you.</div></li>
                  <li class="instruction-item is-highlighted" data-interactive-card data-step-sync="3"><div class="instruction-num">3</div><div class="instruction-text">Tap <strong>Open my chapters</strong>.</div></li>
                  <li class="instruction-item" data-interactive-card data-step-sync="4"><div class="instruction-num">4</div><div class="instruction-text">Need a fresh code? Tap <strong>Email me a code</strong> (each code works for 10 days).</div></li>
                </ol>
              </div>
            </div>
          </div>
        `;
      },
    },
    {
      id: 'edu-06',
      number: 6,
      title: 'Step 5 – Set Your Passphrase',
      durationHint: '1.5 min',
      notes: 'Show the actual Set your passphrase screen. Emphasize device-only privacy so students cannot open educator chapters.',
      render() {
        return `
          <div class="slide" data-slide="6">
            <div class="slide-inner">
              ${headerBar({ stepLabel: { num: '5', label: 'Educator 5-Step Setup' } })}
              <div style="margin-bottom: 14px;">
                <h2 class="slide-title">STEP 5 &ndash; SET YOUR PASSPHRASE.</h2>
                <p class="slide-subtitle">Keep your educator chapters private on your device.</p>
              </div>

              <div class="walkthrough-grid">
                <div class="phone-showcase-panel">
                  ${phoneMockup({
                    imgSrc: 'assets/web/screens/educator-passphrase-hd.webp',
                    alt: 'Educator Set your passphrase screen',
                    size: 'lg',
                    overlaysHtml: `
                      <div class="ext-callout" data-pointer-sync="1" style="top: 59%; left: -158px;"><span class="num-badge">1</span><span>Reminder Q</span></div>
                      <div class="ext-callout" data-pointer-sync="2" style="top: 72%; left: -154px;"><span class="num-badge">2</span><span>Passphrase</span></div>
                      <div class="ext-callout ext-callout--amber" data-pointer-sync="3" style="top: 87%; right: -164px;"><span class="num-badge" style="background: #064E3B; color: #FFFFFF;">3</span><span>Save Passphrase</span></div>
                    `,
                  })}
                </div>

                <div style="display: flex; flex-direction: column; gap: 14px;">
                  <ol class="instruction-list">
                    <li class="instruction-item" data-interactive-card data-step-sync="1"><div class="instruction-num">1</div><div class="instruction-text">Choose a <strong>reminder question</strong>.</div></li>
                    <li class="instruction-item" data-interactive-card data-step-sync="2"><div class="instruction-num">2</div><div class="instruction-text">Enter a passphrase only you know, and confirm it.</div></li>
                    <li class="instruction-item is-highlighted" data-interactive-card data-step-sync="3"><div class="instruction-num">3</div><div class="instruction-text">Tap <strong>Save passphrase</strong> to open your chapters.</div></li>
                  </ol>
                  <div class="card card-mint" data-interactive-card style="padding: 16px 20px;">
                    <div style="font-family: var(--font-heading); font-weight: 800; font-size: 16px; color: var(--mm-deep-green);">Device-Only Privacy</div>
                    <div style="font-size: 14.5px; font-weight: 600; color: var(--mm-ink-muted); margin-top: 4px;">
                      Your passphrase is saved only on this device so students or anyone else using the phone cannot open educator chapters.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        `;
      },
    },
    {
      id: 'edu-07',
      number: 7,
      title: 'Explore Educator Chapters & Updates',
      durationHint: '1.5 min',
      notes: 'Show the live Educator dashboard with 5 available chapters starting with Chapter 1: Decode Addiction and Chapter 2: Classification of Drugs.',
      render() {
        return `
          <div class="slide" data-slide="7">
            <div class="slide-inner">
              ${headerBar({ stepLabel: { num: 'APP', label: 'Educator Chapters' } })}
              <div style="margin-bottom: 14px;">
                <h2 class="slide-title">START YOUR EDUCATOR CHAPTERS.</h2>
                <p class="slide-subtitle">5 structured chapters + direct updates from the Mind &amp; Manas team.</p>
              </div>

              <div class="walkthrough-grid">
                <div class="phone-showcase-panel" style="background: linear-gradient(135deg, #064E3B 0%, #087F69 100%);">
                  ${phoneMockup({
                    imgSrc: 'assets/web/screens/educator-chapters-hd.webp',
                    alt: 'Educator Chapters Dashboard showing Chapter 1 Decode Addiction and Chapter 2 Classification of Drugs',
                    size: 'lg',
                    overlaysHtml: `
                      <div class="ext-callout ext-callout--amber" data-pointer-sync="1" style="top: 80%; right: -148px;">
                        <span>&larr; Tap Start</span>
                      </div>
                    `,
                  })}
                </div>

                <div style="display: flex; flex-direction: column; gap: 15px;">
                  <div class="chapter-card chapter-card--focus" data-interactive-card data-step-sync="1">
                    <div>
                      <div style="font-size: 12px; font-weight: 800; letter-spacing: 0.08em; color: var(--mm-amber); margin-bottom: 4px;">CHAPTER 1 &bull; 4 PARTS</div>
                      <div class="chapter-title">Decode Addiction</div>
                      <div style="font-size: 14px; color: var(--mm-mint); margin-top: 2px;">What every teacher should know about drug use</div>
                    </div>
                    <div class="chapter-action-pill">Start</div>
                  </div>

                  <div class="chapter-card" data-interactive-card>
                    <div>
                      <div style="font-size: 12px; font-weight: 800; color: var(--mm-teal);">CHAPTER 2</div>
                      <div class="chapter-title" style="color: var(--mm-deep-green);">Classification of Drugs</div>
                    </div>
                    <div class="chapter-locked-pill">5 Chapters Total</div>
                  </div>

                  <div class="card card-mint" data-interactive-card>
                    <div style="font-family: var(--font-heading); font-weight: 800; font-size: 17px; color: var(--mm-deep-green);">
                      Updates &amp; Bilingual Content
                    </div>
                    <div style="font-size: 15px; font-weight: 600; color: var(--mm-ink-muted); margin-top: 6px;">
                      Read messages from the Mind &amp; Manas team and toggle anytime between <strong>EN</strong> and <strong>தமிழ்</strong> at the top bar.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        `;
      },
    },
    {
      id: 'edu-08',
      number: 8,
      title: 'Educator Closing & Next Steps',
      durationHint: '1 min',
      notes: 'Thank teachers for their dedication and encourage them to start Chapter 1: Decode Addiction today.',
      render() {
        return `
          <div class="slide slide--closing" data-slide="8">
            <div class="slide-inner">
              ${headerBar({ dark: true })}
              <div class="closing-grid">
                <div>
                  <div class="tagline-badge" style="font-size: 16px; padding: 10px 22px; margin-bottom: 14px;">THINK BETTER. LIVE BETTER.</div>
                  <h2 class="slide-title" style="color: #FFFFFF; font-size: 44px;">EMPOWER EVERY CLASSROOM TODAY.</h2>
                  <p style="margin-top: 12px; font-size: 20px; line-height: 1.45; color: var(--mm-mint); font-weight: 600;">
                    Spot early signs with confidence, protect student privacy, and guide every learner safely.
                  </p>
                  <div class="closing-actions">
                    <div class="closing-action-card" data-interactive-card><div class="closing-action-step">Step 01</div><div class="closing-action-text">Download &amp; Pick Educator</div></div>
                    <div class="closing-action-card" data-interactive-card><div class="closing-action-step">Step 02</div><div class="closing-action-text">Enter 6-Digit Access Code</div></div>
                    <div class="closing-action-card" data-interactive-card><div class="closing-action-step">Step 03</div><div class="closing-action-text">Start Chapter 1: Decode Addiction</div></div>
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
                  <img src="assets/web/scenes/mascot-educator.webp" alt="Mind & Manas educator mascot"
                    style="height: 375px; width: auto; object-fit: contain; border-radius: 24px; box-shadow: 0 20px 36px rgba(0,0,0,0.32);" />
                  <div style="background: #F7F8F4; padding: 10px; border-radius: 22px; box-shadow: 0 18px 40px rgba(0,0,0,0.3); margin-bottom: 10px;">
                    ${qrPlaceholder({ compact: true })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        `;
      },
    },
  ];

  window.MIND_MANAS_DECKS.educators = {
    key: 'educators',
    label: 'Educators',
    badge: 'Teachers & Faculty',
    tagline: 'THINK BETTER. LIVE BETTER.',
    subtitle: '5-Step Teacher Setup, Access Code, Passphrase & Chapters',
    duration: '10 min',
    accent: '#064E3B',
    slides,
  };
})();
