const fs = require('fs');
const path = require('path');
const PptxGenJS = require('pptxgenjs');

const ROOT = path.resolve(__dirname, '..');
const EXPORTS_DIR = path.join(ROOT, 'exports');
fs.mkdirSync(EXPORTS_DIR, { recursive: true });

const asset = (...parts) => path.join(ROOT, 'assets', ...parts);

const COLORS = {
  deepGreen: '064E3B',
  deepGreenDark: '04382A',
  teal: '087F69',
  mint: 'B8E7D4',
  mintSoft: 'E8F8F1',
  amber: 'F5B544',
  amberSoft: 'FEF3D9',
  warmWhite: 'F7F8F4',
  white: 'FFFFFF',
  ink: '0F241D',
  muted: '466057',
  plum: '8D2343',
};

const FONT_HEAD = 'Poppins';
const FONT_BODY = 'Nunito Sans';

function createDeck(title) {
  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_WIDE'; // 13.333 x 7.5 in
  pptx.author = 'Rathinam Group of Institutions, Coimbatore';
  pptx.company = 'Mind & Manas (NCB × CBSE × Vimi Magic)';
  pptx.title = title;
  return pptx;
}

function addHeaderBar(slide, pptx, { stepNum = '', stepLabel = '', dark = false, hideRightPill = false } = {}) {
  // 5-logo pill (Mind & Manas, NCB, CBSE, Vimi Magic, Rathinam RGU NAAC A++) using contain sizing so zero distortion
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.52,
    y: 0.25,
    w: 6.45,
    h: 0.56,
    fill: { color: COLORS.white },
    line: { color: 'D2E2DA', width: 1 },
    rectRadius: 0.28,
  });
  slide.addImage({ path: asset('logos', 'logo-mind-manas.png'), x: 0.66, y: 0.31, w: 0.34, h: 0.44, sizing: { type: 'contain', w: 0.34, h: 0.44 } });
  slide.addImage({ path: asset('logos', 'logo-ncb.png'), x: 1.14, y: 0.31, w: 0.44, h: 0.44, sizing: { type: 'contain', w: 0.44, h: 0.44 } });
  slide.addImage({ path: asset('logos', 'logo-cbse.png'), x: 1.72, y: 0.31, w: 0.42, h: 0.44, sizing: { type: 'contain', w: 0.42, h: 0.44 } });
  slide.addImage({ path: asset('logos', 'logo-vimimagic.png'), x: 2.28, y: 0.36, w: 1.72, h: 0.32, sizing: { type: 'contain', w: 1.72, h: 0.32 } });
  slide.addImage({ path: asset('logos', 'logo-rathinam.png'), x: 4.16, y: 0.33, w: 2.62, h: 0.388, sizing: { type: 'contain', w: 2.62, h: 0.388 } });

  if (!hideRightPill) {
    const hasCustomPill = Boolean(stepNum || stepLabel);
    const pillText = stepNum
      ? `STEP ${stepNum} • ${stepLabel.toUpperCase()}`
      : stepLabel
        ? stepLabel.toUpperCase()
        : 'NCB × CBSE INITIATIVE';
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 9.25,
      y: 0.33,
      w: 3.55,
      h: 0.4,
      fill: { color: hasCustomPill ? COLORS.deepGreen : dark ? '115E49' : COLORS.white },
      line: { color: hasCustomPill ? COLORS.deepGreen : COLORS.mint, width: 1 },
      rectRadius: 0.2,
    });
    slide.addText(pillText, {
      x: 9.25,
      y: 0.33,
      w: 3.55,
      h: 0.4,
      align: 'center',
      valign: 'middle',
      fontFace: FONT_HEAD,
      fontSize: 10,
      bold: true,
      color: hasCustomPill ? COLORS.amber : dark ? COLORS.mint : COLORS.deepGreen,
    });
  }
}

function addPhoneScreen(slide, pptx, imgPath, x, y, w = 2.02, h = 4.5) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x: x - 0.09,
    y: y - 0.09,
    w: w + 0.18,
    h: h + 0.18,
    fill: { color: '111C18' },
    line: { color: '2F453D', width: 1.5 },
    rectRadius: 0.24,
  });
  slide.addImage({ path: imgPath, x, y, w, h, sizing: { type: 'contain', w, h } });
}

function addDualQrCards(slide, pptx, x, y, cardW = 1.95, qrSize = 1.48) {
  const items = [
    { file: 'qr-playstore.png', label: 'Play Store App QR' },
    { file: 'qr-linktree.png', label: 'All Resources (Linktree)' },
  ];
  items.forEach((item, i) => {
    const cy = y + i * (qrSize + 0.62);
    const ch = qrSize + 0.48;
    slide.addShape(pptx.ShapeType.roundRect, {
      x,
      y: cy,
      w: cardW,
      h: ch,
      fill: { color: COLORS.white },
      line: { color: COLORS.teal, width: 1.2 },
      rectRadius: 0.14,
    });
    slide.addImage({
      path: asset('qr', item.file),
      x: x + (cardW - qrSize) / 2,
      y: cy + 0.1,
      w: qrSize,
      h: qrSize,
      sizing: { type: 'contain', w: qrSize, h: qrSize },
    });
    slide.addText(item.label, {
      x: x + 0.08,
      y: cy + qrSize + 0.12,
      w: cardW - 0.16,
      h: 0.3,
      align: 'center',
      valign: 'middle',
      fontFace: FONT_HEAD,
      fontSize: 9.5,
      bold: true,
      color: COLORS.deepGreen,
    });
  });
}

function addInstructionCards(slide, pptx, items, x, y, w, highlightIndices = [], stepSpacing = 1.04) {
  items.forEach((text, i) => {
    const cy = y + i * stepSpacing;
    const isHl = highlightIndices.includes(i);
    slide.addShape(pptx.ShapeType.roundRect, {
      x,
      y: cy,
      w,
      h: 0.86,
      fill: { color: isHl ? COLORS.mintSoft : COLORS.white },
      line: { color: isHl ? COLORS.teal : 'D8E4DE', width: isHl ? 1.5 : 1 },
      rectRadius: 0.14,
    });
    slide.addShape(pptx.ShapeType.roundRect, {
      x: x + 0.18,
      y: cy + 0.19,
      w: 0.48,
      h: 0.48,
      fill: { color: isHl ? COLORS.amber : COLORS.deepGreen },
      rectRadius: 0.1,
    });
    slide.addText(String(i + 1), {
      x: x + 0.18,
      y: cy + 0.19,
      w: 0.48,
      h: 0.48,
      align: 'center',
      valign: 'middle',
      fontFace: FONT_HEAD,
      fontSize: 14,
      bold: true,
      color: isHl ? COLORS.deepGreenDark : COLORS.white,
    });
    slide.addText(text, {
      x: x + 0.8,
      y: cy + 0.06,
      w: w - 0.96,
      h: 0.74,
      valign: 'middle',
      fontFace: FONT_BODY,
      fontSize: 15,
      bold: true,
      color: COLORS.ink,
    });
  });
}

