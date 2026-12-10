import React, { useRef, useEffect } from "react";
import { Chart } from "chart.js";

const ChartComponent = ({ type, data, options }) => {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    if (chartRef.current) {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
      chartInstance.current = new Chart(chartRef.current, {
        type,
        data,
        options,
      });
    }
    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, [type, data, options]);

  return (
    <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 h-full flex items-center justify-center">
      <canvas ref={chartRef}></canvas>
    </div>
  );
};

export default ChartComponent;
