import React from "react";
import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend,
} from "chart.js";
import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

const data = {
    labels: ["Salaries", "Supplies", "Marketing", "Utilities"],
    datasets: [
        {
            data: [32000, 12000, 18000, 8000],
            backgroundColor: ["#4f46e5", "#facc15", "#10b981", "#f87171"],
            borderWidth: 0,
        },
    ],
};

const options = {
    responsive: true,
    maintainAspectRatio: false, // ✅ Required
    plugins: {
        legend: {
            position: "top",
        },
    },
};

const DoughnutChart = () => {
    return (
        <div style={{ height: "220px" }}> {/* ✅ force height */}
            <Doughnut data={data} options={options} />
        </div>
    );
};

export default DoughnutChart;
