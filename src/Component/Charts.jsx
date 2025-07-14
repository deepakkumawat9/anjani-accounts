import React from "react";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Tooltip,
    Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

const data = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
        {
            label: "Cash Flow",
            data: [40000, 55000, 30000, 65000, 75000, 60000],
            fill: true,
            backgroundColor: "rgba(79, 70, 229, 0.2)",
            borderColor: "#4f46e5",
            tension: 0.4,
        },
    ],
};

const options = {
    responsive: true,
    maintainAspectRatio: false, // ✅ Required for custom height to apply
    plugins: {
        legend: { display: false },
    },
};

const Charts = () => {
    return (
        <div style={{ height: "220px" }}> {/* ✅ force height */}
            <Line data={data} options={options} />
        </div>
    );
};

export default Charts;
