import "bootstrap/dist/css/bootstrap.min.css";
import Sidebar from "../Component/sidebar";
import SummaryCard from "./summary.card";
import Charts from "./charts";
import Transactions from "./transactions";
import Navbar from "../Component/navbar";

const Dashboard = () => {

  return (
    <>
      <Navbar />
      <Sidebar />
      <div className="dashboard-container">
        <div className="dashboard-content">
          <h2 className="dashboard-title">Hello, Users! Welcome Back</h2>

          <div className="summary-grid">
            <SummaryCard title="Revenue" amount="$30.4K" />
            <SummaryCard title="Orders" amount="3.6K" />
            <SummaryCard title="Avg. Order Value" amount="$423K" />
            <Transactions />
          </div>
          <Charts />
        </div>
      </div>
    </>
  );
};

export default Dashboard;
