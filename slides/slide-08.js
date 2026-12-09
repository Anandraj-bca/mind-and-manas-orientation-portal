window.MIND_MANAS_SLIDES[7] = {
  id: 'slide-08',
  number: 7,
  title: 'Step 3 – Find Your School',
  durationHint: '1.5 min',
  notes: 'Walk students slowly through the 4 numbered actions (click any step to highlight its pointer on the phone): 1) State, 2) District, 3) Search school name, 4) Tap their school from the list.',
  render() {
    const { headerBar, phoneMockup } = window.MIND_MANAS_COMPONENTS;
    return `
      <div class="slide" data-slide="7">
        <div class="slide-inner">
          ${headerBar({ stepLabel: { num: '3', label: '5-Step Student Onboarding' } })}
          <div style="margin-bottom: 14px;">
            <h2 class="slide-title">STEP 3 &ndash; FIND YOUR SCHOOL.</h2>
            <p class="slide-subtitle">Click any step below to highlight where to tap on the screen.</p>
          </div>

          <div class="walkthrough-grid">
            <div class="phone-showcase-panel">
              ${phoneMockup({
                imgSrc: 'assets/web/screens/app-school-search-hd.webp',
                alt: 'Actual Mind & Manas school search and selection screen',
                size: 'lg',
                overlaysHtml: `
                  <div class="ext-callout" data-pointer-sync="1" style="top: 40%; left: -128px;">
                    <span class="num-badge">1</span>
                    <span>State</span>
                  </div>
                  <div class="ext-callout" data-pointer-sync="2" style="top: 40%; right: -138px;">
                    <span class="num-badge">2</span>
                    <span>District</span>
                  </div>
                  <div class="ext-callout" data-pointer-sync="3" style="top: 49%; left: -140px;">
                    <span class="num-badge">3</span>
                    <span>Search</span>
                  </div>
                  <div class="ext-callout ext-callout--amber" data-pointer-sync="4" style="top: 59%; right: -152px;">
                    <span class="num-badge" style="background: #064E3B; color: #FFFFFF;">4</span>
                    <span>Select School</span>
                  </div>
                `
              })}
            </div>

            <ol class="instruction-list">
              <li class="instruction-item" data-interactive-card data-step-sync="1">
                <div class="instruction-num">1</div>
                <div class="instruction-text">Choose your state.</div>
              </li>
              <li class="instruction-item" data-interactive-card data-step-sync="2">
                <div class="instruction-num">2</div>
                <div class="instruction-text">Choose your district.</div>
              </li>
              <li class="instruction-item" data-interactive-card data-step-sync="3">
                <div class="instruction-num">3</div>
                <div class="instruction-text">Search for your school.</div>
              </li>
              <li class="instruction-item is-highlighted" data-interactive-card data-step-sync="4">
                <div class="instruction-num">4</div>
                <div class="instruction-text">Select your school.</div>
              </li>
            </ol>
          </div>
        </div>
      </div>
    `;
  }
};
