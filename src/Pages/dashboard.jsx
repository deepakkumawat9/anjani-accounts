// import "bootstrap/dist/css/bootstrap.min.css";
// import Sidebar from "../Component/sidebar";
// import SummaryCard from "./summary.card";
// import Charts from "./charts";
// import Transactions from "./transactions";
// import Navbar from "../Component/navbar";

// const Dashboard = () => {

//   return (
//     <>
//       <Navbar />
//       <Sidebar />
//       <div className="dashboard-container">
//         <div className="dashboard-content">
//           <h2 className="dashboard-title">Hello, Users! Welcome Back</h2>

//           <div className="summary-grid">
//             <SummaryCard title="Revenue" amount="$30.4K" />
//             <SummaryCard title="Orders" amount="3.6K" />
//             <SummaryCard title="Avg. Order Value" amount="$423K" />
//             <Transactions />
//           </div>
//           <Charts />
//         </div>
//       </div>
//     </>
//   );
// };

// export default Dashboard;
import React from "react";
import "../App.css";
import "./style.css";
import Sidebar from "../Component/sidebar";
import Navbar from "../Component/navbar";
import { FaArrowUp, FaArrowDown } from "react-icons/fa";
import Charts from "../Component/Charts";
import DoughnutChart from "../Component/DoughnutChart";

const Dashboard = () => {
  return (
    <>
      <Navbar />
      <Sidebar />

      <div className="user-management-container">
        {/* Greeting Card */}
        <div className="greeting-card">
          <div className="greeting-text">
            <h2>Hello, Atishay! 👋</h2>
            <p>We're glad to see you again. Here's your latest business snapshot.</p>
          </div>
          <div className="greeting-image">
            <img src="banner.png" alt="Welcome Illustration" />
          </div>
        </div>

        <div className="summary-cards-modern">
          <div className="summary-card">
            <div className="card-icon positive"><FaArrowUp /></div>
            <div className="card-info">
              <p className="label">Total Revenue</p>
              <h3>₹ 8,50,000</h3>
              <p className="change positive">+10.2%</p>
            </div>
          </div>

          <div className="summary-card">
            <div className="card-icon negative"><FaArrowDown /></div>
            <div className="card-info">
              <p className="label">Net Expenses</p>
              <h3>₹ 4,00,000</h3>
              <p className="change negative">-3.0%</p>
            </div>
          </div>

          <div className="summary-card">
            <div className="card-icon profit"><FaArrowUp /></div>
            <div className="card-info">
              <p className="label">Net Profit</p>
              <h3>₹ 4,50,200</h3>
              <p className="change profit">+25.4%</p>
            </div>
          </div>
        </div>


        {/* Charts Section */}
        <div className="middle-section" style={{ display: "flex", gap: "2rem", marginTop: "2rem" }}>
          <div className="card chart-card" style={{ flex: 1 }}>
            <h4 style={{ marginBottom: "1rem" }}>Cash Flow</h4>
            <Charts />
          </div>

          <div className="card chart-card" style={{ flex: 1 }}>
            <h4 style={{ marginBottom: "1rem" }}>Expense Breakdown</h4>
            <DoughnutChart />
          </div>

        </div>

        {/* Transactions Table */}
        <div style={{ marginTop: "3rem" }}>
          <h4>Recent Transactions</h4>
          <table className="user-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Description</th>
                <th>Amount</th>
                <th>Type</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Apr 18</td>
                <td>Office Rent</td>
                <td>₹ 25,000</td>
                <td>Expense</td>
              </tr>
              <tr>
                <td>Apr 15</td>
                <td>Payment Received</td>
                <td>₹ 75,000</td>
                <td>Income</td>
              </tr>
              <tr>
                <td>Apr 12</td>
                <td>Stationery</td>
                <td>₹ 5,800</td>
                <td>Expense</td>
              </tr>
              <tr>
                <td>Apr 5</td>
                <td>Consulting Income</td>
                <td>₹ 40,000</td>
                <td>Income</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
