import './App.css';

const whatsappUrl =
  'https://api.whatsapp.com/send/?phone=917778828310&text=I+Want+!D';

function WhatsAppBubbleIcon() {
  return (
    <svg
      className="wa-bubble-svg"
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="waGreen" x1="25" y1="15" x2="95" y2="105" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4ad85a" />
          <stop offset="100%" stopColor="#2eb840" />
        </linearGradient>
      </defs>
      {/* Thick white speech-bubble outline */}
      <path
        d="M60 10C32.386 10 10 31.834 10 58.765c0 9.406 2.742 18.187 7.492 25.635L11 110l26.968-6.942C44.863 106.563 52.238 107.53 60 107.53c27.614 0 50-21.834 50-48.765C110 31.834 87.614 10 60 10Z"
        fill="#f2f3f2"
      />
      {/* Inner green speech-bubble fill */}
      <path
        d="M60 18.5c-22.92 0-41.5 18.028-41.5 40.265 0 8.51 2.723 16.4 7.367 22.893l1.39 1.943-4.324 15.568 16.405-4.222 1.882 1.076A41.88 41.88 0 0 0 60 99.03c22.92 0 41.5-18.028 41.5-40.265C101.5 36.528 82.92 18.5 60 18.5Z"
        fill="url(#waGreen)"
      />
      {/* Classic white phone handset */}
      <path
        d="M47.95 38.45c-1.08-2.4-2.22-2.45-3.25-2.49-.84-.04-1.8-.04-2.76-.04-.96 0-2.52.36-3.84 1.8-1.32 1.44-5.04 4.92-5.04 12s5.16 13.92 5.88 14.88c.72.96 9.96 15.96 24.6 21.72 12.16 4.79 14.64 3.84 17.28 3.6 2.64-.24 8.52-3.48 9.72-6.84 1.2-3.36 1.2-6.24.84-6.84-.36-.6-1.32-.96-2.76-1.68-1.44-.72-8.52-4.2-9.84-4.68-1.32-.48-2.28-.72-3.24.72-.96 1.44-3.72 4.68-4.56 5.64-.84.96-1.68 1.08-3.12.36-1.44-.72-6.08-2.24-11.58-7.14-4.28-3.82-7.17-8.53-8.01-9.97-.84-1.44-.09-2.22.63-2.94.65-.64 1.44-1.68 2.16-2.52.72-.84.96-1.44 1.44-2.4.48-.96.24-1.8-.12-2.52-.36-.72-3.16-7.8-4.44-10.68Z"
        fill="#ffffff"
      />
    </svg>
  );
}

function WhatsAppPillButton({ label = 'Open WhatsApp to chat' }) {
  return (
    <a className="wa-pill" href={whatsappUrl} aria-label={label}>
      <span className="wa-pill-icon">
        <WhatsAppBubbleIcon />
      </span>
      <span className="wa-pill-bar">
        <span className="wa-pill-title">Whatsapp</span>
        <span className="wa-pill-subtitle">click to chat</span>
      </span>
    </a>
  );
}

function LightningIcon() {
  return (
    <svg className="feature-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M13.5 2L4.5 13.5h6.5L9.5 22l10-12h-6.5L13.5 2Z"
        fill="url(#badgeGold)"
      />
    </svg>
  );
}

function ShieldCheckIcon() {
  return (
    <svg className="feature-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2.2 4.2 5.4v6.1c0 4.95 3.33 9.57 7.8 10.7 4.47-1.13 7.8-5.75 7.8-10.7V5.4L12 2.2Z"
        fill="url(#badgeGold)"
      />
      <path
        d="M8.8 12.15 11.05 14.4l4.4-4.65"
        stroke="#061936"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function HeadsetIcon() {
  return (
    <svg className="feature-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3a8 8 0 0 0-8 8v5.5A2.5 2.5 0 0 0 6.5 19H8v-6.5H6V11a6 6 0 1 1 12 0v1.5h-2V19h1.2c-.45 1.17-1.58 2-2.9 2H12v1.8h2.3c2.4 0 4.4-1.78 4.68-4.1A2.5 2.5 0 0 0 20 16.5V11a8 8 0 0 0-8-8Z"
        fill="url(#badgeGold)"
      />
    </svg>
  );
}

function App() {
  return (
    <main className="page">
      {/* Shared SVG gradient for the 3 gold feature icons */}
      <svg width="0" height="0" className="svg-defs" aria-hidden="true">
        <defs>
          <linearGradient id="badgeGold" x1="0" y1="0" x2="0" y2="24" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#fff099" />
            <stop offset="50%" stopColor="#f5c23b" />
            <stop offset="100%" stopColor="#d4911a" />
          </linearGradient>
        </defs>
      </svg>

      <div className="stack">
        <WhatsAppPillButton label="WhatsApp click to chat" />
        <WhatsAppPillButton label="WhatsApp support click to chat" />

        <a
          className="promo-card"
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="No.1 Exchange Online Cr!cket !D - Click to chat on WhatsApp"
        >
          <div className="promo-content">
            <div className="promo-brand-lockup">
              <img
                className="promo-logo"
                src="/no1-logo.png"
                alt="No.1 Exchange logo"
                decoding="async"
                fetchPriority="high"
              />
              <div className="promo-brand-stack">
                <span className="promo-brand-top">NO.1</span>
                <span className="promo-brand-box">EXCHANGE</span>
              </div>
            </div>

            <h1 className="promo-headline">NO.1 EXCHANGE</h1>

            <div className="promo-brush">
              <svg
                className="promo-brush-bg"
                viewBox="0 0 600 96"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="brushGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ffd95a" />
                    <stop offset="55%" stopColor="#f8b720" />
                    <stop offset="100%" stopColor="#e59a10" />
                  </linearGradient>
                </defs>
                <path
                  d="M28 18 L52 13 L128 10 L260 12 L420 9 L552 13 L582 18 L567 27 L592 36 L574 47 L586 58 L562 67 L572 78 L538 82 L410 86 L250 83 L110 87 L48 81 L18 75 L34 64 L8 55 L26 44 L14 33 L36 25 Z"
                  fill="url(#brushGrad)"
                />
              </svg>
              <span className="promo-brush-text">Online Cr!cket !D</span>
            </div>

            <div className="promo-features">
              <div className="feature-badge">
                <LightningIcon />
                <span className="feature-text">
                  !nstant
                  <br />
                  W!thdrawal
                </span>
              </div>

              <div className="feature-badge">
                <ShieldCheckIcon />
                <span className="feature-text">
                  Secured
                  <br />
                  !D
                </span>
              </div>

              <div className="feature-badge">
                <HeadsetIcon />
                <span className="feature-text">
                  24×7
                  <br />
                  Support
                </span>
              </div>
            </div>
          </div>
        </a>
      </div>
    </main>
  );
}

export default App;
