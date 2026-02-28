import React from "react";
import {
  Utensils,
  Users,
  BarChart3,
  MessageSquare,
  Vote,
  Wallet,
  Bell,
  Settings,
  Mail,
  Crown,
  CalendarDays,
} from "lucide-react";
import "../../Styles/AdminDashboard.css";
interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const AdminLanding: React.FC = () => {

  const features: Feature[] = [
    {
      icon: <Utensils size={28} />,
      title: "Menu Management",
      description: "Upload and manage daily food menus.",
    },
    {
      icon: <CalendarDays size={28} />,
      title: "Booking Overview",
      description: "Monitor daily meal bookings in real-time.",
    },
    {
      icon: <BarChart3 size={28} />,
      title: "Attendance Analytics",
      description: "View daily, weekly and monthly reports.",
    },
    {
      icon: <MessageSquare size={28} />,
      title: "Feedback Review",
      description: "Analyze student meal-wise feedback.",
    },
    {
      icon: <Vote size={28} />,
      title: "Poll Management",
      description: "Create and manage special menu polls.",
    },
    {
      icon: <Wallet size={28} />,
      title: "Wallet Management",
      description: "Deposit and monitor student wallet balances.",
    },
    {
      icon: <Crown size={28} />,
      title: "Membership Control",
      description: "Manage badges and voting privileges.",
    },
    {
      icon: <Mail size={28} />,
      title: "Email Alerts",
      description: "Receive alerts for low attendance days.",
    },
  ];

  return (
    <div className="admin-dashboard">

      {/* MAIN CONTENT */}
      <div className="admin-main">

        {/* HEADER */}
        <header className="admin-header">
          <h1>Admin Dashboard</h1>
          <p>Smart Mess Management System</p>
        </header>

        {/* STATS OVERVIEW */}
        <section className="stats-section">
          <div className="stat-card">
            <Users size={22} />
            <h3>420</h3>
            <p>Total Students</p>
          </div>

          <div className="stat-card">
            <Utensils size={22} />
            <h3>310</h3>
            <p>Today's Bookings</p>
          </div>

          <div className="stat-card">
            <BarChart3 size={22} />
            <h3>74%</h3>
            <p>Attendance Rate</p>
          </div>

          <div className="stat-card">
            <Wallet size={22} />
            <h3>₹2,40,000</h3>
            <p>Total Wallet Balance</p>
          </div>
        </section>

        {/* QUICK ACTIONS */}
        <section className="admin-section">
          <h2>Admin Controls</h2>
          <div className="admin-grid">
            {features.map((feature, index) => (
              <div key={index} className="admin-card">
                <div className="icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* SPECIAL MENU ALERT */}
        <section className="admin-section gray">
          <h2>Upcoming Festival Menu</h2>
          <div className="admin-card">
            <h3>Ugadi Special Menu Poll Active</h3>
            <p>Voting Ends: 10:00 PM Today</p>
            <button className="btn-primary">View Poll Results</button>
          </div>
        </section>

      </div>

      {/* RIGHT SIDEBAR */}
      <aside className="admin-sidebar">

        <div className="profile-card">
          <img
            src="https://via.placeholder.com/90"
            alt="Admin"
            className="profile-img"
          />
          <h3>Mess Administrator</h3>
          <p>RGUKT R.K Valley</p>
        </div>

        <div className="info-card">
          <Bell size={20} />
          <p>Notifications</p>
          <small>Low booking alert for Thursday Dinner</small>
        </div>

        <div className="info-card clickable">
          <Settings size={20} />
          <p>System Settings</p>
        </div>

      </aside>
    </div>
  );
};

export default AdminLanding;