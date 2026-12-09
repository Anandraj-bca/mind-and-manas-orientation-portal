window.MIND_MANAS_SLIDES[1] = {
  id: 'slide-02',
  number: 2,
  title: 'Every Choice Has a Story',
  durationHint: '2 min',
  notes: 'Ask students to raise their hands and respond to each question. Click any question card to highlight it and switch the mascot pose to match the question.',
  render() {
    const { headerBar } = window.MIND_MANAS_COMPONENTS;
    return `
      <div class="slide" data-slide="2">
        <div class="slide-inner">
          ${headerBar()}
          <div style="margin-bottom: 18px;">
            <h2 class="slide-title">EVERY CHOICE HAS A STORY.</h2>
            <p class="slide-subtitle">Every day, we make choices. What helps us make better decisions?</p>
          </div>

          <div class="two-col-grid">
            <div class="question-stack">
              <button type="button" class="question-card is-selected" data-interactive-card
                data-pose-src="assets/web/scenes/slide02-crossroads.webp"
                data-pose-alt="Mascot standing thoughtfully at a crossroads reflecting on what influences decisions">
                <div class="q-badge q-badge--1">01</div>
                <div class="q-text">What influences the decisions we make?</div>
              </button>
              <button type="button" class="question-card" data-interactive-card
                data-pose-src="assets/web/scenes/slide02-pose2.webp"
                data-pose-alt="Mascot leaning forward and observing different pathways to understand situations">
                <div class="q-badge q-badge--2">02</div>
                <div class="q-text">How do we understand different situations?</div>
              </button>
              <button type="button" class="question-card" data-interactive-card
                data-pose-src="assets/web/scenes/slide02-pose3.webp"
                data-pose-alt="Mascot confidently pointing toward the informed path with a bright idea gesture">
                <div class="q-badge q-badge--3">03</div>
                <div class="q-text">How do we make informed choices?</div>
              </button>
              <div style="padding: 6px 6px 0; font-size: 15px; font-weight: 700; color: var(--mm-teal);">
                Click any question card to explore &amp; switch the mascot&rsquo;s perspective!
              </div>
            </div>

            <div class="scene-frame" style="height: 455px;">
              <img data-pose-target
                src="assets/web/scenes/slide02-crossroads.webp"
                data-default-src="assets/web/scenes/slide02-crossroads.webp"
                data-default-alt="Mind & Manas mascot standing thoughtfully at a crossroads"
                alt="Mind & Manas mascot standing thoughtfully at a crossroads"
                style="transition: opacity 0.22s ease;" />
            </div>
          </div>
        </div>
      </div>
    `;
  }
};
