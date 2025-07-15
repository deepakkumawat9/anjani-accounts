// import React from "react";
// import "./accountingSoftware.css";
// import Header from "../Component/header";

// const AccountingSoftware = () => {
//   return (
//     <div>
//       <Header />
//       <section class="hero">
//         <h1>Simplifying Your Financial Management</h1>
//         <h2>&</h2>
//         <h1>Get Some better Expereance</h1>
//         <button>Get Started</button>
//       </section>

//       <section class="features">
//         <div class="feature-card">Feature 1</div>
//         <div class="feature-card">Feature 2</div>
//         <div class="feature-card">Feature 3</div>
//       </section>

//       <section class="testimonials">
//         <h2>What Our Customers Say</h2>
//         <div class="testimonial">“Great Software!”</div>
//       </section>

//       <footer>
//         <ul>
//           <li>
//             <a href="https://www.example.com/privacy-policy">Privacy Policy</a>
//           </li>
//           <li>
//             <a href="https://www.example.com/terms-of-service">
//               Terms of Service
//             </a>
//           </li>
//           <li>
//             <a href="https://www.example.com/contact-us">Contact Us</a>
//           </li>
//         </ul>
//       </footer>
//     </div>
//   );
// };

// export default AccountingSoftware;

import React from "react";
import "./accountingSoftware.css";
import { useNavigate } from "react-router-dom";

const AccountingSoftware = () => {
  const navigate = useNavigate();

  const handleRegister = () => navigate("/registrationPage");
  const handleLogin = () => navigate("/loginPage");

  return (
    <div className="accounting-landing-root">
      {/* Header: Logo and Register/Login */}
      <header className="accounting-header">
        <div className="accounting-logo">
          <img src="/logo.png" alt="ACNTNG Logo" style={{ height: 44, width: "auto" }} />
        </div>

        <div>
          <button className="btn-primary" type="button" onClick={handleRegister}>
            Register
          </button>
          <button className="btn-outline" type="button" onClick={handleLogin}>
            Login
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="accounting-hero">
        <div className="hero-text">
          <h1>A CNT.NG</h1>
          <div className="hero-sub">Simple. Secure. Smart.</div>
          <button className="btn-get-started" type="button" onClick={handleRegister}>
            Get Started
          </button>
        </div>
        <div className="landing-hero-img">
          <img
            src="homebg.png"
            alt="Welcome Illustration"
            className="landing-hero-img-actual"
          />
        </div>
      </section>

      {/* Features */}
      <section className="features-row">
        <FeatureCard icon="🏛️" label="Banking" />
        <FeatureCard icon="🔒" label="Secure Access" />
        <FeatureCard icon="☁️" label="Cloud Storage" />
        <FeatureCard icon="📊" label="Analytics" />
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <h2>What Our Customers Say</h2>
        <div className="testimonial">
          “Great Software! It made our finances truly stress-free.”<br />
          <span>- Happy Customer</span>
        </div>
      </section>

      {/* Footer */}
      <footer className="accounting-footer">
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

function FeatureCard({ icon, label }) {
  return (
    <div className="feature-card">
      <span className="feature-icon">{icon}</span>
      <span className="feature-label">{label}</span>
    </div>
  );
}

export default AccountingSoftware;
