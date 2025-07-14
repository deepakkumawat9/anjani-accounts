import React from "react";
import "./accountingSoftware.css";
import Header from "../Component/header";

const AccountingSoftware = () => {
  return (
    <div>
      <Header />
      <section class="hero">
        <h1>Simplifying Your Financial Management</h1>
        <h2>&</h2>
        <h1>Get Some better Expereance</h1>
        <button>Get Started</button>
      </section>

      <section class="features">
        <div class="feature-card">Feature 1</div>
        <div class="feature-card">Feature 2</div>
        <div class="feature-card">Feature 3</div>
      </section>

      <section class="testimonials">
        <h2>What Our Customers Say</h2>
        <div class="testimonial">“Great Software!”</div>
      </section>

      <footer>
        <ul>
          <li>
            <a href="https://www.example.com/privacy-policy">Privacy Policy</a>
          </li>
          <li>
            <a href="https://www.example.com/terms-of-service">
              Terms of Service
            </a>
          </li>
          <li>
            <a href="https://www.example.com/contact-us">Contact Us</a>
          </li>
        </ul>
      </footer>
    </div>
  );
};

export default AccountingSoftware;
