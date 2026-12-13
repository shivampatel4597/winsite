import './App.css';

const whatsappUrl =
  'https://api.whatsapp.com/send/?phone=917778828310&text=I+Want+!D';

function WhatsAppIcon() {
  return (
    <svg
      className="whatsapp-icon"
      viewBox="0 0 32 32"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="currentColor"
        d="M16.04 3.2a12.6 12.6 0 0 0-10.8 19.1L3.5 28.8l6.65-1.74A12.6 12.6 0 1 0 16.04 3.2Zm0 22.9c-1.9 0-3.77-.5-5.4-1.47l-.39-.23-3.95 1.03 1.05-3.85-.25-.4a10.52 10.52 0 1 1 8.94 4.92Zm5.78-7.88c-.32-.16-1.9-.94-2.2-1.04-.3-.11-.52-.16-.73.16-.22.33-.84 1.04-1.03 1.26-.19.22-.38.24-.7.08-.33-.16-1.38-.51-2.62-1.62-.97-.87-1.63-1.94-1.83-2.27-.19-.33-.02-.5.15-.67.15-.14.33-.38.49-.57.16-.19.22-.33.33-.55.1-.22.05-.41-.03-.57-.08-.16-.73-1.76-1-2.4-.26-.63-.53-.54-.73-.55h-.62c-.22 0-.57.08-.87.41-.3.33-1.14 1.11-1.14 2.7 0 1.6 1.17 3.14 1.33 3.36.16.21 2.3 3.5 5.57 4.91.78.34 1.39.54 1.87.69.79.25 1.5.21 2.07.13.63-.1 1.9-.78 2.17-1.54.27-.76.27-1.41.19-1.54-.08-.14-.3-.22-.62-.38Z"
      />
    </svg>
  );
}

function App() {
  return (
    <main className="page">
      <header className="site-header">
        <a className="brand" href="#home" aria-label="No.1 Exchange home">
          <span className="brand-mark">N<span>1</span></span>
          <span className="brand-name">NO.1 EXCHANGE</span>
        </a>
        <a className="header-whatsapp" href={whatsappUrl}>
          <span className="whatsapp-pulse header-icon-wrap"><WhatsAppIcon /></span>
          <span>WhatsApp us</span>
        </a>
      </header>

      <section className="hero" id="home" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span /> YOUR NEXT MOVE STARTS HERE</p>
          <h1 id="hero-title">
            New ID.
            <br />
            <span>Fresh start.</span>
          </h1>
          <p className="hero-description">
            Get a new ID or top up with a refill. Message our team on WhatsApp
            and we'll help you get started.
          </p>

          <a className="whatsapp-button" href={whatsappUrl}>
            <span className="whatsapp-pulse whatsapp-icon-wrap"><WhatsAppIcon /></span>
            <span className="button-copy">
              <span className="button-title">Chat with us on WhatsApp</span>
              <span className="button-number">+91 77788 28310</span>
            </span>
            <span className="button-arrow" aria-hidden="true" />
          </a>

          <p className="support-note">
            <span className="support-check" aria-hidden="true" />
            New IDs <span aria-hidden="true" /> Refills <span aria-hidden="true" /> 24/7 support
          </p>
        </div>

        <div className="artwork-wrap">
          <div className="artwork-glow" aria-hidden="true" />
          <img
            className="promotion-artwork"
            src="/no1-exchange-promo.jpeg"
            alt="No.1 Exchange promotion: WhatsApp us on +91 7778828310 for new IDs and refills, available 24/7"
            decoding="async"
            fetchPriority="high"
          />
          <span className="artwork-caption">
            <span className="caption-dot" />
            QUICK. SIMPLE. DIRECT.
          </span>
        </div>
      </section>

      <footer className="site-footer">
        <span>NO.1 EXCHANGE</span>
        <span>Tap the button to message us directly</span>
      </footer>

      <a className="floating-whatsapp" href={whatsappUrl}>
        <span className="whatsapp-pulse floating-icon-wrap"><WhatsAppIcon /></span>
        <span className="floating-label">Chat with us</span>
      </a>
    </main>
  );
}

export default App;