function addPresenterBox(slide, pptx, x, y, w = 5.5) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x,
    y,
    w,
    h: 0.82,
    fill: { color: COLORS.deepGreen, transparency: 12 },
    line: { color: COLORS.mint, width: 1.2 },
    rectRadius: 0.14,
  });
  slide.addText(
    [
      { text: 'PRESENTED BY\n', options: { fontSize: 9.5, bold: true, color: COLORS.amber } },
      { text: 'Rathinam Group of Institutions, Coimbatore', options: { fontSize: 14.5, bold: true, color: COLORS.white } },
    ],
    { x: x + 0.2, y: y + 0.06, w: w - 0.4, h: 0.7, fontFace: FONT_HEAD, valign: 'middle' }
  );
}

function addDownloadSlide(pptx, stepLabel, subtitle, mascotNote) {
  const s = pptx.addSlide();
  s.background = { color: COLORS.warmWhite };
  addHeaderBar(s, pptx, { stepNum: '1', stepLabel });
  s.addText('STEP 1 – DOWNLOAD MIND & MANAS.', { x: 0.55, y: 0.98, w: 12.1, h: 0.58, fontFace: FONT_HEAD, fontSize: 30, bold: true, color: COLORS.deepGreen });
  s.addText(subtitle, { x: 0.55, y: 1.54, w: 12.1, h: 0.38, fontFace: FONT_BODY, fontSize: 16, bold: true, color: COLORS.muted });
  addInstructionCards(s, pptx, ['Open Google Play Store or Apple App Store.', 'Search for Mind & Manas.', 'Select the app by Vimi Magic.', 'Install and open the application.'], 0.55, 2.15, 6.05, [2]);

  s.addShape(pptx.ShapeType.roundRect, { x: 6.9, y: 1.98, w: 5.9, h: 5.05, fill: { color: COLORS.mintSoft }, line: { color: COLORS.mint, width: 1.5 }, rectRadius: 0.22 });
  s.addShape(pptx.ShapeType.roundRect, { x: 7.22, y: 2.25, w: 2.6, h: 4.5, fill: { color: COLORS.white }, line: { color: '111C18', width: 5 }, rectRadius: 0.26 });
  s.addImage({ path: asset('logos', 'logo-mind-manas.png'), x: 7.98, y: 2.48, w: 1.08, h: 1.48, sizing: { type: 'contain', w: 1.08, h: 1.48 } });
  s.addText('Mind & Manas\nby Vimi Magic', { x: 7.36, y: 4.0, w: 2.32, h: 0.68, align: 'center', fontFace: FONT_HEAD, fontSize: 12.5, bold: true, color: COLORS.ink });
  s.addImage({ path: asset('screens', 'badge-appstore.png'), x: 7.66, y: 4.82, w: 1.72, h: 0.56, sizing: { type: 'contain', w: 1.72, h: 0.56 } });
  s.addImage({ path: asset('screens', 'badge-googleplay.png'), x: 7.66, y: 5.48, w: 1.72, h: 0.52, sizing: { type: 'contain', w: 1.72, h: 0.52 } });

  addDualQrCards(s, pptx, 10.35, 2.38, 2.08, 1.52);
  s.addNotes(mascotNote);
}

function addClosingSlide(pptx, { title, body, actions, mascotImg, isWideMascot = false, note }) {
  const s = pptx.addSlide();
  s.background = { color: COLORS.deepGreen };
  addHeaderBar(s, pptx, { dark: true });
  s.addShape(pptx.ShapeType.roundRect, { x: 0.55, y: 1.08, w: 3.4, h: 0.44, fill: { color: COLORS.amber }, rectRadius: 0.22 });
  s.addText('THINK BETTER. LIVE BETTER.', { x: 0.55, y: 1.08, w: 3.4, h: 0.44, align: 'center', valign: 'middle', fontFace: FONT_HEAD, fontSize: 12, bold: true, color: COLORS.deepGreenDark });
  s.addText(title, { x: 0.55, y: 1.66, w: 7.1, h: 0.9, fontFace: FONT_HEAD, fontSize: 34, bold: true, color: COLORS.white });
  s.addText(body, { x: 0.55, y: 2.6, w: 7.0, h: 0.65, fontFace: FONT_BODY, fontSize: 17, bold: true, color: COLORS.mint });

  actions.forEach((a, i) => {
    const ax = 0.55 + i * 2.36;
    s.addShape(pptx.ShapeType.roundRect, { x: ax, y: 3.55, w: 2.22, h: 1.5, fill: { color: '0D654E' }, line: { color: COLORS.mint, width: 1 }, rectRadius: 0.16 });
    s.addText(`STEP 0${i + 1}\n\n${a}`, { x: ax + 0.14, y: 3.68, w: 1.94, h: 1.24, fontFace: FONT_HEAD, fontSize: 13, bold: true, color: COLORS.white });
  });

  s.addShape(pptx.ShapeType.roundRect, { x: 0.55, y: 5.4, w: 2.75, h: 0.48, fill: { color: COLORS.white }, rectRadius: 0.24 });
  s.addText('www.mindandmanas.in', { x: 0.55, y: 5.4, w: 2.75, h: 0.48, align: 'center', valign: 'middle', fontFace: FONT_HEAD, fontSize: 13, bold: true, color: COLORS.deepGreen });
  addPresenterBox(s, pptx, 0.55, 6.02, 5.4);

  if (isWideMascot) {
    s.addImage({ path: mascotImg, x: 7.72, y: 2.15, w: 2.75, h: 2.8, sizing: { type: 'contain', w: 2.75, h: 2.8 } });
  } else {
    s.addImage({ path: mascotImg, x: 7.82, y: 1.65, w: 2.6, h: 3.7, sizing: { type: 'contain', w: 2.6, h: 3.7 } });
  }
  addDualQrCards(s, pptx, 10.65, 1.55, 2.08, 1.48);
  s.addNotes(note);
}

