window.MIND_MANAS_SLIDES[13] = {
  id: 'slide-14-coordinator-manage',
  number: 14,
  title: 'Manage and Support Your School',
  durationHint: '2 min',
  notes: 'Walk coordinators through Steps 4–6: adding teachers by email (6-digit code valid for 10 days), messaging the Mind & Manas team, and adding up to five school coordinators.',
  render() {
    const { headerBar } = window.MIND_MANAS_COMPONENTS;
    return `
      <div class="slide" data-slide="14">
        <div class="slide-inner">
          ${headerBar({ stepLabel: { num: '4–6', label: 'Coordinator School Management' } })}
          <div style="margin-bottom: 16px;">
            <h2 class="slide-title">MANAGE AND SUPPORT YOUR SCHOOL</h2>
            <p class="slide-subtitle">Onboard teachers, contact support, and collaborate with fellow coordinators.</p>
          </div>

          <div class="coord-grid">
            <article class="coord-card">
              <div class="coord-card-shot">
                <img src="assets/web/screens/coord-step-4.webp" alt="Step 4 Add your teachers screen" />
              </div>
              <div class="coord-card-body">
                <span class="coord-step-tag">Step 4</span>
                <h3 class="coord-card-title">ADD YOUR TEACHERS</h3>
                <p class="coord-card-text">
                  Open Learners, choose Teachers, enter a teacher&rsquo;s email and add the teacher. A six-digit code is emailed. A code works for 10 days.
                </p>
              </div>
            </article>

            <article class="coord-card">
              <div class="coord-card-shot">
                <img src="assets/web/screens/coord-step-5.webp" alt="Step 5 Ask for help Messages screen" />
              </div>
              <div class="coord-card-body">
                <span class="coord-step-tag">Step 5</span>
                <h3 class="coord-card-title">ASK FOR HELP</h3>
                <p class="coord-card-text">
                  Open Messages and tap + New message to write to the Mind &amp; Manas team.
                </p>
              </div>
            </article>

            <article class="coord-card">
              <div class="coord-card-shot">
                <img src="assets/web/screens/coord-step-6.webp" alt="Step 6 Share the work Coordinators screen" />
              </div>
              <div class="coord-card-body">
                <span class="coord-step-tag">Step 6</span>
                <h3 class="coord-card-title">SHARE THE WORK</h3>
                <p class="coord-card-text">
                  Open Coordinators and tap Add coordinator. A school can have up to five coordinators.
                </p>
              </div>
            </article>
          </div>
        </div>
      </div>
    `;
  }
};
