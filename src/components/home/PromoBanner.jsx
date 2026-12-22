import "./PromoBanner.css";

function PromoBanner() {
  return (
    <section className="promo-banner">
      <div className="promo-banner__content">
        <p className="promo-banner__eyebrow">LIMITED OFFER · SAVE 25%</p>

        <h2 className="promo-banner__title">
          The Studio Audio & Workspace Event
        </h2>

        <a href="/products" className="promo-banner__button">
          Shop Workspace Deals
        </a>
      </div>
    </section>
  );
}

export default PromoBanner;
