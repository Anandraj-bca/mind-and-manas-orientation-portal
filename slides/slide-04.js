window.MIND_MANAS_SLIDES[3] = {
  id: 'slide-04',
  number: 4,
  title: 'Learning Beyond the Classroom',
  durationHint: '1.5 min',
  notes: 'Explain how Mind & Manas blends everyday stories, perspectives, and chapter progression — without giving away specific chapter spoilers.',
  render() {
    const { headerBar } = window.MIND_MANAS_COMPONENTS;
    return `
      <div class="slide" data-slide="4">
        <div class="slide-inner">
          ${headerBar()}
          <div style="display: flex; align-items: flex-end; justify-content: space-between; margin-bottom: 22px;">
            <div>
              <h2 class="slide-title">LEARNING BEYOND THE CLASSROOM.</h2>
              <p class="slide-subtitle" style="margin-top: 6px;">Interactive chapters designed around real-life situations.</p>
            </div>
            <div class="tagline-badge">DISCOVER. EXPLORE. LEARN.</div>
          </div>

          <div class="beyond-grid">
            <div class="concept-grid">
              <div class="concept-card concept-card--accent" data-interactive-card>
                <div class="concept-num">01</div>
                <div class="concept-title">Explore learning chapters.</div>
              </div>
              <div class="concept-card" data-interactive-card>
                <div class="concept-num">02</div>
                <div class="concept-title">Follow stories and situations.</div>
              </div>
              <div class="concept-card" data-interactive-card>
                <div class="concept-num">03</div>
                <div class="concept-title">Discover different perspectives.</div>
              </div>
              <div class="concept-card concept-card--accent" data-interactive-card>
                <div class="concept-num">04</div>
                <div class="concept-title">Progress through the learning journey.</div>
              </div>
            </div>

            <div class="scene-frame" style="height: 445px;">
              <img src="assets/web/scenes/slide04-digital.webp" alt="Mascot exploring floating story cards and smartphone learning environment" />
            </div>
          </div>
        </div>
      </div>
    `;
  }
};
