window.MIND_MANAS_SLIDES[10] = {
  id: 'slide-11-educator',
  number: 11,
  title: 'Get Started as an Educator in 5 Steps',
  durationHint: '1.5 min',
  notes: 'Introduce the Educator onboarding flow shown in the official 5-step infographic: 1) Get the app, 2) Choose I\'m an Educator, 3) Find your school, 4) Enter your 6-digit access code from the coordinator, 5) Set your local device passphrase.',
  render() {
    const { headerBar } = window.MIND_MANAS_COMPONENTS;
    return `
      <div class="slide" data-slide="11">
        <div class="slide-inner">
          ${headerBar({ stepLabel: { num: 'EDU', label: 'Educator Onboarding' } })}
          <div style="margin-bottom: 12px;">
            <h2 class="slide-title" style="font-size: 36px;">GET STARTED AS AN EDUCATOR IN 5 STEPS</h2>
          </div>

          <div class="educator-frame">
            <img src="assets/web/screens/educator-5-steps.webp" alt="Get started as an educator in 5 steps: Get the app, Choose I'm an Educator, Find your school, Enter your access code, Set your passphrase" />
          </div>
        </div>
      </div>
    `;
  }
};
