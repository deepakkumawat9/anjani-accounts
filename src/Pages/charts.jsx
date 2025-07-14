import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
// import "./Charts.css"; // Ensure to create and include a Charts.css file

const data = [
  { name: "Aug 1", sales: 4000, purchases: 2400 },
  { name: "Aug 2", sales: 3000, purchases: 1398 },
  { name: "Aug 3", sales: 2000, purchases: 9800 },
  { name: "Aug 4", sales: 2780, purchases: 3908 },
  { name: "Aug 5", sales: 1890, purchases: 4800 },
  { name: "Aug 6", sales: 2390, purchases: 3800 },
];

const Charts = () => {
  return (
    <div className="charts-container">
      <div className="chart-card">
        <h3 className="chart-title">Sales & Purchases</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 10 }}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="sales" stroke="#3b82f6" strokeWidth={2} dot={{ r: 4 }} />
            <Line type="monotone" dataKey="purchases" stroke="#ef4444" strokeWidth={2} dot={{ r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Charts;
