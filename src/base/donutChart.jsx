import React from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const MultiColorDonutChart = () => {
  // Custom plugin for rounded corners
  const roundedCornersPlugin = {
    id: 'roundedCorners',
    beforeDraw(chart) {
      const { ctx, chartArea: { left, top, right, bottom } } = chart;
      const centerX = (left + right) / 2;
      const centerY = (top + bottom) / 2;
      const outerRadius = (right - left) / 2;
      const innerRadius = outerRadius * 0.85; // Matches 85% cutout
      const cornerRadius = 0; // Adjust this value for corner rounding amount

      const meta = chart.getDatasetMeta(0);
      meta.data.forEach((arc) => {
        const startAngle = arc.startAngle;
        const endAngle = arc.endAngle;
        const color = arc.options.backgroundColor;

        ctx.save();
        ctx.beginPath();
        
        // Outer arc (skip corner radius length)
        ctx.arc(centerX, centerY, outerRadius - cornerRadius, startAngle, endAngle, false);
        
        // Outer corner rounding
        const endX = centerX + Math.cos(endAngle) * (outerRadius - cornerRadius);
        const endY = centerY + Math.sin(endAngle) * (outerRadius - cornerRadius);
        ctx.arc(endX, endY, cornerRadius, endAngle, endAngle + Math.PI / 2, false);
        
        // Inner arc (reverse direction, skip corner radius length)
        ctx.arc(centerX, centerY, innerRadius + cornerRadius, endAngle, startAngle, true);
        
        // Inner corner rounding
        const startX = centerX + Math.cos(startAngle) * (innerRadius + cornerRadius);
        const startY = centerY + Math.sin(startAngle) * (innerRadius + cornerRadius);
        ctx.arc(startX, startY, cornerRadius, startAngle + Math.PI, startAngle + Math.PI * 1.5, false);
        
        ctx.closePath();
        ctx.fillStyle = color;
        ctx.fill();
        ctx.restore();
      });
    }
  };

  const chartData = {
    labels: ["BTC Reserve", "Price Bonus", "Current Price", "Next Price"],
    datasets: [
      {
        data: [15, 20, 60, 5],
        backgroundColor: [
          "#2ED56A", // Green
          "#3B4ADB", // Blue
          "#F06823", // Orange
          "#E84142", // Red
        ],
        borderColor: "transparent",
        borderWidth: 0,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: (context) => `${context.label}: ${context.raw}%`,
        },
      },
    },
    cutout: "85%",
    rotation: 0,
    circumference: 360,
  };
  return (
    <div style={{
      width: "128px",
      height: "128px",
      position: "relative",
    }}>
      <Pie 
        data={chartData} 
        options={chartOptions} 
        plugins={[roundedCornersPlugin]} 
      />
    </div>
  );
};

export default MultiColorDonutChart;