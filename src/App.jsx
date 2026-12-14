import './App.css';

const whatsappUrl =
  'https://api.whatsapp.com/send/?phone=917778828310&text=I+Want+!D';

function WhatsAppIcon() {
  return (
    <img
      className="whatsapp-icon"
      src="/whatsappLogo.png"
      alt=""
      aria-hidden="true"
      draggable="false"
    />
  );
}

function App() {
  return (
    <main className="page">
      <header className="site-header">
        <a className="brand" href="#home" aria-label="No.1 Exchange home">
          <span className="brand-mark">NO<span>1</span></span>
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
              <span className="button-subtitle">Fast replies • 24/7 available</span>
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
          <a
            className="promotion-artwork-link"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open WhatsApp to chat about new IDs and refills"
          >
            <img
              className="promotion-artwork"
              src="/1000519716.jpg"
              alt="No.1 Exchange promotion: WhatsApp us for new IDs and refills, available 24/7"
              decoding="async"
              fetchPriority="high"
            />
          </a>
          <a
            className="artwork-caption"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with us on WhatsApp"
          >
            <img className="caption-whatsapp-logo" src="/whatsappLogo.png" alt="" aria-hidden="true" />
            <span>QUICK. SIMPLE. DIRECT.</span>
          </a>
        </div>
      </section>

      <footer className="site-footer">
        <span>NO.1 EXCHANGE</span>
        <span>Tap the button to message us directly</span>
      </footer>
    </main>
  );
}

export default App;
