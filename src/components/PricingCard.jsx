import React from "react";

function PricingCard({ plan, icon, title, subtitle, price, features, buttonClass, recommended }) {
  return (
    <article className={`card ${plan}`}>
      {recommended && <div className="badge">Recommended</div>}
      <div className={`icon ${plan}`}>
        <img src={icon} alt={`${title} icon`} />
      </div>
      <div className="plan-title">{title}</div>
      <div className="foot">{subtitle}</div>
      <div className="price">
        ₹{price} <small>/month</small>
      </div>
      <ul className="features">
        {features.map((feature, i) => (
          <li key={i}>{feature}</li>
        ))}
      </ul>
      <button className={`btn ${buttonClass}`}>Choose {title}</button>
    </article>
  );
}

export default PricingCard;
