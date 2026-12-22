import { useState } from "react";
import "./Newsletter.css";

function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail) return;

    const savedEmails = JSON.parse(
      localStorage.getItem("newsletterSubscribers") || "[]",
    );

    const alreadySubscribed = savedEmails.some(
      (savedEmail) => savedEmail === normalizedEmail,
    );

    if (alreadySubscribed) {
      setStatus("already");
      return;
    }

    const updatedEmails = [...savedEmails, normalizedEmail];

    localStorage.setItem(
      "newsletterSubscribers",
      JSON.stringify(updatedEmails),
    );

    setStatus("success");
    setEmail("");
  }

  return (
    <section className="newsletter">
      <div className="newsletter__content">
        <p className="newsletter__eyebrow">MEMBER DISPATCH</p>

        <h2 className="newsletter__title">
          A little something for your inbox.
        </h2>

        <p className="newsletter__description">
          Early access to seasonal drops, thoughtful edits, and exclusive
          offers.
        </p>

        <p className="newsletter__social-proof">
          Join 45,000+ shoppers who love the details.
        </p>

        <form className="newsletter__form" onSubmit={handleSubmit}>
          <input
            type="email"
            className="newsletter__input"
            placeholder="Enter your email address"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              setStatus("");
            }}
            required
          />

          <button type="submit" className="newsletter__button">
            Subscribe
          </button>
        </form>

        {status === "success" && (
          <p className="newsletter__success">Thank you for subscribing!</p>
        )}

        {status === "already" && (
          <p className="newsletter__error">This email is already subscribed!</p>
        )}

        <p className="newsletter__note">
          By subscribing, you agree to receive our email updates.
        </p>
      </div>
    </section>
  );
}

export default Newsletter;
