window.MIND_MANAS_SLIDES[8] = {
  id: 'slide-09',
  number: 8,
  title: 'Step 4 – Enter Your Admission Number',
  durationHint: '1.5 min',
  notes: 'Tell students to keep their school admission number ready. Click steps 1–4 to highlight each action on screen.',
  render() {
    const { headerBar, phoneMockup } = window.MIND_MANAS_COMPONENTS;
    return `
      <div class="slide" data-slide="8">
        <div class="slide-inner">
          ${headerBar({ stepLabel: { num: '4', label: '5-Step Student Onboarding' } })}
          <div style="margin-bottom: 14px;">
            <h2 class="slide-title">STEP 4 &ndash; ENTER YOUR ADMISSION NUMBER.</h2>
            <p class="slide-subtitle">Verify your student entry and unlock your chapters.</p>
          </div>

          <div class="walkthrough-grid">
            <div class="phone-showcase-panel">
              ${phoneMockup({
                imgSrc: 'assets/web/screens/app-admission-no-hd.webp',
                alt: 'Actual Mind & Manas admission number screen',
                size: 'lg',
                overlaysHtml: `
                  <div class="ext-callout" data-pointer-sync="1" style="top: 40%; left: -156px;">
                    <span class="num-badge">1</span>
                    <span>Admission No.</span>
                  </div>
                  <div class="ext-callout ext-callout--amber" data-pointer-sync="2" style="top: 50%; right: -152px;">
                    <span class="num-badge" style="background: #064E3B; color: #FFFFFF;">2</span>
                    <span>Tap Continue</span>
                  </div>
                `
              })}
            </div>

            <ol class="instruction-list">
              <li class="instruction-item is-highlighted" data-interactive-card data-step-sync="1">
                <div class="instruction-num">1</div>
                <div class="instruction-text">Enter your school admission number.</div>
              </li>
              <li class="instruction-item is-highlighted" data-interactive-card data-step-sync="2">
                <div class="instruction-num">2</div>
                <div class="instruction-text">Tap <strong>Continue</strong>.</div>
              </li>
              <li class="instruction-item" data-interactive-card data-step-sync="3">
                <div class="instruction-num">3</div>
                <div class="instruction-text">Check your displayed details.</div>
              </li>
              <li class="instruction-item" data-interactive-card data-step-sync="4">
                <div class="instruction-num">4</div>
                <div class="instruction-text">Tap <strong>Start learning</strong>.</div>
              </li>
            </ol>
          </div>
        </div>
      </div>
    `;
  }
};
