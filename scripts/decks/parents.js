window.MIND_MANAS_DECKS = window.MIND_MANAS_DECKS || {};

(function () {
  const { headerBar, mainLogosPill, phoneMockup, qrPlaceholder } = window.MIND_MANAS_COMPONENTS;

  const slides = [
    {
      id: 'par-01',
      number: 1,
      title: 'Parent Orientation – Cover',
      durationHint: '1 min',
      notes: 'Welcome parents warmly on behalf of Rathinam Group of Institutions, Coimbatore. Introduce Mind & Manas as a calm, practical guide helping families keep their homes safe.',
      render() {
        return `
          <div class="slide slide--closing" data-slide="1">
            <div class="slide-inner">
              <div class="slide-header-bar">
                ${mainLogosPill()}
                <div class="step-pill" style="background: rgba(255,255,255,0.14); border: 1px solid rgba(184,231,212,0.3);">
                  <span class="step-num">PAR</span><span>Parent Orientation</span>
                </div>
              </div>

              <div class="closing-grid">
                <div>
                  <div class="tagline-badge" style="margin-bottom: 16px;">BE A PART OF YOUR CHILD&rsquo;S LEARNING JOURNEY.</div>
                  <h1 class="slide-title" style="color: #FFFFFF; font-size: 48px; line-height: 1.06;">
                    GET STARTED<br/>AS A PARENT
                  </h1>
                  <p style="margin-top: 16px; font-size: 20px; line-height: 1.45; color: var(--mm-mint); font-weight: 700;">
                    Practical guidance to help you support your child and keep your home a safe place.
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
                    imgSrc: 'assets/web/screens/parent-chapters-hd.webp',
                    alt: 'Mind & Manas Parent chapters dashboard screen',
                    size: 'md',
                  })}
                  <img src="assets/web/scenes/mascot-parent.webp" alt="Mind & Manas Mascot welcoming parents warmly"
                    style="height: 390px; width: auto; object-fit: contain; border-radius: 22px; box-shadow: 0 18px 32px rgba(0,0,0,0.3);" />
                </div>
              </div>
            </div>
          </div>
        `;
      },
    },
    {
      id: 'par-02',
      number: 2,
      title: 'Step 1 – Download Mind & Manas',
      durationHint: '1 min',
      notes: 'Show parents how to search for Mind & Manas by Vimi Magic on Google Play Store or the Apple App Store.',
      render() {
        return `
          <div class="slide" data-slide="2">
            <div class="slide-inner">
              ${headerBar({ stepLabel: { num: '1', label: 'Parent Onboarding' } })}
              <div style="margin-bottom: 16px;">
                <h2 class="slide-title">STEP 1 &ndash; DOWNLOAD MIND &amp; MANAS.</h2>
                <p class="slide-subtitle">Install the official app on Android or iOS.</p>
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
      id: 'par-03',
      number: 3,
      title: 'Step 2 – Select "I\'m a Parent"',
      durationHint: '1 min',
      notes: 'Point out the "I\'m a Parent" option at the bottom of the app landing screen, plus the English / Tamil language switcher.',
      render() {
        return `
          <div class="slide" data-slide="3">
            <div class="slide-inner">
              ${headerBar({ stepLabel: { num: '2', label: 'Parent Onboarding' } })}
              <div style="margin-bottom: 14px;">
                <h2 class="slide-title">STEP 2 &ndash; SELECT &ldquo;I&rsquo;M A PARENT&rdquo;.</h2>
                <p class="slide-subtitle">Choose the parent track on the Mind &amp; Manas welcome screen.</p>
              </div>

              <div class="walkthrough-grid">
                <div class="phone-showcase-panel phone-showcase-panel--split" style="overflow: hidden;">
                  <div style="padding-left: 8px; position: relative; z-index: 3;">
                    ${phoneMockup({
                      imgSrc: 'assets/web/screens/app-role-select-v2-hd.webp',
                      alt: "Mind & Manas landing screen highlighting I'm a Parent",
                      size: 'md',
                      overlaysHtml: `
                        <div class="ext-callout ext-callout--amber" data-pointer-sync="3" style="top: 84%; right: -168px;">
                          <span>&larr; Select &ldquo;I&rsquo;m a Parent&rdquo;</span>
                        </div>
                      `,
                    })}
                  </div>
                  <img src="assets/web/scenes/mascot-guide-left.webp" alt="Mascot guiding parents"
                    style="height: 360px; width: auto; object-fit: contain; border-radius: 18px; align-self: flex-end;" />
                </div>

                <ol class="instruction-list">
                  <li class="instruction-item" data-interactive-card data-step-sync="1"><div class="instruction-num">1</div><div class="instruction-text">Open the <strong>Mind &amp; Manas</strong> app.</div></li>
                  <li class="instruction-item" data-interactive-card data-step-sync="2"><div class="instruction-num">2</div><div class="instruction-text">Choose <strong>English</strong> or <strong>தமிழ்</strong> at the top.</div></li>
                  <li class="instruction-item is-highlighted" data-interactive-card data-step-sync="3"><div class="instruction-num">3</div><div class="instruction-text">Tap <strong>I&rsquo;m a Parent</strong>.</div></li>
                  <li class="instruction-item" data-interactive-card data-step-sync="4"><div class="instruction-num">4</div><div class="instruction-text">Follow the welcome screens to link your child.</div></li>
                </ol>
              </div>
            </div>
          </div>
        `;
      },
    },
    {
      id: 'par-04',
      number: 4,
      title: 'Step 3 – Link to Your Child',
      durationHint: '1.5 min',
      notes: 'Show how parents link their child using their school admission number. Click any step to highlight on screen.',
      render() {
        return `
          <div class="slide" data-slide="4">
            <div class="slide-inner">
              ${headerBar({ stepLabel: { num: '3', label: 'Parent Onboarding' } })}
              <div style="margin-bottom: 14px;">
                <h2 class="slide-title">STEP 3 &ndash; LINK TO YOUR CHILD.</h2>
                <p class="slide-subtitle">Connect your child&rsquo;s admission number so your school can see family engagement.</p>
              </div>

              <div class="walkthrough-grid">
                <div class="phone-showcase-panel">
                  ${phoneMockup({
                    imgSrc: 'assets/web/screens/parent-link-child-hd.webp',
                    alt: 'Welcome, Parent screen for linking child by admission number',
                    size: 'lg',
                    overlaysHtml: `
                      <div class="ext-callout" data-pointer-sync="1" style="top: 63%; left: -162px;"><span class="num-badge">1</span><span>Linked Child</span></div>
                      <div class="ext-callout ext-callout--amber" data-pointer-sync="2" style="top: 72%; right: -162px;"><span class="num-badge" style="background: #064E3B; color: #FFFFFF;">2</span><span>Add by Adm No.</span></div>
                    `,
                  })}
                </div>

                <ol class="instruction-list">
                  <li class="instruction-item" data-interactive-card data-step-sync="1"><div class="instruction-num">1</div><div class="instruction-text">View children already linked on your device.</div></li>
                  <li class="instruction-item is-highlighted" data-interactive-card data-step-sync="2"><div class="instruction-num">2</div><div class="instruction-text">Tap <strong>Add a child by admission number</strong>.</div></li>
                  <li class="instruction-item" data-interactive-card data-step-sync="3"><div class="instruction-num">3</div><div class="instruction-text">Select your child&rsquo;s school and enter their admission number.</div></li>
                  <li class="instruction-item" data-interactive-card data-step-sync="4"><div class="instruction-num">4</div><div class="instruction-text">Have more than one child? You can add multiple children.</div></li>
                </ol>
              </div>
            </div>
          </div>
        `;
      },
    },
    {
      id: 'par-05',
      number: 5,
      title: 'Step 4 – Create Your Family Profile',
      durationHint: '1 min',
      notes: 'Point out that several family members can each have their own profile. Entering an email is optional and only used so the school can send reminders.',
      render() {
        return `
          <div class="slide" data-slide="5">
            <div class="slide-inner">
              ${headerBar({ stepLabel: { num: '4', label: 'Parent Onboarding' } })}
              <div style="margin-bottom: 14px;">
                <h2 class="slide-title">STEP 4 &ndash; CREATE YOUR PROFILE.</h2>
                <p class="slide-subtitle">Several family members can each have their own profile.</p>
              </div>

              <div class="walkthrough-grid">
                <div class="phone-showcase-panel">
                  ${phoneMockup({
                    imgSrc: 'assets/web/screens/parent-profile-hd.webp',
                    alt: 'Welcome, Parent name and optional email screen',
                    size: 'lg',
                    overlaysHtml: `
                      <div class="ext-callout" data-pointer-sync="2" style="top: 66%; left: -146px;"><span class="num-badge">2</span><span>Your Name</span></div>
                      <div class="ext-callout" data-pointer-sync="3" style="top: 75%; left: -156px;"><span class="num-badge">3</span><span>Email (Opt.)</span></div>
                      <div class="ext-callout ext-callout--amber" data-pointer-sync="4" style="top: 87%; right: -152px;"><span class="num-badge" style="background: #064E3B; color: #FFFFFF;">4</span><span>Start Learning</span></div>
                    `,
                  })}
                </div>

                <ol class="instruction-list">
                  <li class="instruction-item" data-interactive-card data-step-sync="1"><div class="instruction-num">1</div><div class="instruction-text">Confirm your linked child (or tap <strong>+ Add another child</strong>).</div></li>
                  <li class="instruction-item is-highlighted" data-interactive-card data-step-sync="2"><div class="instruction-num">2</div><div class="instruction-text">Enter <strong>Your name</strong>.</div></li>
                  <li class="instruction-item" data-interactive-card data-step-sync="3"><div class="instruction-num">3</div><div class="instruction-text">Add <strong>Your email (optional)</strong> if you want school reminders.</div></li>
                  <li class="instruction-item is-highlighted" data-interactive-card data-step-sync="4"><div class="instruction-num">4</div><div class="instruction-text">Tap <strong>Start learning</strong>.</div></li>
                </ol>
              </div>
            </div>
          </div>
        `;
      },
    },
    {
      id: 'par-06',
      number: 6,
      title: 'Step 5 – Explore All 3 Parent Chapters',
      durationHint: '1.5 min',
      notes: 'Show all 3 Parent Chapters: Chapter 1 (The Power of Home), Chapter 2 (Know What Is Out There), and Chapter 3 (The Home That Protects). Click any chapter card to highlight it.',
      render() {
        return `
          <div class="slide" data-slide="6">
            <div class="slide-inner">
              ${headerBar({ stepLabel: { num: '5', label: 'Parent Chapters' } })}
              <div style="margin-bottom: 12px;">
                <h2 class="slide-title">STEP 5 &ndash; BEGIN YOUR PARENT CHAPTERS.</h2>
                <p class="slide-subtitle">Helping your child grow up safe &mdash; 3 practical chapters for families.</p>
              </div>

              <div class="walkthrough-grid">
                <div class="phone-showcase-panel" style="background: linear-gradient(135deg, #7A1E3A 0%, #9E2A4B 100%); border-color: rgba(255,255,255,0.2);">
                  ${phoneMockup({
                    imgSrc: 'assets/web/screens/parent-chapters-hd.webp',
                    alt: 'Parent Chapters Dashboard showing Chapter 1 The Power of Home and Chapter 2 Know What Is Out There',
                    size: 'lg',
                    overlaysHtml: `
                      <div class="ext-callout ext-callout--amber" data-pointer-sync="1" style="top: 78%; right: -146px;">
                        <span>&larr; Tap Start</span>
                      </div>
                    `,
                  })}
                </div>

                <div style="display: flex; flex-direction: column; gap: 14px;">
                  <div class="chapter-card chapter-card--focus" data-interactive-card data-step-sync="1">
                    <div>
                      <div style="font-size: 12px; font-weight: 800; letter-spacing: 0.08em; color: var(--mm-amber); margin-bottom: 4px;">CHAPTER 1 &bull; 6 PARTS</div>
                      <div class="chapter-title">The Power of Home</div>
                      <div style="font-size: 14px; color: var(--mm-mint); margin-top: 2px;">What addiction is, and why you matter most</div>
                    </div>
                    <div class="chapter-action-pill">Start</div>
                  </div>

                  <div class="chapter-card" data-interactive-card>
                    <div>
                      <div style="font-size: 12px; font-weight: 800; color: var(--mm-teal);">CHAPTER 2 &bull; 7 PARTS</div>
                      <div class="chapter-title" style="color: var(--mm-deep-green);">Know What Is Out There</div>
                      <div style="font-size: 13.5px; color: var(--mm-ink-muted); margin-top: 2px;">A calm parent&rsquo;s guide to drugs</div>
                    </div>
                    <div class="chapter-locked-pill">Up Next</div>
                  </div>

                  <div class="chapter-card" data-interactive-card>
                    <div>
                      <div style="font-size: 12px; font-weight: 800; color: var(--mm-teal);">CHAPTER 3 &bull; 6 PARTS</div>
                      <div class="chapter-title" style="color: var(--mm-deep-green);">The Home That Protects</div>
                      <div style="font-size: 13.5px; color: var(--mm-ink-muted); margin-top: 2px;">Small ways parents keep kids safe</div>
                    </div>
                    <div class="chapter-locked-pill">Up Next</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        `;
      },
    },
    {
      id: 'par-07',
      number: 7,
      title: 'Parent Closing',
      durationHint: '1 min',
      notes: 'Thank parents for partnering with the school and NCB × CBSE to keep children informed and safe.',
      render() {
        return `
          <div class="slide slide--closing" data-slide="7">
            <div class="slide-inner">
              ${headerBar({ dark: true })}
              <div class="closing-grid">
                <div>
                  <div class="tagline-badge" style="font-size: 16px; padding: 10px 22px; margin-bottom: 14px;">THINK BETTER. LIVE BETTER.</div>
                  <h2 class="slide-title" style="color: #FFFFFF; font-size: 46px;">SUPPORT YOUR CHILD TODAY.</h2>
                  <p style="margin-top: 12px; font-size: 20px; line-height: 1.45; color: var(--mm-mint); font-weight: 600;">
                    Be a part of your child&rsquo;s learning journey &mdash; one conversation and one chapter at a time.
                  </p>
                  <div class="closing-actions">
                    <div class="closing-action-card" data-interactive-card><div class="closing-action-step">Step 01</div><div class="closing-action-text">Download Mind &amp; Manas.</div></div>
                    <div class="closing-action-card" data-interactive-card><div class="closing-action-step">Step 02</div><div class="closing-action-text">Link your child&rsquo;s admission no.</div></div>
                    <div class="closing-action-card" data-interactive-card><div class="closing-action-step">Step 03</div><div class="closing-action-text">Start Chapter 1: The Power of Home.</div></div>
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
                  <img src="assets/web/scenes/mascot-parent.webp" alt="Mind & Manas parent mascot"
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

  window.MIND_MANAS_DECKS.parents = {
    key: 'parents',
    label: 'Parents',
    badge: 'Families',
    tagline: "BE A PART OF YOUR CHILD'S LEARNING JOURNEY.",
    subtitle: 'App Setup, Linking Child Admission Numbers & Family Chapters',
    duration: '10 min',
    accent: '#9E2A4B',
    slides,
  };
})();