async function exportStudents() {
  const pptx = createDeck('Mind & Manas – Student Awareness & App Orientation');

  // 1. Cover
  {
    const s = pptx.addSlide();
    s.background = { color: COLORS.deepGreenDark };
    s.addImage({ path: asset('scenes', 'slide01-cover-app.jpg'), x: 0, y: 0, w: 13.333, h: 7.5, sizing: { type: 'cover', w: 13.333, h: 7.5 } });
    s.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 6.3, h: 7.5, fill: { color: COLORS.deepGreenDark, transparency: 14 } });
    addHeaderBar(s, pptx, { dark: true, hideRightPill: true });
    s.addShape(pptx.ShapeType.roundRect, { x: 0.55, y: 1.65, w: 3.3, h: 0.42, fill: { color: COLORS.amber }, rectRadius: 0.21 });
    s.addText('THINK BETTER. LIVE BETTER.', { x: 0.55, y: 1.65, w: 3.3, h: 0.42, align: 'center', valign: 'middle', fontFace: FONT_HEAD, fontSize: 11.5, bold: true, color: COLORS.deepGreenDark });
    s.addText('MIND & MANAS', { x: 0.55, y: 2.22, w: 5.8, h: 1.35, fontFace: FONT_HEAD, fontSize: 50, bold: true, color: COLORS.white });
    s.addText('A Student Awareness & App Orientation', { x: 0.55, y: 3.65, w: 5.6, h: 0.5, fontFace: FONT_BODY, fontSize: 20, bold: true, color: COLORS.mint });
    s.addText('An initiative of Narcotics Control Bureau (NCB) × CBSE.', { x: 0.55, y: 4.18, w: 5.6, h: 0.45, fontFace: FONT_BODY, fontSize: 15, color: COLORS.warmWhite });
    addPresenterBox(s, pptx, 0.55, 5.9, 5.3);
  }

  // 2. Crossroads
  {
    const s = pptx.addSlide();
    s.background = { color: COLORS.warmWhite };
    addHeaderBar(s, pptx);
    s.addText('EVERY CHOICE HAS A STORY.', { x: 0.55, y: 0.98, w: 11.8, h: 0.6, fontFace: FONT_HEAD, fontSize: 31, bold: true, color: COLORS.deepGreen });
    s.addText('Every day, we make choices. What helps us make better decisions?', { x: 0.55, y: 1.56, w: 11.8, h: 0.4, fontFace: FONT_BODY, fontSize: 16.5, bold: true, color: COLORS.muted });
    ['What influences the decisions we make?', 'How do we understand different situations?', 'How do we make informed choices?'].forEach((q, idx) => {
      const y = 2.28 + idx * 1.38;
      s.addShape(pptx.ShapeType.roundRect, { x: 0.55, y, w: 6.2, h: 1.12, fill: { color: COLORS.white }, line: { color: 'D2E2DA', width: 1.2 }, rectRadius: 0.16 });
      s.addShape(pptx.ShapeType.roundRect, { x: 0.78, y: y + 0.24, w: 0.64, h: 0.64, fill: { color: idx === 0 ? COLORS.mint : idx === 1 ? COLORS.teal : COLORS.amber }, rectRadius: 0.12 });
      s.addText(`0${idx + 1}`, { x: 0.78, y: y + 0.24, w: 0.64, h: 0.64, align: 'center', valign: 'middle', fontFace: FONT_HEAD, fontSize: 15, bold: true, color: idx === 1 ? COLORS.white : COLORS.deepGreenDark });
      s.addText(q, { x: 1.6, y: y + 0.12, w: 4.95, h: 0.88, valign: 'middle', fontFace: FONT_HEAD, fontSize: 16.5, bold: true, color: COLORS.ink });
    });
    s.addImage({ path: asset('scenes', 'slide02-crossroads.jpg'), x: 7.1, y: 2.2, w: 5.65, h: 4.5, sizing: { type: 'contain', w: 5.65, h: 4.5 } });
  }

  // 3. Meet Mind & Manas
  {
    const s = pptx.addSlide();
    s.background = { color: COLORS.warmWhite };
    addHeaderBar(s, pptx);
    s.addShape(pptx.ShapeType.roundRect, { x: 0.55, y: 1.12, w: 4.5, h: 5.75, fill: { color: COLORS.deepGreen }, rectRadius: 0.22 });
    s.addImage({ path: asset('mascot-original.png'), x: 1.05, y: 1.4, w: 3.5, h: 5.2, sizing: { type: 'contain', w: 3.5, h: 5.2 } });
    s.addShape(pptx.ShapeType.roundRect, { x: 5.5, y: 1.14, w: 2.55, h: 0.38, fill: { color: COLORS.amber }, rectRadius: 0.19 });
    s.addText('NCB × CBSE INITIATIVE', { x: 5.5, y: 1.14, w: 2.55, h: 0.38, align: 'center', valign: 'middle', fontFace: FONT_HEAD, fontSize: 10.5, bold: true, color: COLORS.deepGreenDark });
    s.addText('MEET MIND & MANAS.', { x: 5.5, y: 1.68, w: 7.2, h: 0.62, fontFace: FONT_HEAD, fontSize: 32, bold: true, color: COLORS.deepGreen });
    s.addText('A learning journey that starts with you.', { x: 5.5, y: 2.32, w: 7.2, h: 0.38, fontFace: FONT_BODY, fontSize: 17, bold: true, color: COLORS.teal });
    s.addText('Mind & Manas is a digital learning initiative designed to introduce students to meaningful learning experiences through stories and interactive chapters.', { x: 5.5, y: 2.84, w: 7.1, h: 0.95, fontFace: FONT_BODY, fontSize: 15.5, bold: true, color: COLORS.ink });
    ['Student-focused learning.', 'Stories and meaningful choices.', 'An engaging digital experience.'].forEach((p, i) => {
      const py = 4.1 + i * 0.92;
      s.addShape(pptx.ShapeType.roundRect, { x: 5.5, y: py, w: 7.1, h: 0.74, fill: { color: COLORS.white }, line: { color: 'D2E2DA', width: 1 }, rectRadius: 0.14 });
      s.addText(p, { x: 5.8, y: py, w: 6.5, h: 0.74, valign: 'middle', fontFace: FONT_HEAD, fontSize: 16, bold: true, color: COLORS.deepGreen });
    });
  }

  // 4. Learning Beyond the Classroom
  {
    const s = pptx.addSlide();
    s.background = { color: COLORS.warmWhite };
    addHeaderBar(s, pptx);
    s.addText('LEARNING BEYOND THE CLASSROOM.', { x: 0.55, y: 0.98, w: 8.8, h: 0.6, fontFace: FONT_HEAD, fontSize: 29, bold: true, color: COLORS.deepGreen });
    s.addShape(pptx.ShapeType.roundRect, { x: 9.45, y: 1.08, w: 3.35, h: 0.42, fill: { color: COLORS.amber }, rectRadius: 0.21 });
    s.addText('DISCOVER. EXPLORE. LEARN.', { x: 9.45, y: 1.08, w: 3.35, h: 0.42, align: 'center', valign: 'middle', fontFace: FONT_HEAD, fontSize: 11, bold: true, color: COLORS.deepGreenDark });
    ['Explore learning chapters.', 'Follow stories and situations.', 'Discover different perspectives.', 'Progress through the learning journey.'].forEach((c, idx) => {
      const cx = 0.55 + (idx % 2) * 3.18;
      const cy = 2.02 + Math.floor(idx / 2) * 2.25;
      const accent = idx === 0 || idx === 3;
      s.addShape(pptx.ShapeType.roundRect, { x: cx, y: cy, w: 2.98, h: 2.02, fill: { color: accent ? COLORS.mintSoft : COLORS.white }, line: { color: accent ? COLORS.teal : 'D2E2DA', width: 1.2 }, rectRadius: 0.18 });
      s.addText(`0${idx + 1}`, { x: cx + 0.22, y: cy + 0.22, w: 0.55, h: 0.4, fontFace: FONT_HEAD, fontSize: 14, bold: true, color: COLORS.teal });
      s.addText(c, { x: cx + 0.22, y: cy + 0.72, w: 2.54, h: 1.1, fontFace: FONT_HEAD, fontSize: 16, bold: true, color: COLORS.deepGreen });
    });
    s.addImage({ path: asset('scenes', 'slide04-digital.jpg'), x: 7.1, y: 1.98, w: 5.65, h: 4.65, sizing: { type: 'contain', w: 5.65, h: 4.65 } });
  }

  // 5. Step 1 Download
  addDownloadSlide(pptx, '5-Step Student Onboarding', 'Get the official app on Android or iOS.', 'Step 1: Download Mind & Manas by Vimi Magic.');

  // 6. Step 2 Meet the App & Choose Role
  {
    const s = pptx.addSlide();
    s.background = { color: COLORS.warmWhite };
    addHeaderBar(s, pptx, { stepNum: '2', stepLabel: '5-Step Student Onboarding' });
    s.addText('STEP 2 – MEET THE APP & CHOOSE YOUR ROLE.', { x: 0.55, y: 0.98, w: 12.1, h: 0.58, fontFace: FONT_HEAD, fontSize: 29, bold: true, color: COLORS.deepGreen });
    s.addShape(pptx.ShapeType.roundRect, { x: 0.55, y: 1.75, w: 5.8, h: 5.2, fill: { color: COLORS.mintSoft }, line: { color: COLORS.mint, width: 1.5 }, rectRadius: 0.22 });
    addPhoneScreen(s, pptx, asset('screens', 'app-role-select-hd.png'), 0.9, 2.02, 2.02, 4.5);
    s.addImage({ path: asset('scenes', 'mascot-point-left.jpg'), x: 3.18, y: 2.55, w: 2.95, h: 3.95, sizing: { type: 'contain', w: 2.95, h: 3.95 } });
    s.addShape(pptx.ShapeType.roundRect, { x: 3.08, y: 4.18, w: 2.1, h: 0.4, fill: { color: COLORS.amber }, rectRadius: 0.2 });
    s.addText('← Tap "I\'m a Student"', { x: 3.08, y: 4.18, w: 2.1, h: 0.4, align: 'center', valign: 'middle', fontFace: FONT_HEAD, fontSize: 10.5, bold: true, color: COLORS.deepGreenDark });
    addInstructionCards(s, pptx, ['Open Mind & Manas.', "Tap I'm a Student.", 'Follow the welcome screens.', 'Tap Get started.'], 6.68, 2.1, 6.1, [1]);
  }

  // 7–8. Steps 3 & 4
  [
    {
      num: '3',
      title: 'STEP 3 – FIND YOUR SCHOOL.',
      screen: 'app-school-search-hd.png',
      items: ['Choose your state.', 'Choose your district.', 'Search for your school.', 'Select your school.'],
      hl: [3],
      callouts: [
        { text: '1  State', x: 0.72, y: 3.74, amber: false },
        { text: '2  District', x: 4.18, y: 3.74, amber: false },
        { text: '3  Search', x: 0.72, y: 4.32, amber: false },
        { text: '4  Select School', x: 4.18, y: 4.9, amber: true },
      ],
    },
    {
      num: '4',
      title: 'STEP 4 – ENTER YOUR ADMISSION NUMBER.',
      screen: 'app-admission-no-hd.png',
      items: ['Enter your school admission number.', 'Tap Continue.', 'Check your displayed details.', 'Tap Start learning.'],
      hl: [0, 1],
      callouts: [
        { text: '1  Admission No.', x: 0.7, y: 3.78, amber: false },
        { text: '2  Tap Continue', x: 4.18, y: 4.28, amber: true },
      ],
    },
  ].forEach((wt) => {
    const s = pptx.addSlide();
    s.background = { color: COLORS.warmWhite };
    addHeaderBar(s, pptx, { stepNum: wt.num, stepLabel: '5-Step Student Onboarding' });
    s.addText(wt.title, { x: 0.55, y: 0.98, w: 12.1, h: 0.58, fontFace: FONT_HEAD, fontSize: 30, bold: true, color: COLORS.deepGreen });
    s.addShape(pptx.ShapeType.roundRect, { x: 0.55, y: 1.75, w: 5.8, h: 5.2, fill: { color: COLORS.mintSoft }, line: { color: COLORS.mint, width: 1.5 }, rectRadius: 0.22 });
    addPhoneScreen(s, pptx, asset('screens', wt.screen), 2.42, 2.02, 2.02, 4.5);
    wt.callouts.forEach((c) => {
      s.addShape(pptx.ShapeType.roundRect, { x: c.x, y: c.y, w: 1.95, h: 0.4, fill: { color: c.amber ? COLORS.amber : COLORS.deepGreen }, rectRadius: 0.2 });
      s.addText(c.text, { x: c.x, y: c.y, w: 1.95, h: 0.4, align: 'center', valign: 'middle', fontFace: FONT_HEAD, fontSize: 10.5, bold: true, color: c.amber ? COLORS.deepGreenDark : COLORS.white });
    });
    addInstructionCards(s, pptx, wt.items, 6.68, 2.1, 6.1, wt.hl);
  });

  // 9. Step 5 Chapters
  {
    const s = pptx.addSlide();
    s.background = { color: COLORS.warmWhite };
    addHeaderBar(s, pptx, { stepNum: '5', stepLabel: '5-Step Student Onboarding' });
    s.addText('STEP 5 – YOUR FIRST CHAPTER AWAITS.', { x: 0.55, y: 0.98, w: 12.1, h: 0.58, fontFace: FONT_HEAD, fontSize: 30, bold: true, color: COLORS.deepGreen });
    s.addShape(pptx.ShapeType.roundRect, { x: 0.55, y: 1.75, w: 5.8, h: 5.2, fill: { color: COLORS.deepGreen }, line: { color: COLORS.teal, width: 1.5 }, rectRadius: 0.22 });
    addPhoneScreen(s, pptx, asset('screens', 'app-chapters-hd.png'), 0.9, 2.02, 2.02, 4.5);
    s.addImage({ path: asset('scenes', 'mascot-celebrate.jpg'), x: 3.18, y: 2.5, w: 2.95, h: 4.0, sizing: { type: 'contain', w: 2.95, h: 4.0 } });
    s.addShape(pptx.ShapeType.roundRect, { x: 3.08, y: 4.52, w: 1.9, h: 0.4, fill: { color: COLORS.amber }, rectRadius: 0.2 });
    s.addText('← Tap Start Here', { x: 3.08, y: 4.52, w: 1.9, h: 0.4, align: 'center', valign: 'middle', fontFace: FONT_HEAD, fontSize: 10.5, bold: true, color: COLORS.deepGreenDark });

    [
      { title: 'CHAPTER 1 – THE BIG CHOICE', focus: true },
      { title: 'CHAPTER 2 – THE REAL STORY', focus: false },
      { title: 'CHAPTER 3 – STRONG CHOICES, SAFE LIFE', focus: false },
    ].forEach((ch, idx) => {
      const cy = 2.0 + idx * 1.25;
      s.addShape(pptx.ShapeType.roundRect, { x: 6.68, y: cy, w: 6.1, h: 1.0, fill: { color: ch.focus ? COLORS.deepGreen : COLORS.white }, line: { color: ch.focus ? COLORS.amber : 'D2E2DA', width: ch.focus ? 2 : 1 }, rectRadius: 0.16 });
      s.addText(ch.title, { x: 6.92, y: cy + 0.1, w: 5.6, h: 0.8, valign: 'middle', fontFace: FONT_HEAD, fontSize: 15.5, bold: true, color: ch.focus ? COLORS.white : COLORS.deepGreen });
    });
    s.addShape(pptx.ShapeType.roundRect, { x: 6.68, y: 5.8, w: 6.1, h: 0.78, fill: { color: COLORS.mintSoft }, line: { color: COLORS.teal, width: 1 }, rectRadius: 0.14 });
    s.addText('Tap Start on Chapter 1 and begin exploring.', { x: 6.92, y: 5.8, w: 5.6, h: 0.78, valign: 'middle', fontFace: FONT_HEAD, fontSize: 15, bold: true, color: COLORS.deepGreen });
  }

  // 10. Interaction
  {
    const s = pptx.addSlide();
    s.background = { color: COLORS.warmWhite };
    addHeaderBar(s, pptx);
    s.addText('WHAT WOULD YOU CHOOSE?', { x: 0.55, y: 0.98, w: 12.1, h: 0.58, fontFace: FONT_HEAD, fontSize: 31, bold: true, color: COLORS.deepGreen });
    s.addImage({ path: asset('scenes', 'slide11-discussion.jpg'), x: 0.55, y: 1.85, w: 4.85, h: 4.85, sizing: { type: 'contain', w: 4.85, h: 4.85 } });
    s.addShape(pptx.ShapeType.roundRect, { x: 5.72, y: 1.85, w: 7.05, h: 1.15, fill: { color: COLORS.deepGreen }, rectRadius: 0.16 });
    s.addText('Your friends are planning an activity. You have a different idea. What would you do?', { x: 5.98, y: 1.92, w: 6.55, h: 1.0, valign: 'middle', fontFace: FONT_HEAD, fontSize: 16.5, bold: true, color: COLORS.white });
    ['A. Share your opinion.', 'B. Listen to their ideas.', 'C. Discuss together and make a decision.'].forEach((c, i) => {
      const cy = 3.28 + i * 1.02;
      s.addShape(pptx.ShapeType.roundRect, { x: 5.72, y: cy, w: 7.05, h: 0.84, fill: { color: COLORS.white }, line: { color: 'D2E2DA', width: 1.2 }, rectRadius: 0.14 });
      s.addText(c, { x: 6.02, y: cy, w: 6.45, h: 0.84, valign: 'middle', fontFace: FONT_HEAD, fontSize: 16.5, bold: true, color: COLORS.ink });
    });
    s.addText('Ask students to share their thoughts.', { x: 5.72, y: 6.42, w: 7.05, h: 0.4, fontFace: FONT_BODY, fontSize: 15, bold: true, color: COLORS.teal });
  }

  // 11. Closing
  addClosingSlide(pptx, {
    title: 'YOUR JOURNEY STARTS TODAY.',
    body: "Every learning journey begins with one step. Let's take that step together.",
    actions: ['Download Mind & Manas.', 'Find your school.', 'Start Chapter 1.'],
    mascotImg: asset('scenes', 'mascot-celebrate.jpg'),
    note: 'Closing slide for Students.',
  });

  const studentPath = path.join(EXPORTS_DIR, 'Mind-and-Manas-Students.pptx');
  await pptx.writeFile({ fileName: studentPath });
  fs.copyFileSync(studentPath, path.join(ROOT, 'Mind-and-Manas-Student-Presentation.pptx'));
  console.log('Exported:', studentPath);
}

