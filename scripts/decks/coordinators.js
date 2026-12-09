window.MIND_MANAS_DECKS = window.MIND_MANAS_DECKS || {};

(function () {
  const { headerBar, mainLogosPill, qrPlaceholder } = window.MIND_MANAS_COMPONENTS;

  const slides = [
    {
      id: 'coord-01',
      number: 1,
      title: 'School Coordinator Orientation – Cover',
      durationHint: '1 min',
      notes: 'Welcome CBSE school coordinators on behalf of Rathinam Group of Institutions, Coimbatore. Clarify that coordinators manage their school through the web portal at www.mindandmanas.in on a computer.',
      render() {
        return `
          <div class="slide slide--closing" data-slide="1">
            <div class="slide-inner">
              <div class="slide-header-bar">
                ${mainLogosPill()}
                <div class="step-pill" style="background: rgba(255,255,255,0.14); border: 1px solid rgba(184,231,212,0.3);">
                  <span class="step-num">WEB</span><span>School Coordinator Portal</span>
                </div>
              </div>

              <div class="closing-grid" style="grid-template-columns: 1.05fr 0.95fr;">
                <div>
                  <div class="tagline-badge" style="margin-bottom: 16px;">THINK BETTER. LIVE BETTER.</div>
                  <h1 class="slide-title" style="color: #FFFFFF; font-size: 46px; line-height: 1.08;">
                    SCHOOL COORDINATOR ORIENTATION
                  </h1>
                  <p style="margin-top: 16px; font-size: 20px; line-height: 1.45; color: var(--mm-mint); font-weight: 700;">
                    Manage your school on the Mind &amp; Manas web portal &mdash; track student completion, invite teachers, and collaborate with NCB.
                  </p>
                  <p style="margin-top: 10px; font-size: 16px; color: rgba(247,248,244,0.88); font-weight: 600;">
                    Web Portal: <strong>www.mindandmanas.in</strong> &bull; NCB &times; CBSE Initiative
                  </p>

                  <div class="presenter-card" style="margin-top: 24px;">
                    <div>
                      <div class="presenter-label">Presented by</div>
                      <div class="presenter-name">Rathinam Group of Institutions, Coimbatore</div>
                    </div>
                  </div>
                </div>

                <div style="display: flex; align-items: center; justify-content: center;">
                  <img src="assets/web/scenes/mascot-coordinator.webp" alt="Mind & Manas Mascot presenting the School Coordinator Web Portal"
                    style="width: 100%; max-height: 430px; object-fit: contain; border-radius: 24px; box-shadow: 0 20px 40px rgba(0,0,0,0.3);" />
                </div>
              </div>
            </div>
          </div>
        `;
      },
    },
    {
      id: 'coord-02',
      number: 2,
      title: 'Step 1 – Website Access & Set Password',
      durationHint: '1.5 min',
      notes: 'Show coordinators how to set their password from the NCB invite email, visit www.mindandmanas.in, and click Co-ordinator Sign In at the top right.',
      render() {
        return `
          <div class="slide" data-slide="2">
            <div class="slide-inner">
              ${headerBar({ stepLabel: { num: '1', label: 'Coordinator Setup' } })}
              <div style="margin-bottom: 12px;">
                <h2 class="slide-title">STEP 1 &ndash; WEBSITE ACCESS &amp; SET PASSWORD.</h2>
                <p class="slide-subtitle">Use the Mind &amp; Manas web portal on a computer via <strong>www.mindandmanas.in</strong>.</p>
              </div>

              <div class="two-col-grid" style="grid-template-columns: 1.16fr 0.84fr; gap: 24px; align-items: stretch;">
                <div style="display: flex; flex-direction: column; gap: 14px; justify-content: space-between;">
                  <div style="position: relative; border-radius: 18px; overflow: hidden; background: transparent;">
                    <img src="assets/web/screens/coord-website-home.webp" alt="Mind & Manas website homepage showing Co-ordinator Sign In"
                      style="width: 100%; height: 268px; object-fit: contain; display: block;" />
                    <div class="ext-callout ext-callout--amber" data-pointer-sync="3" style="top: 10%; right: 16px;"><span>Click Co-ordinator Sign In</span></div>
                  </div>

                  <div class="card card-mint" data-interactive-card data-step-sync="1" style="display: flex; align-items: center; gap: 20px; padding: 18px 22px; flex: 1;">
                    <img src="assets/web/screens/coord-step-1.webp" alt="Set your password email invite" style="height: 158px; width: auto; border-radius: 12px; flex-shrink: 0;" />
                    <div>
                      <div style="font-family: var(--font-heading); font-weight: 800; font-size: 21px; color: var(--mm-deep-green);">First-Time Password Setup</div>
                      <div style="font-size: 16px; font-weight: 700; color: var(--mm-ink); margin-top: 8px; line-height: 1.45;">
                        Open the email <strong>&ldquo;You have been added to Mind &amp; Manas&rdquo;</strong> and tap <strong>Set your password</strong>.
                      </div>
                      <div style="font-size: 14px; font-weight: 600; color: var(--mm-teal); margin-top: 6px;">
                        Link expired? Ask your NCB admin to resend the invite.
                      </div>
                    </div>
                  </div>
                </div>

                <ol class="instruction-list" style="justify-content: center;">
                  <li class="instruction-item is-highlighted" data-interactive-card data-step-sync="1"><div class="instruction-num">1</div><div class="instruction-text">Open the invite email and tap <strong>Set your password</strong>.</div></li>
                  <li class="instruction-item" data-interactive-card data-step-sync="2"><div class="instruction-num">2</div><div class="instruction-text">Visit <strong>www.mindandmanas.in</strong> on a computer.</div></li>
                  <li class="instruction-item is-highlighted" data-interactive-card data-step-sync="3"><div class="instruction-num">3</div><div class="instruction-text">Click <strong>Co-ordinator Sign In</strong> in the top-right corner.</div></li>
                </ol>
              </div>
            </div>
          </div>
        `;
      },
    },
    {
      id: 'coord-03',
      number: 3,
      title: 'Step 2 – Sign In to Your Coordinator Account',
      durationHint: '1.5 min',
      notes: 'Show the actual Coordinator Sign In screen: enter the school coordinator email issued for your CBSE school, click NEXT, and enter your password. First time signing in, enter student and faculty counts.',
      render() {
        return `
          <div class="slide" data-slide="3">
            <div class="slide-inner">
              ${headerBar({ stepLabel: { num: '2', label: 'Coordinator Sign In' } })}
              <div style="margin-bottom: 14px;">
                <h2 class="slide-title">STEP 2 &ndash; COORDINATOR PORTAL SIGN IN.</h2>
                <p class="slide-subtitle">Sign in with the coordinator account issued for your CBSE school.</p>
              </div>

              <div class="two-col-grid" style="grid-template-columns: 1.18fr 0.82fr; gap: 26px;">
                <div class="scene-frame" style="height: 365px; background: #FFFFFF; padding: 10px;">
                  <img src="assets/web/screens/coord-signin.webp" alt="Mind & Manas Coordinators Sign In web page" style="object-fit: contain;" />
                </div>

                <ol class="instruction-list">
                  <li class="instruction-item is-highlighted" data-interactive-card><div class="instruction-num">1</div><div class="instruction-text">Enter your school coordinator <strong>email address</strong>.</div></li>
                  <li class="instruction-item" data-interactive-card><div class="instruction-num">2</div><div class="instruction-text">Click <strong>NEXT</strong> and enter your password.</div></li>
                  <li class="instruction-item" data-interactive-card><div class="instruction-num">3</div><div class="instruction-text">First time signing in? Enter your school&rsquo;s student and faculty counts and tap <strong>Save</strong>.</div></li>
                </ol>
              </div>
            </div>
          </div>
        `;
      },
    },
    {
      id: 'coord-04',
      number: 4,
      title: 'Step 3 – Explore Your School Dashboard',
      durationHint: '2 min',
      notes: 'Walk through the live Coordinator Dashboard: top tabs switch between Students, Teachers, and Parents; central bar shows Completed all / In progress / Registered; bottom cards show city comparison and Parent Engagement; right card shows Activities from NCB.',
      render() {
        return `
          <div class="slide" data-slide="4">
            <div class="slide-inner">
              ${headerBar({ stepLabel: { num: '3', label: 'Live School Dashboard' } })}
              <div style="margin-bottom: 12px;">
                <h2 class="slide-title">STEP 3 &ndash; YOUR SCHOOL DASHBOARD.</h2>
                <p class="slide-subtitle">Track enrolment, completion progress, parent engagement, and NCB activities in real time.</p>
              </div>

              <div class="two-col-grid" style="grid-template-columns: 1.28fr 0.72fr; gap: 22px;">
                <div class="scene-frame" style="height: 445px; background: #FFFFFF; padding: 8px;">
                  <img src="assets/web/screens/coord-dashboard.webp" alt="Mind & Manas School Coordinator Dashboard" style="object-fit: contain;" />
                </div>

                <div style="display: flex; flex-direction: column; gap: 12px;">
                  <div class="card card-mint" data-interactive-card style="padding: 15px 18px;">
                    <div style="font-family: var(--font-heading); font-weight: 800; font-size: 16px; color: var(--mm-deep-green);">Students, Teachers &amp; Parents</div>
                    <div style="font-size: 14px; font-weight: 600; color: var(--mm-ink-muted); margin-top: 4px;">Switch views at the top right to see each group&rsquo;s progress.</div>
                  </div>
                  <div class="card" data-interactive-card style="padding: 15px 18px;">
                    <div style="font-family: var(--font-heading); font-weight: 800; font-size: 16px; color: var(--mm-deep-green);">School vs. City Comparison</div>
                    <div style="font-size: 14px; font-weight: 600; color: var(--mm-ink-muted); margin-top: 4px;">See your completion rate alongside your city/district average.</div>
                  </div>
                  <div class="card" data-interactive-card style="padding: 15px 18px;">
                    <div style="font-family: var(--font-heading); font-weight: 800; font-size: 16px; color: var(--mm-deep-green);">Activities from NCB</div>
                    <div style="font-size: 14px; font-weight: 600; color: var(--mm-ink-muted); margin-top: 4px;">View and submit school awareness activities such as Voices of Manas.</div>
                  </div>
                  <div class="card card-mint" data-interactive-card style="padding: 15px 18px;">
                    <div style="font-family: var(--font-heading); font-weight: 800; font-size: 16px; color: var(--mm-deep-green);">Parent Engagement</div>
                    <div style="font-size: 14px; font-weight: 600; color: var(--mm-ink-muted); margin-top: 4px;">Monitor how many students have a parent following along on the app.</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        `;
      },
    },
    {
      id: 'coord-05',
      number: 5,
      title: 'Step 4 – See Your Learners (Students & Roster)',
      durationHint: '1.5 min',
      notes: 'Show the Learners -> Students screen. Emphasize student privacy: students appear by admission number only. Schools can load a local Excel/CSV roster to view names or generate certificates.',
      render() {
        return `
          <div class="slide" data-slide="5">
            <div class="slide-inner">
              ${headerBar({ stepLabel: { num: '4', label: 'Learners & Privacy' } })}
              <div style="margin-bottom: 12px;">
                <h2 class="slide-title">STEP 4 &ndash; SEE YOUR LEARNERS.</h2>
                <p class="slide-subtitle">View every admission number, chapter progress, and generate student certificates.</p>
              </div>

              <div class="two-col-grid" style="grid-template-columns: 1.24fr 0.76fr; gap: 22px;">
                <div class="scene-frame" style="height: 455px; background: #FFFFFF; padding: 8px;">
                  <img src="assets/web/screens/coord-students-full.webp" alt="Coordinator Learners Students portal screen" style="object-fit: contain;" />
                </div>

                <ol class="instruction-list" style="gap: 12px;">
                  <li class="instruction-item" data-interactive-card><div class="instruction-num">1</div><div class="instruction-text" style="font-size: 18px;">Open <strong>Learners</strong> from the left sidebar.</div></li>
                  <li class="instruction-item" data-interactive-card><div class="instruction-num">2</div><div class="instruction-text" style="font-size: 18px;">Track each admission number&rsquo;s chapter progress &amp; last activity.</div></li>
                  <li class="instruction-item is-highlighted" data-interactive-card><div class="instruction-num">3</div><div class="instruction-text" style="font-size: 18px;">Tap <strong>+ Roster (Excel)</strong> to view names locally on your device only.</div></li>
                  <li class="instruction-item" data-interactive-card><div class="instruction-num">4</div><div class="instruction-text" style="font-size: 18px;">Use <strong>Generate certificate</strong> when needed for a student.</div></li>
                </ol>
              </div>
            </div>
          </div>
        `;
      },
    },
    {
      id: 'coord-06',
      number: 6,
      title: 'Step 5 – Add Your Teachers',
      durationHint: '1.5 min',
      notes: 'Show the Learners -> Teachers screen: add a single teacher by email (automatically emails code) or Bulk add (Excel) and click Issue code when ready.',
      render() {
        return `
          <div class="slide" data-slide="6">
            <div class="slide-inner">
              ${headerBar({ stepLabel: { num: '5', label: 'Add Your Teachers' } })}
              <div style="margin-bottom: 12px;">
                <h2 class="slide-title">STEP 5 &ndash; ADD YOUR TEACHERS.</h2>
                <p class="slide-subtitle">Invite teachers individually or via Excel so they can unlock Educator chapters.</p>
              </div>

              <div class="two-col-grid" style="grid-template-columns: 1.24fr 0.76fr; gap: 22px;">
                <div class="scene-frame" style="height: 455px; background: #FFFFFF; padding: 8px;">
                  <img src="assets/web/screens/coord-educators-full.webp" alt="Coordinator Educators Teachers management screen" style="object-fit: contain;" />
                </div>

                <ol class="instruction-list" style="gap: 12px;">
                  <li class="instruction-item" data-interactive-card><div class="instruction-num">1</div><div class="instruction-text" style="font-size: 18px;">On <strong>Learners</strong>, select the <strong>Teachers</strong> tab.</div></li>
                  <li class="instruction-item is-highlighted" data-interactive-card><div class="instruction-num">2</div><div class="instruction-text" style="font-size: 18px;">Enter a teacher&rsquo;s email and tap <strong>Add teacher</strong> (code emailed straight away).</div></li>
                  <li class="instruction-item" data-interactive-card><div class="instruction-num">3</div><div class="instruction-text" style="font-size: 18px;">Or use <strong>Bulk add (Excel)</strong> and tap <strong>Issue code</strong> when ready.</div></li>
                  <li class="instruction-item" data-interactive-card><div class="instruction-num">4</div><div class="instruction-text" style="font-size: 18px;">View codes, track teacher progress, or send a <strong>Remind</strong> anytime.</div></li>
                </ol>
              </div>
            </div>
          </div>
        `;
      },
    },
    {
      id: 'coord-07',
      number: 7,
      title: 'Step 6 – Add Coordinators (Share the Work)',
      durationHint: '1.5 min',
      notes: 'Explain the Coordinators tab: schools can add colleagues by email so they get an invite to set their password and share the same access. A school always keeps at least one coordinator.',
      render() {
        return `
          <div class="slide" data-slide="7">
            <div class="slide-inner">
              ${headerBar({ stepLabel: { num: '6', label: 'Add Coordinators' } })}
              <div style="margin-bottom: 12px;">
                <h2 class="slide-title">STEP 6 &ndash; ADD COORDINATORS.</h2>
                <p class="slide-subtitle">Share school management with colleagues &mdash; up to five coordinators per school.</p>
              </div>

              <div class="two-col-grid" style="grid-template-columns: 1.24fr 0.76fr; gap: 22px;">
                <div class="scene-frame" style="height: 455px; background: #FFFFFF; padding: 8px;">
                  <img src="assets/web/screens/coord-coordinators-full.webp" alt="Coordinator Add a coordinator screen" style="object-fit: contain;" />
                </div>

                <ol class="instruction-list" style="gap: 12px;">
                  <li class="instruction-item" data-interactive-card><div class="instruction-num">1</div><div class="instruction-text" style="font-size: 18px;">Open <strong>Coordinators</strong> from the left sidebar.</div></li>
                  <li class="instruction-item" data-interactive-card><div class="instruction-num">2</div><div class="instruction-text" style="font-size: 18px;">Enter your colleague&rsquo;s <strong>Full name</strong>, <strong>email</strong>, and optional phone.</div></li>
                  <li class="instruction-item is-highlighted" data-interactive-card><div class="instruction-num">3</div><div class="instruction-text" style="font-size: 18px;">Tap <strong>Add coordinator</strong> &mdash; they receive an invite to set their password.</div></li>
                  <li class="instruction-item" data-interactive-card><div class="instruction-num">4</div><div class="instruction-text" style="font-size: 18px;">A school can have <strong>up to 5 coordinators</strong> sharing the same access.</div></li>
                </ol>
              </div>
            </div>
          </div>
        `;
      },
    },
    {
      id: 'coord-08',
      number: 8,
      title: 'Step 7 – Messages (Ask for Help)',
      durationHint: '1.5 min',
      notes: 'Show the Messages screen: coordinators can raise technical, roster, or certificate questions directly with NCB staff and track Open or Closed threads.',
      render() {
        return `
          <div class="slide" data-slide="8">
            <div class="slide-inner">
              ${headerBar({ stepLabel: { num: '7', label: 'Ask for Help' } })}
              <div style="margin-bottom: 12px;">
                <h2 class="slide-title">STEP 7 &ndash; MESSAGES &amp; SUPPORT.</h2>
                <p class="slide-subtitle">Raise an issue with NCB staff directly inside the portal.</p>
              </div>

              <div class="two-col-grid" style="grid-template-columns: 1.24fr 0.76fr; gap: 22px;">
                <div class="scene-frame" style="height: 455px; background: #FFFFFF; padding: 8px;">
                  <img src="assets/web/screens/coord-messages-full.webp" alt="Coordinator Messages support screen" style="object-fit: contain;" />
                </div>

                <ol class="instruction-list" style="gap: 12px;">
                  <li class="instruction-item" data-interactive-card><div class="instruction-num">1</div><div class="instruction-text" style="font-size: 18px;">Open <strong>Messages</strong> from the left sidebar.</div></li>
                  <li class="instruction-item is-highlighted" data-interactive-card><div class="instruction-num">2</div><div class="instruction-text" style="font-size: 18px;">Tap <strong>+ New message</strong> to write to the NCB / Mind &amp; Manas team.</div></li>
                  <li class="instruction-item" data-interactive-card><div class="instruction-num">3</div><div class="instruction-text" style="font-size: 18px;">Report school search, roster file, or certificate questions.</div></li>
                  <li class="instruction-item" data-interactive-card><div class="instruction-num">4</div><div class="instruction-text" style="font-size: 18px;">Filter threads by <strong>All</strong>, <strong>Open</strong>, or <strong>Closed</strong> to view replies.</div></li>
                </ol>
              </div>
            </div>
          </div>
        `;
      },
    },
    {
      id: 'coord-09',
      number: 9,
      title: 'Coordinator Closing & Summary',
      durationHint: '1 min',
      notes: 'Wrap up the School Coordinator session, share www.mindandmanas.in and the MANAS Helpline 1933, and thank the school team.',
      render() {
        return `
          <div class="slide slide--closing" data-slide="9">
            <div class="slide-inner">
              ${headerBar({ dark: true })}
              <div class="closing-grid">
                <div>
                  <div class="tagline-badge" style="font-size: 16px; padding: 10px 22px; margin-bottom: 14px;">THINK BETTER. LIVE BETTER.</div>
                  <h2 class="slide-title" style="color: #FFFFFF; font-size: 44px;">YOUR SCHOOL PORTAL IS READY.</h2>
                  <p style="margin-top: 12px; font-size: 20px; line-height: 1.45; color: var(--mm-mint); font-weight: 600;">
                    Sign in, invite your teachers, and track your school&rsquo;s Mind &amp; Manas journey.
                  </p>
                  <div class="closing-actions">
                    <div class="closing-action-card" data-interactive-card><div class="closing-action-step">Action 01</div><div class="closing-action-text">Sign in at mindandmanas.in</div></div>
                    <div class="closing-action-card" data-interactive-card><div class="closing-action-step">Action 02</div><div class="closing-action-text">Invite teachers &amp; co-ordinators</div></div>
                    <div class="closing-action-card" data-interactive-card><div class="closing-action-step">Action 03</div><div class="closing-action-text">Track Learners &amp; NCB Activities</div></div>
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
                <div style="display: flex; align-items: center; justify-content: center; gap: 14px;">
                  <img src="assets/web/scenes/mascot-coordinator.webp" alt="Mind & Manas coordinator mascot"
                    style="width: 280px; max-height: 375px; object-fit: contain; border-radius: 24px; box-shadow: 0 20px 36px rgba(0,0,0,0.32);" />
                  <div style="background: #F7F8F4; padding: 10px; border-radius: 22px; box-shadow: 0 18px 40px rgba(0,0,0,0.3);">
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

  window.MIND_MANAS_DECKS.coordinators = {
    key: 'coordinators',
    label: 'Coordinators',
    badge: 'Web Portal',
    tagline: 'THINK BETTER. LIVE BETTER.',
    subtitle: 'Web Portal Sign-In, Dashboard, Learners, Teachers, Coordinators & Messages',
    duration: '12 min',
    accent: '#064E3B',
    slides,
  };
})();
