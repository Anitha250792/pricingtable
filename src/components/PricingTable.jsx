import React from "react";
import PricingCard from "./PricingCard";

const PricingTable = () => {
  const plans = [
    {
      plan: "basic",
      icon: "https://cdn-icons-png.flaticon.com/512/25/25473.png",
      title: "Basic",
      subtitle: "For individuals",
      price: "699",
      features: ["1 project", "5 GB storage", "Email support"],
      buttonClass: "basic",
      recommended: false,
    },
    {
      plan: "standard",
      icon: "https://cdn-icons-png.flaticon.com/512/1828/1828961.png",
      title: "Standard",
      subtitle: "For small teams",
      price: "2299",
      features: ["10 projects", "100 GB storage", "Priority support", "Team collaboration"],
      buttonClass: "standard",
      recommended: true,
    },
    {
      plan: "premium",
      icon: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
      title: "Premium",
      subtitle: "For businesses",
      price: "6299",
      features: ["Unlimited projects", "1 TB storage", "Dedicated support", "Custom integrations"],
      buttonClass: "premium",
      recommended: false,
    },
  ];

  return (
    <div className="wrap">
      <header>
        <h1>Our Pricing Plans</h1>
        <p>Pick the best plan that suits your needs</p>
      </header>

      <section className="grid">
        {plans.map((plan, i) => (
          <PricingCard key={i} {...plan} />
        ))}
      </section>
    </div>
  );
};

export default PricingTable;
