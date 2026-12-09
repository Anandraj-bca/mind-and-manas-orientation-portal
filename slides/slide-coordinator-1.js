window.MIND_MANAS_SLIDES[12] = {
  id: 'slide-13-coordinator-setup',
  number: 13,
  title: 'Get Started as a School Coordinator',
  durationHint: '2 min',
  notes: 'Walk school coordinators through Steps 1–3 on the web portal: setting their password from the invite email, signing in to view school student & faculty counts, and checking learner progress in Learners (with local Excel roster support).',
  render() {
    const { headerBar } = window.MIND_MANAS_COMPONENTS;
    return `
      <div class="slide" data-slide="13">
        <div class="slide-inner">
          ${headerBar({ stepLabel: { num: '1–3', label: 'School Coordinator Setup' } })}
          <div style="margin-bottom: 16px;">
            <h2 class="slide-title">GET STARTED AS A SCHOOL COORDINATOR</h2>
            <p class="slide-subtitle">Set up your school account and track your school&rsquo;s progress.</p>
          </div>

          <div class="coord-grid">
            <article class="coord-card">
              <div class="coord-card-shot">
                <img src="assets/web/screens/coord-step-1.webp" alt="Step 1 Set your password email invitation screen" />
              </div>
              <div class="coord-card-body">
                <span class="coord-step-tag">Step 1</span>
                <h3 class="coord-card-title">SET YOUR PASSWORD</h3>
                <p class="coord-card-text">
                  Open the email &ldquo;You have been added to Mind &amp; Manas&rdquo; and tap Set your password.
                </p>
              </div>
            </article>

            <article class="coord-card">
              <div class="coord-card-shot">
                <img src="assets/web/screens/coord-step-2.webp" alt="Step 2 Sign in to your coordinator dashboard screen" />
              </div>
              <div class="coord-card-body">
                <span class="coord-step-tag">Step 2</span>
                <h3 class="coord-card-title">SIGN IN TO YOUR DASHBOARD</h3>
                <p class="coord-card-text">
                  Sign in on a computer. The dashboard displays your school&rsquo;s student and faculty counts.
                </p>
              </div>
            </article>

            <article class="coord-card">
              <div class="coord-card-shot">
                <img src="assets/web/screens/coord-step-3.webp" alt="Step 3 See your learners admission numbers and roster screen" />
              </div>
              <div class="coord-card-body">
                <span class="coord-step-tag">Step 3</span>
                <h3 class="coord-card-title">SEE YOUR LEARNERS</h3>
                <p class="coord-card-text">
                  Open Learners to view admission numbers and learning progress. Use the available roster Excel option to view names.
                </p>
              </div>
            </article>
          </div>
        </div>
      </div>
    `;
  }
};
