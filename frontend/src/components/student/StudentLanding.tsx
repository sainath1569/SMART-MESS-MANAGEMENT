import React from "react";
import {
  Calendar,
  Wallet,
  Vote,
  MessageSquare,
  BarChart3,
  Award,
  Users,
  Utensils,
  Clock,
  History,
} from "lucide-react";
import "../../Styles/LandingPage.css";
interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const StudentLanding: React.FC = () => {

  const features: Feature[] = [
    {
      icon: <Utensils size={28} />,
      title: "Today's Menu",
      description:
        "View daily menu for Tiffin, Meals, Snacks and Dinner.",
    },
    {
      icon: <Calendar size={28} />,
      title: "Book Tomorrow's Food",
      description:
        "Advance booking system to reserve meals before deadline.",
    },
    {
      icon: <Wallet size={28} />,
      title: "Wallet Balance",
      description:
        "Check wallet balance and automatic payment deductions.",
    },
    {
      icon: <History size={28} />,
      title: "Booking History",
      description:
        "View your previous meal bookings and transactions.",
    },
    {
      icon: <Vote size={28} />,
      title: "Vote for Special Menu",
      description:
        "Participate in festival and special day menu voting.",
    },
    {
      icon: <MessageSquare size={28} />,
      title: "Give Feedback",
      description:
        "Provide meal-wise feedback to improve food quality.",
    },
    {
      icon: <Users size={28} />,
      title: "Guest Booking",
      description:
        "Book food for parents or visitors easily.",
    },
    {
      icon: <Award size={28} />,
      title: "Your Badges",
      description:
        "Track attendance badges and voting privileges.",
    },
  ];

  return (
    <div className="page">

      {/* HEADER */}
      <header className="header">
        <div className="container header-content">
          <div>
            <h1>Welcome, Student 👋</h1>
            <p>Smart Mess Management System</p>
          </div>
          <div className="text-right">
            <p className="bold">Wallet Balance: ₹1200</p>
            <p>Attendance Badge: Silver 🥈</p>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="hero">
        <div className="container hero-content">
          <h2>Book Your Meals Easily</h2>
          <p>
            Manage bookings, vote for menus, track wallet, and give feedback — all in one place.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary">Book Now</button>
            <button className="btn-outline">View Menu</button>
          </div>
        </div>
      </section>

      {/* QUICK ACTIONS */}
      <section className="section">
        <div className="container">
          <h2>Quick Actions</h2>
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

      {/* UPCOMING SPECIAL MENU */}
      <section className="section gray">
        <div className="container">
          <h2>Upcoming Special Menu 🎉</h2>
          <div className="card">
            <h3>Festival Special - Ugadi Special Meals</h3>
            <p>Vote before: 10:00 PM Today</p>
            <button className="btn-primary">Vote Now</button>
          </div>
        </div>
      </section>

      {/* FEEDBACK REMINDER */}
      <section className="section">
        <div className="container">
          <h2>Feedback Reminder</h2>
          <div className="card">
            <p>You didn’t book Dinner yesterday. Tell us why!</p>
            <button className="btn-outline">Give Feedback</button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer-content">
          <div>
            <h4>Smart Mess Management System</h4>
            <p>Student Portal</p>
          </div>
          <div>
            <p>Need Help? Contact Mess Admin</p>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default StudentLanding;