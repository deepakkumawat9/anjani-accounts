import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col, Card } from "react-bootstrap";
import Sidebar from "../Component/sidebar";
import SummaryCard from "./summary.card";
import Charts from "./charts";
import Transactions from "./transactions";

const Dashboard = () => {
  const services = [
    { title: "Backup and Recovery", icon: "🔄" },
    { title: "Cloud Managed Services", icon: "☁️" },
    { title: "IT Security & Compliance", icon: "🛡️" },
    { title: "Software Development", icon: "💻" },
    { title: "Managed IT Services", icon: "✅" },
    { title: "IT Consultancy", icon: "👍" },
  ];
  return (
    <>
      <div>
        <Sidebar />
      </div>
      <div className="flex">
        <div className="flex-1 p-6 bg-gray-100">
          <h2 className="text-xl font-semibold">Hello, Users! Welcome Back</h2>
          <div className="grid grid-cols-3 gap-6 mt-4">
            <SummaryCard title="Revenue" amount="$30.4K" />
            <SummaryCard title="Orders" amount="3.6K" />
            <SummaryCard title="Avg. Order Value" amount="$423K" />
          </div>
          <Charts />
          <Transactions />
        </div>
      </div>
      <div className="flex">
        <div className="flex-1 p-6 bg-gray-100">
          <h2 className="text-xl font-semibold">Hello, Users! Welcome Back</h2>
          <div className="grid grid-cols-3 gap-6 mt-4">
            <SummaryCard title="Revenue" amount="$30.4K" />
            <SummaryCard title="Orders" amount="3.6K" />
            <SummaryCard title="Avg. Order Value" amount="$423K" />
          </div>
          <Charts />
          <Transactions />
        </div>
      </div>
      <div className="dashboard-container"></div>
      <div className="dashboard-card">
        <Container>
          <Row className="mt-4">
            {services.map((service, index) => (
              <Col md={4} className="mb-4" key={index}>
                <Card className="p-3 shadow-sm">
                  <Card.Body>
                    <h1>{service.icon}</h1>
                    <Card.Title>{service.title}</Card.Title>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </div>
      <div>
        <Container>
          <Row>
            <Col>
              <Card.Body>
                <img
                  className="dashboard-first-img"
                  src="/Accounting-Software-Features (1).jpg"
                  alt="account"
                />
                <img
                  className="dashboard-second-img"
                  src="/Accounting-Software-Features (1).jpg"
                  alt="account"
                />
              </Card.Body>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
};

export default Dashboard;
