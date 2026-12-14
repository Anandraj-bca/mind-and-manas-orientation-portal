window.MIND_MANAS_COMPONENTS = {
  mainLogosPill() {
    return `
      <div class="logos-pill" aria-label="Mind & Manas, Narcotics Control Bureau, CBSE, Vimi Magic, and Rathinam Global Deemed University Official Logos">
        <img src="assets/web/logos/logo-mind-manas.webp" alt="Mind & Manas Logo" />
        <span class="logo-sep" aria-hidden="true"></span>
        <img src="assets/web/logos/logo-ncb.webp" alt="Narcotics Control Bureau Logo" />
        <span class="logo-sep" aria-hidden="true"></span>
        <img src="assets/web/logos/logo-cbse.webp" alt="CBSE Logo" />
        <span class="logo-sep" aria-hidden="true"></span>
        <img src="assets/web/logos/logo-vimimagic.webp" alt="Vimi Magic Logo" class="logo-vimimagic" />
        <span class="logo-sep" aria-hidden="true"></span>
        <img src="assets/web/logos/logo-rathinam.webp" alt="Rathinam Global Deemed University NAAC A++ Logo" class="logo-rathinam" />
      </div>
    `;
  },

  headerBar({ stepLabel = '', dark = false } = {}) {
    return `
      <div class="slide-header-bar">
        ${window.MIND_MANAS_COMPONENTS.mainLogosPill()}
        ${stepLabel
          ? `<div class="step-pill">${stepLabel.num ? `<span class="step-num">${stepLabel.num}</span>` : ''}<span>${stepLabel.label}</span></div>`
          : `<div class="initiative-pill" ${dark ? 'style="background: rgba(255,255,255,0.12); color: #F7F8F4; border-color: rgba(184,231,212,0.3);"' : ''}><span class="dot"></span><span>NCB &times; CBSE Initiative</span></div>`}
      </div>
    `;
  },

  phoneMockup({ imgSrc, alt, size = 'lg', overlaysHtml = '' }) {
    return `
      <div class="phone-stage">
        <div class="phone-frame phone-frame--${size}">
          <div class="phone-screen-wrap">
            <img src="${imgSrc}" alt="${alt}" />
          </div>
        </div>
        ${overlaysHtml}
      </div>
    `;
  },

  qrPlaceholder({ compact = false } = {}) {
    const imgSize = compact ? '122px' : '142px';
    return `
      <div class="qr-dual-stack ${compact ? 'qr-dual-stack--compact' : ''}" aria-label="Official Google Play Store and Linktree QR Codes">
        <div class="qr-card">
          <img src="assets/web/qr/qr-playstore.webp" alt="Scan to Download Mind & Manas on Google Play Store" style="width: ${imgSize}; height: ${imgSize};" />
          <div class="qr-card-label">Play Store App QR</div>
        </div>
        <div class="qr-card">
          <img src="assets/web/qr/qr-linktree.webp" alt="Scan Linktree QR for All Mind & Manas Resources" style="width: ${imgSize}; height: ${imgSize};" />
          <div class="qr-card-label">All Resources (Linktree)</div>
        </div>
      </div>
    `;
  }
};

window.MIND_MANAS_SLIDES = window.MIND_MANAS_SLIDES || [];