async function exportEducators() {
  const pptx = createDeck('Mind & Manas – Educator Orientation');

  // 1. Cover
  {
    const s = pptx.addSlide();
    s.background = { color: COLORS.deepGreen };
    addHeaderBar(s, pptx, { stepNum: '', stepLabel: 'Educator Orientation', dark: true });
    s.addShape(pptx.ShapeType.roundRect, { x: 0.55, y: 1.2, w: 3.3, h: 0.42, fill: { color: COLORS.amber }, rectRadius: 0.21 });
    s.addText('THINK BETTER. LIVE BETTER.', { x: 0.55, y: 1.2, w: 3.3, h: 0.42, align: 'center', valign: 'middle', fontFace: FONT_HEAD, fontSize: 11.5, bold: true, color: COLORS.deepGreenDark });
    s.addText('MIND & MANAS\nFOR EDUCATORS', { x: 0.55, y: 1.78, w: 6.8, h: 1.5, fontFace: FONT_HEAD, fontSize: 40, bold: true, color: COLORS.white });
    s.addText('Professional development for educators — know what to do when a student is at risk. Short, private, on your own time.', { x: 0.55, y: 3.4, w: 6.8, h: 1.0, fontFace: FONT_BODY, fontSize: 17, bold: true, color: COLORS.mint });
    addPresenterBox(s, pptx, 0.55, 5.85, 5.4);
    addPhoneScreen(s, pptx, asset('screens', 'educator-chapters-hd.png'), 7.65, 1.55, 2.02, 4.5);
    s.addImage({ path: asset('scenes', 'mascot-educator.jpg'), x: 9.95, y: 1.8, w: 2.85, h: 4.1, sizing: { type: 'contain', w: 2.85, h: 4.1 } });
  }

  // 2. Step 1 Download
  addDownloadSlide(pptx, 'Educator 5-Step Setup', 'Download Mind & Manas on your Android or iOS device.', 'Educator Step 1.');

  // 3. Step 2 Choose Educator
  {
    const s = pptx.addSlide();
    s.background = { color: COLORS.warmWhite };
    addHeaderBar(s, pptx, { stepNum: '2', stepLabel: 'Educator 5-Step Setup' });
    s.addText('STEP 2 – CHOOSE "I\'M AN EDUCATOR".', { x: 0.55, y: 0.98, w: 12.1, h: 0.58, fontFace: FONT_HEAD, fontSize: 30, bold: true, color: COLORS.deepGreen });
    s.addShape(pptx.ShapeType.roundRect, { x: 0.55, y: 1.75, w: 5.8, h: 5.2, fill: { color: COLORS.mintSoft }, line: { color: COLORS.mint, width: 1.5 }, rectRadius: 0.22 });
    addPhoneScreen(s, pptx, asset('screens', 'app-role-select-v2-hd.png'), 0.9, 2.02, 2.02, 4.5);
    s.addImage({ path: asset('scenes', 'mascot-point-left.jpg'), x: 3.18, y: 2.55, w: 2.95, h: 3.95, sizing: { type: 'contain', w: 2.95, h: 3.95 } });
    addInstructionCards(s, pptx, ['Open the Mind & Manas app.', 'Choose English or தமிழ்.', "Tap I'm an Educator.", 'Follow welcome screens and tap Get started.'], 6.68, 2.1, 6.1, [2]);
  }

  // 4, 5, 6 Walkthroughs (Find School, Access Code, Passphrase)
  [
    {
      num: '3',
      title: 'STEP 3 – FIND YOUR SCHOOL.',
      screen: 'educator-school-search-hd.png',
      items: ['Choose your State.', 'Choose your District.', 'Search for your school name.', 'Tap your school from the results list.'],
      hl: [3],
    },
    {
      num: '4',
      title: 'STEP 4 – ENTER YOUR ACCESS CODE.',
      screen: 'educator-access-code.png',
      items: ['Enter your registered school email address.', 'Enter the 6-digit access code your coordinator emailed you.', 'Tap Open my chapters.', 'Need a fresh code? Tap Email me a code (valid 10 days).'],
      hl: [1, 2],
    },
    {
      num: '5',
      title: 'STEP 5 – SET YOUR PASSPHRASE.',
      screen: 'educator-passphrase-hd.png',
      items: ['Choose a reminder question.', 'Enter a passphrase only you know, and confirm it.', 'Tap Save passphrase to open your chapters.', 'Saved on your device only for complete privacy.'],
      hl: [2],
    },
  ].forEach((wt) => {
    const s = pptx.addSlide();
    s.background = { color: COLORS.warmWhite };
    addHeaderBar(s, pptx, { stepNum: wt.num, stepLabel: 'Educator 5-Step Setup' });
    s.addText(wt.title, { x: 0.55, y: 0.98, w: 12.1, h: 0.58, fontFace: FONT_HEAD, fontSize: 30, bold: true, color: COLORS.deepGreen });
    s.addShape(pptx.ShapeType.roundRect, { x: 0.55, y: 1.75, w: 5.8, h: 5.2, fill: { color: COLORS.mintSoft }, line: { color: COLORS.mint, width: 1.5 }, rectRadius: 0.22 });
    addPhoneScreen(s, pptx, asset('screens', wt.screen), 2.42, 2.02, 2.02, 4.5);
    addInstructionCards(s, pptx, wt.items, 6.68, 2.1, 6.1, wt.hl);
  });

  // 7. Educator Chapters
  {
    const s = pptx.addSlide();
    s.background = { color: COLORS.warmWhite };
    addHeaderBar(s, pptx, { stepNum: '', stepLabel: 'Educator Chapters' });
    s.addText('START YOUR EDUCATOR CHAPTERS.', { x: 0.55, y: 0.98, w: 12.1, h: 0.58, fontFace: FONT_HEAD, fontSize: 30, bold: true, color: COLORS.deepGreen });
    s.addShape(pptx.ShapeType.roundRect, { x: 0.55, y: 1.75, w: 5.8, h: 5.2, fill: { color: COLORS.deepGreen }, rectRadius: 0.22 });
    addPhoneScreen(s, pptx, asset('screens', 'educator-chapters-hd.png'), 2.42, 2.02, 2.02, 4.5);
    s.addShape(pptx.ShapeType.roundRect, { x: 6.68, y: 2.05, w: 6.1, h: 1.35, fill: { color: COLORS.deepGreen }, line: { color: COLORS.amber, width: 2 }, rectRadius: 0.16 });
    s.addText('CHAPTER 1 • 4 PARTS\nDecode Addiction — What every teacher should know about drug use', { x: 6.92, y: 2.18, w: 5.6, h: 1.1, fontFace: FONT_HEAD, fontSize: 15, bold: true, color: COLORS.white });
    s.addShape(pptx.ShapeType.roundRect, { x: 6.68, y: 3.65, w: 6.1, h: 1.1, fill: { color: COLORS.white }, line: { color: 'D2E2DA', width: 1 }, rectRadius: 0.16 });
    s.addText('CHAPTER 2 • Classification of Drugs (5 Chapters Total)', { x: 6.92, y: 3.75, w: 5.6, h: 0.9, valign: 'middle', fontFace: FONT_HEAD, fontSize: 15, bold: true, color: COLORS.deepGreen });
    s.addShape(pptx.ShapeType.roundRect, { x: 6.68, y: 5.0, w: 6.1, h: 1.25, fill: { color: COLORS.mintSoft }, line: { color: COLORS.teal, width: 1 }, rectRadius: 0.16 });
    s.addText('Read updates from the Mind & Manas team and switch between EN and தமிழ் anytime.', { x: 6.92, y: 5.1, w: 5.6, h: 1.05, valign: 'middle', fontFace: FONT_BODY, fontSize: 14.5, bold: true, color: COLORS.deepGreen });
  }

  // 8. Educator Closing
  addClosingSlide(pptx, {
    title: 'EMPOWER EVERY CLASSROOM TODAY.',
    body: 'Spot early signs with confidence, protect student privacy, and guide every learner safely.',
    actions: ['Download & Pick Educator', 'Enter 6-Digit Access Code', 'Start Chapter 1: Decode Addiction'],
    mascotImg: asset('scenes', 'mascot-educator.jpg'),
    note: 'Educator closing slide.',
  });

  const out = path.join(EXPORTS_DIR, 'Mind-and-Manas-Educators.pptx');
  await pptx.writeFile({ fileName: out });
  console.log('Exported:', out);
}

