function Hero({ burger1, burger2 }) {
  return (
    <section className="hero">
      <div className="hero-left">
        <h1>
          The New<br />
          <span>Signature<br />Collection</span><br />
          by McDonald's
        </h1>
      </div>

      <div className="hero-divider"></div>

      <div className="hero-right">
        <div className="hero-badge">
          THE NEW<br />
          <strong>Signature</strong>
        </div>

        <h2>
          FLAVOURS THAT MAKE YOU GO<br />
          <span>WHOOAAA!</span>
        </h2>

        <div className="burger-row">
          <img src={burger1} className="burger" />
          <img src={burger2} className="burger" />
        </div>
      </div>
    </section>
  );
}

export default Hero;
