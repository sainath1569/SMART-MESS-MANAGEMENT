import React from "react";
import {
  Calendar,
  Wallet,
  Vote,
  MessageSquare,
  BarChart3,
  Mail,
  Users,
  Award,
} from "lucide-react";
import "../Styles/LandingPage.css";

interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const SmartMessLanding: React.FC = () => {
  const features: Feature[] = [
    {
      icon: <Calendar size={28} />,
      title: "Advanced Food Booking",
      description:
        "Pre-book meals with daily menu visibility and guest booking options.",
    },
    {
      icon: <Wallet size={28} />,
      title: "Wallet-Based Payments",
      description:
        "Automated deductions with real-time wallet balance tracking.",
    },
    {
      icon: <Vote size={28} />,
      title: "Poll-Based Menu Planning",
      description:
        "Students vote for special menus with attendance-based weighting.",
    },
    {
      icon: <MessageSquare size={28} />,
      title: "Structured Feedback",
      description:
        "Collect meal-wise feedback to improve food quality and service.",
    },
    {
      icon: <BarChart3 size={28} />,
      title: "Analytics Dashboard",
      description:
        "Daily, weekly and monthly attendance analytics with charts.",
    },
    {
      icon: <Mail size={28} />,
      title: "Smart Alerts",
      description:
        "Automatic alerts to reduce food wastage and optimize planning.",
    },
    {
      icon: <Award size={28} />,
      title: "Reward System",
      description:
        "Attendance-based badges and poll influence privileges.",
    },
    {
      icon: <Users size={28} />,
      title: "Guest Booking",
      description:
        "Easy booking for parents and campus visitors.",
    },
  ];

  const objectives = [
    "Provide advanced food booking system",
    "Reduce food wastage",
    "Automate wallet-based payments",
    "Enable student participation in menu planning",
    "Collect structured feedback",
    "Provide analytical reports",
  ];

  const futureScope = [
    "AI-based food recommendations",
    "QR-based mess entry",
    "Push notifications",
    "Online payment gateway integration",
    "Multi-hostel support",
    "ML-based feedback analysis",
  ];

  return (
    <div className="page">

      {/* HEADER */}
      <header className="header">
        <div className="container header-content">
          <div>
            <h1>Smart Mess Management System</h1>
            <p>Department of Computer Science & Engineering</p>
          </div>
          <div className="text-right">
            <p className="bold">RGUKT R.K. Valley</p>
            <p>NAAC B+ Accredited</p>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="hero">
        <div className="container hero-content">
          <h2>Smart Mess Management System</h2>
          <p>
            Digitizing mess operations with booking, payments,
            analytics and intelligent decision making.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary">Request Demo</button>
            <button className="btn-outline">View Documentation</button>
          </div>
        </div>
      </section>

      {/* OBJECTIVES */}
      <section className="section">
        <div className="container">
          <h2>Objectives</h2>
          <ul className="list">
            {objectives.map((obj, index) => (
              <li key={index}>{obj}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* FEATURES */}
      <section className="section gray">
        <div className="container">
          <h2>Key Features</h2>
          <div className="grid">
            {features.map((feature, index) => (
              <div key={index} className="card">
                <div className="icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FUTURE SCOPE */}
      <section className="section">
        <div className="container">
          <h2>Future Scope</h2>
          <div className="grid-small">
            {futureScope.map((item, index) => (
              <div key={index} className="small-card">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer-content">
          <div>
            <h4>Smart Mess Management System</h4>
            <p>Department of CSE</p>
            <p>RGUKT R.K. Valley</p>
          </div>
          <div>
            <p>Email: cse@rguktrkv.ac.in</p>
            <p>Phone: +91-8562-222222</p>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default SmartMessLanding;