import React from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

// Register ChartJS components
ChartJS.register(ArcElement, Tooltip, Legend);

const TokenomicsChart = () => {
  // Data structure matching your screenshot
  const chartData = {
    labels: [
      "Pre-Sale + Airdrop",
      "Initial Locked Liquidity",
      "Team and Founders",
      "OTC Supply for Sales",
      "Marketing",
      "Staking Rewards",
      "Company Reserves",
      "App Rewards",
    ],
    datasets: [
      {
        data: [10, 12, 6, 4, 20, 18, 14, 16],
        backgroundColor: [
          "#FFADAD", // Red
          "#FFD6A5", // Teal
          "#FDFFB6", // Blue
          "#CAFFBF", // Purple
          "#9BF6FF", // Salmon
          "#A0C4FF", // Mint
          "#BDB2FF", // Rose
          "#FFC6FF", // Light Green
        ],
        borderColor: "#ffffff",
        borderWidth: 0,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false, // Hide the legend completely
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            return `${context.label}: ${context.raw}%`;
          },
        },
        displayColors: true, // Show color boxes in tooltip
        backgroundColor: 'rgba(0,0,0,0.8)',
        titleFont: {
          size: 14,
          weight: 'bold'
        },
        bodyFont: {
          size: 12
        },
        padding: 12,
        cornerRadius: 8
      },
    },
    cutout: "0%", // Set to 0% for pure pie chart (no donut hole)
  };

  return <Pie data={chartData} options={chartOptions} />;
};

export default TokenomicsChart;