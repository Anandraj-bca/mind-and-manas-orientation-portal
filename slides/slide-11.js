window.MIND_MANAS_SLIDES[14] = {
  id: 'slide-15-interaction',
  number: 15,
  title: 'What Would You Choose?',
  durationHint: '3 min',
  notes: 'Interactive classroom activity! Read the situation aloud, invite 3-4 students to share which approach they relate to and why. Emphasize there is no single right answer or score — every perspective matters.',
  render() {
    const { headerBar } = window.MIND_MANAS_COMPONENTS;
    return `
      <div class="slide" data-slide="15">
        <div class="slide-inner">
          ${headerBar()}
          <div style="display: flex; align-items: flex-end; justify-content: space-between; margin-bottom: 16px;">
            <div>
              <h2 class="slide-title">WHAT WOULD YOU CHOOSE?</h2>
              <p class="slide-subtitle">Share your thoughts &mdash; there are many ways to handle a situation.</p>
            </div>
            <div class="tagline-badge" style="background: var(--mm-mint); color: var(--mm-deep-green);">Open Discussion</div>
          </div>

          <div class="interaction-grid">
            <div class="scene-frame" style="height: 460px;">
              <img src="assets/web/scenes/slide11-discussion.webp" alt="Mind & Manas mascot thoughtfully considering three choice cards" />
            </div>

            <div>
              <div class="situation-box">
                Your friends are planning an activity. You have a different idea. What would you do?
              </div>

              <div class="choice-cards">
                <button type="button" class="choice-btn" data-interactive-card>
                  <div class="choice-letter">A</div>
                  <div class="choice-label">A. Share your opinion.</div>
                </button>
                <button type="button" class="choice-btn" data-interactive-card>
                  <div class="choice-letter">B</div>
                  <div class="choice-label">B. Listen to their ideas.</div>
                </button>
                <button type="button" class="choice-btn" data-interactive-card>
                  <div class="choice-letter">C</div>
                  <div class="choice-label">C. Discuss together and make a decision.</div>
                </button>
              </div>

              <div style="margin-top: 14px; display: flex; align-items: center; gap: 10px; font-weight: 700; font-size: 16px; color: var(--mm-deep-green);">
                <span style="display: inline-block; width: 10px; height: 10px; border-radius: 50%; background: var(--mm-amber);"></span>
                <span>Ask students to share their thoughts with the class.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }
};