async function exportParents() {
  const pptx = createDeck('Mind & Manas – Parent Orientation');

  // 1. Cover
  {
    const s = pptx.addSlide();
    s.background = { color: COLORS.deepGreen };
    addHeaderBar(s, pptx, { stepNum: '', stepLabel: 'Parent Orientation', dark: true });
    s.addShape(pptx.ShapeType.roundRect, { x: 0.55, y: 1.2, w: 4.8, h: 0.42, fill: { color: COLORS.amber }, rectRadius: 0.21 });
    s.addText("BE A PART OF YOUR CHILD'S LEARNING JOURNEY.", { x: 0.55, y: 1.2, w: 4.8, h: 0.42, align: 'center', valign: 'middle', fontFace: FONT_HEAD, fontSize: 10.5, bold: true, color: COLORS.deepGreenDark });
    s.addText('GET STARTED\nAS A PARENT', { x: 0.55, y: 1.78, w: 6.8, h: 1.5, fontFace: FONT_HEAD, fontSize: 42, bold: true, color: COLORS.white });
    s.addText('Practical guidance to help you support your child and keep your home a safe place.', { x: 0.55, y: 3.4, w: 6.8, h: 0.9, fontFace: FONT_BODY, fontSize: 18, bold: true, color: COLORS.mint });
    addPresenterBox(s, pptx, 0.55, 5.85, 5.4);
    addPhoneScreen(s, pptx, asset('screens', 'parent-chapters-hd.png'), 7.65, 1.55, 2.02, 4.5);
    s.addImage({ path: asset('scenes', 'mascot-parent.jpg'), x: 9.95, y: 1.8, w: 2.85, h: 4.1, sizing: { type: 'contain', w: 2.85, h: 4.1 } });
  }

  // 2. Step 1 Download
  addDownloadSlide(pptx, 'Parent Onboarding', 'Install the official app on Android or iOS.', 'Parent Step 1.');

  // 3. Step 2 Select Parent
  {
    const s = pptx.addSlide();
    s.background = { color: COLORS.warmWhite };
    addHeaderBar(s, pptx, { stepNum: '2', stepLabel: 'Parent Onboarding' });
    s.addText('STEP 2 – SELECT "I\'M A PARENT".', { x: 0.55, y: 0.98, w: 12.1, h: 0.58, fontFace: FONT_HEAD, fontSize: 30, bold: true, color: COLORS.deepGreen });
    s.addShape(pptx.ShapeType.roundRect, { x: 0.55, y: 1.75, w: 5.8, h: 5.2, fill: { color: COLORS.mintSoft }, line: { color: COLORS.mint, width: 1.5 }, rectRadius: 0.22 });
    addPhoneScreen(s, pptx, asset('screens', 'app-role-select-v2-hd.png'), 0.9, 2.02, 2.02, 4.5);
    s.addImage({ path: asset('scenes', 'mascot-guide-left.jpg'), x: 3.18, y: 2.55, w: 2.95, h: 3.95, sizing: { type: 'contain', w: 2.95, h: 3.95 } });
    addInstructionCards(s, pptx, ['Open the Mind & Manas app.', 'Choose English or தமிழ் at the top.', "Tap I'm a Parent.", 'Follow welcome screens to link your child.'], 6.68, 2.1, 6.1, [2]);
  }

  // 4 & 5 Link Child & Create Profile
  [
    {
      num: '3',
      title: 'STEP 3 – LINK TO YOUR CHILD.',
      screen: 'parent-link-child-hd.png',
      items: ['View children already linked on your device.', 'Tap Add a child by admission number.', "Select your child's school and enter their admission number.", 'Have more than one child? You can add multiple children.'],
      hl: [1],
    },
    {
      num: '4',
      title: 'STEP 4 – CREATE YOUR PROFILE.',
      screen: 'parent-profile-hd.png',
      items: ['Confirm your linked child (or tap + Add another child).', 'Enter Your name.', 'Add Your email (optional) if you want school reminders.', 'Tap Start learning.'],
      hl: [1, 3],
    },
  ].forEach((wt) => {
    const s = pptx.addSlide();
    s.background = { color: COLORS.warmWhite };
    addHeaderBar(s, pptx, { stepNum: wt.num, stepLabel: 'Parent Onboarding' });
    s.addText(wt.title, { x: 0.55, y: 0.98, w: 12.1, h: 0.58, fontFace: FONT_HEAD, fontSize: 30, bold: true, color: COLORS.deepGreen });
    s.addShape(pptx.ShapeType.roundRect, { x: 0.55, y: 1.75, w: 5.8, h: 5.2, fill: { color: COLORS.mintSoft }, line: { color: COLORS.mint, width: 1.5 }, rectRadius: 0.22 });
    addPhoneScreen(s, pptx, asset('screens', wt.screen), 2.42, 2.02, 2.02, 4.5);
    addInstructionCards(s, pptx, wt.items, 6.68, 2.1, 6.1, wt.hl);
  });

  // 6. Parent Chapters (All 3 exact chapters)
  {
    const s = pptx.addSlide();
    s.background = { color: COLORS.warmWhite };
    addHeaderBar(s, pptx, { stepNum: '5', stepLabel: 'Parent Chapters' });
    s.addText('STEP 5 – BEGIN YOUR PARENT CHAPTERS.', { x: 0.55, y: 0.98, w: 12.1, h: 0.58, fontFace: FONT_HEAD, fontSize: 30, bold: true, color: COLORS.deepGreen });
    s.addShape(pptx.ShapeType.roundRect, { x: 0.55, y: 1.75, w: 5.8, h: 5.2, fill: { color: COLORS.plum }, rectRadius: 0.22 });
    addPhoneScreen(s, pptx, asset('screens', 'parent-chapters-hd.png'), 2.42, 2.02, 2.02, 4.5);

    [
      { tag: 'CHAPTER 1 • 6 PARTS', name: 'The Power of Home', sub: 'What addiction is, and why you matter most', focus: true },
      { tag: 'CHAPTER 2 • 7 PARTS', name: 'Know What Is Out There', sub: "A calm parent's guide to drugs", focus: false },
      { tag: 'CHAPTER 3 • 6 PARTS', name: 'The Home That Protects', sub: 'Small ways parents keep kids safe', focus: false },
    ].forEach((ch, idx) => {
      const cy = 1.95 + idx * 1.62;
      s.addShape(pptx.ShapeType.roundRect, { x: 6.68, y: cy, w: 6.1, h: 1.38, fill: { color: ch.focus ? COLORS.deepGreen : COLORS.white }, line: { color: ch.focus ? COLORS.amber : 'D2E2DA', width: ch.focus ? 2 : 1 }, rectRadius: 0.16 });
      s.addText(
        [
          { text: `${ch.tag}\n`, options: { fontSize: 10.5, bold: true, color: ch.focus ? COLORS.amber : COLORS.teal } },
          { text: `${ch.name}\n`, options: { fontSize: 17, bold: true, color: ch.focus ? COLORS.white : COLORS.deepGreen } },
          { text: ch.sub, options: { fontSize: 12.5, bold: false, color: ch.focus ? COLORS.mint : COLORS.muted } },
        ],
        { x: 6.92, y: cy + 0.12, w: 5.6, h: 1.14, fontFace: FONT_HEAD, valign: 'middle' }
      );
    });
  }

  // 7. Parent Closing
  addClosingSlide(pptx, {
    title: 'SUPPORT YOUR CHILD TODAY.',
    body: "Be a part of your child's learning journey — one conversation and one chapter at a time.",
    actions: ['Download Mind & Manas.', "Link your child's admission no.", 'Start Chapter 1: The Power of Home.'],
    mascotImg: asset('scenes', 'mascot-parent.jpg'),
    note: 'Parent closing slide.',
  });

  const out = path.join(EXPORTS_DIR, 'Mind-and-Manas-Parents.pptx');
  await pptx.writeFile({ fileName: out });
  console.log('Exported:', out);
}

