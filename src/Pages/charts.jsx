import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Aug 1", sales: 4000, purchases: 2400 },
  { name: "Aug 2", sales: 3000, purchases: 1398 },
  { name: "Aug 3", sales: 2000, purchases: 9800 },
];

const Charts = () => {
  return (
    <div className="bg-white p-4 rounded-xl shadow mt-6">
      <h3 className="text-lg font-semibold">Sales & Purchases</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="sales" stroke="#3b82f6" />
          <Line type="monotone" dataKey="purchases" stroke="#ef4444" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Charts;
