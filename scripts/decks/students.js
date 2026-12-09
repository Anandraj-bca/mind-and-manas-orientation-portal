window.MIND_MANAS_DECKS = window.MIND_MANAS_DECKS || {};

(function () {
  const s10 = window.MIND_MANAS_SLIDES[14];
  const s11 = window.MIND_MANAS_SLIDES[15];
  if (s10) {
    s10.number = 10;
    s10.id = 'student-10';
  }
  if (s11) {
    s11.number = 11;
    s11.id = 'student-11';
  }

  // Slide 05 (Meet the App) is integrated cleanly into Step 2 (slide-07)
  const studentSlides = [
    window.MIND_MANAS_SLIDES[0],
    window.MIND_MANAS_SLIDES[1],
    window.MIND_MANAS_SLIDES[2],
    window.MIND_MANAS_SLIDES[3],
    window.MIND_MANAS_SLIDES[5],
    window.MIND_MANAS_SLIDES[6],
    window.MIND_MANAS_SLIDES[7],
    window.MIND_MANAS_SLIDES[8],
    window.MIND_MANAS_SLIDES[9],
    s10,
    s11,
  ].filter(Boolean);

  window.MIND_MANAS_DECKS.students = {
    key: 'students',
    label: 'Students',
    badge: 'Classes VI – XII',
    tagline: 'THINK BETTER. LIVE BETTER.',
    subtitle: 'Student Awareness, Decision-Making & 5-Step App Orientation',
    duration: '15–20 min',
    accent: '#087F69',
    slides: studentSlides,
  };
})();