async function exportCoordinators() {
  const pptx = createDeck('Mind & Manas – School Coordinator Orientation');

  // 1. Cover
  {
    const s = pptx.addSlide();
    s.background = { color: COLORS.deepGreen };
    addHeaderBar(s, pptx, { stepNum: '', stepLabel: 'School Coordinator Portal', dark: true });
    s.addShape(pptx.ShapeType.roundRect, { x: 0.55, y: 1.2, w: 3.3, h: 0.42, fill: { color: COLORS.amber }, rectRadius: 0.21 });
    s.addText('THINK BETTER. LIVE BETTER.', { x: 0.55, y: 1.2, w: 3.3, h: 0.42, align: 'center', valign: 'middle', fontFace: FONT_HEAD, fontSize: 11.5, bold: true, color: COLORS.deepGreenDark });
    s.addText('SCHOOL COORDINATOR\nORIENTATION', { x: 0.55, y: 1.78, w: 6.8, h: 1.45, fontFace: FONT_HEAD, fontSize: 38, bold: true, color: COLORS.white });
    s.addText('Manage your school on the Mind & Manas web portal — track student completion, invite teachers, and collaborate with NCB.', { x: 0.55, y: 3.35, w: 6.6, h: 1.0, fontFace: FONT_BODY, fontSize: 17, bold: true, color: COLORS.mint });
    addPresenterBox(s, pptx, 0.55, 5.85, 5.4);
    s.addImage({ path: asset('scenes', 'mascot-coordinator.jpg'), x: 7.45, y: 1.5, w: 5.35, h: 4.6, sizing: { type: 'contain', w: 5.35, h: 4.6 } });
  }

  // 2. Step 1 Website & Password Setup (Borderless homepage + large password box)
  {
    const s = pptx.addSlide();
    s.background = { color: COLORS.warmWhite };
    addHeaderBar(s, pptx, { stepNum: '1', stepLabel: 'Coordinator Setup' });
    s.addText('STEP 1 – WEBSITE ACCESS & SET PASSWORD.', { x: 0.55, y: 0.98, w: 12.1, h: 0.58, fontFace: FONT_HEAD, fontSize: 29, bold: true, color: COLORS.deepGreen });
    s.addImage({ path: asset('screens', 'coord-website-home.jpg'), x: 0.55, y: 1.72, w: 6.9, h: 3.05, sizing: { type: 'contain', w: 6.9, h: 3.05 } });
    s.addShape(pptx.ShapeType.roundRect, { x: 0.55, y: 4.92, w: 6.9, h: 2.0, fill: { color: COLORS.mintSoft }, line: { color: COLORS.teal, width: 1.2 }, rectRadius: 0.16 });
    s.addImage({ path: asset('screens', 'coord-step-1.png'), x: 0.72, y: 5.08, w: 2.55, h: 1.68, sizing: { type: 'contain', w: 2.55, h: 1.68 } });
    s.addText('First-Time Password Setup\nOpen the email "You have been added to Mind & Manas" and tap Set your password.', { x: 3.45, y: 5.1, w: 3.85, h: 1.65, valign: 'middle', fontFace: FONT_HEAD, fontSize: 13.5, bold: true, color: COLORS.deepGreen });
    addInstructionCards(s, pptx, ['Open the invite email and tap Set your password.', 'Visit www.mindandmanas.in on a computer.', 'Click Co-ordinator Sign In in the top-right corner.'], 7.7, 2.35, 5.05, [0, 2]);
  }

  // 3. Step 2 Sign In (no line 4)
  {
    const s = pptx.addSlide();
    s.background = { color: COLORS.warmWhite };
    addHeaderBar(s, pptx, { stepNum: '2', stepLabel: 'Coordinator Sign In' });
    s.addText('STEP 2 – COORDINATOR PORTAL SIGN IN.', { x: 0.55, y: 0.98, w: 12.1, h: 0.58, fontFace: FONT_HEAD, fontSize: 30, bold: true, color: COLORS.deepGreen });
    s.addImage({ path: asset('screens', 'coord-signin.png'), x: 0.55, y: 1.95, w: 7.1, h: 4.1, sizing: { type: 'contain', w: 7.1, h: 4.1 } });
    addInstructionCards(s, pptx, ['Enter your school coordinator email address.', 'Click NEXT and enter your password.', "First time signing in? Enter your school's student and faculty counts and tap Save."], 7.85, 2.35, 4.95, [0]);
  }

  // 4. Step 3 Dashboard
  {
    const s = pptx.addSlide();
    s.background = { color: COLORS.warmWhite };
    addHeaderBar(s, pptx, { stepNum: '3', stepLabel: 'Live School Dashboard' });
    s.addText('STEP 3 – YOUR SCHOOL DASHBOARD.', { x: 0.55, y: 0.98, w: 12.1, h: 0.58, fontFace: FONT_HEAD, fontSize: 30, bold: true, color: COLORS.deepGreen });
    s.addImage({ path: asset('screens', 'coord-dashboard.jpg'), x: 0.55, y: 1.85, w: 7.65, h: 4.9, sizing: { type: 'contain', w: 7.65, h: 4.9 } });
    [
      'Students, Teachers & Parents tabs',
      'School vs. City Completion Average',
      'Activities from NCB (Voices of Manas)',
      'Parent Engagement Tracking',
    ].forEach((txt, i) => {
      const cy = 1.95 + i * 1.22;
      s.addShape(pptx.ShapeType.roundRect, { x: 8.42, y: cy, w: 4.38, h: 1.02, fill: { color: i % 2 === 0 ? COLORS.mintSoft : COLORS.white }, line: { color: 'D2E2DA', width: 1 }, rectRadius: 0.14 });
      s.addText(txt, { x: 8.62, y: cy + 0.08, w: 3.98, h: 0.86, valign: 'middle', fontFace: FONT_HEAD, fontSize: 14, bold: true, color: COLORS.deepGreen });
    });
  }

  // 5–8 Portal Feature Slides (Students, Teachers, Add Coordinators, Messages)
  [
    {
      num: '4',
      label: 'Learners & Privacy',
      title: 'STEP 4 – SEE YOUR LEARNERS.',
      img: 'coord-students-full.png',
      items: ['Open Learners from the left sidebar.', "Track each admission number's chapter progress.", 'Tap + Roster (Excel) to view names locally on your device only.', 'Use Generate certificate when needed for a student.'],
      hl: [2],
    },
    {
      num: '5',
      label: 'Add Your Teachers',
      title: 'STEP 5 – ADD YOUR TEACHERS.',
      img: 'coord-educators-full.png',
      items: ['On Learners, select the Teachers tab.', "Enter a teacher's email and tap Add teacher.", 'Or use Bulk add (Excel) and tap Issue code when ready.', 'View codes, track progress, or send a Remind anytime.'],
      hl: [1],
    },
    {
      num: '6',
      label: 'Add Coordinators',
      title: 'STEP 6 – ADD COORDINATORS.',
      img: 'coord-coordinators-full.png',
      items: ['Open Coordinators from the left sidebar.', "Enter colleague's Full name, email, and optional phone.", 'Tap Add coordinator — they receive a password setup invite.', 'A school can have up to 5 coordinators sharing the same access.'],
      hl: [2],
    },
    {
      num: '7',
      label: 'Ask for Help',
      title: 'STEP 7 – MESSAGES & SUPPORT.',
      img: 'coord-messages-full.png',
      items: ['Open Messages from the left sidebar.', 'Tap + New message to write to the NCB / Mind & Manas team.', 'Report school search, roster file, or certificate questions.', 'Filter threads by All, Open, or Closed to view replies.'],
      hl: [1],
    },
  ].forEach((pg) => {
    const s = pptx.addSlide();
    s.background = { color: COLORS.warmWhite };
    addHeaderBar(s, pptx, { stepNum: pg.num, stepLabel: pg.label });
    s.addText(pg.title, { x: 0.55, y: 0.98, w: 12.1, h: 0.58, fontFace: FONT_HEAD, fontSize: 30, bold: true, color: COLORS.deepGreen });
    s.addImage({ path: asset('screens', pg.img), x: 0.55, y: 1.82, w: 7.45, h: 4.9, sizing: { type: 'contain', w: 7.45, h: 4.9 } });
    addInstructionCards(s, pptx, pg.items, 8.2, 2.05, 4.6, pg.hl);
  });

  // 9. Closing
  addClosingSlide(pptx, {
    title: 'YOUR SCHOOL PORTAL IS READY.',
    body: "Sign in, invite your teachers, and track your school's Mind & Manas journey.",
    actions: ['Sign in at mindandmanas.in', 'Invite teachers & co-ordinators', 'Track Learners & NCB Activities'],
    mascotImg: asset('scenes', 'mascot-coordinator.jpg'),
    isWideMascot: true,
    note: 'Coordinator closing slide.',
  });

  const out = path.join(EXPORTS_DIR, 'Mind-and-Manas-Coordinators.pptx');
  await pptx.writeFile({ fileName: out });
  console.log('Exported:', out);
}

async function main() {
  await exportStudents();
  await exportEducators();
  await exportParents();
  await exportCoordinators();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
