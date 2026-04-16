import React, { useMemo } from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function UtilizationPie({ rows }) {
  const { labels, values } = useMemo(() => {
    if (!rows || rows.length === 0) {
      return { labels: ["No Data"], values: [1] };
    }

    // find most used room by utilization %
    const sorted = [...rows].sort((a, b) => b.utilization - a.utilization);
    const top = sorted[0];
    const othersSum = sorted.slice(1).reduce((sum, r) => sum + r.utilization, 0);

    // If only one room exists, show 100% single slice
    if (sorted.length === 1) {
      return {
        labels: [top.spaceName],
        values: [top.utilization || 1]
      };
    }

    return {
      labels: [`Most Used: ${top.spaceName}`, "Others"],
      values: [top.utilization, othersSum]
    };
  }, [rows]);

  const data = {
    labels,
    datasets: [
      {
        data: values,
        backgroundColor: ["#111111", "#cfd4da"],
        borderWidth: 0
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: "bottom" }
    }
  };

  return (
    <div style={{ height: "280px" }}>
      <Pie data={data} options={options} />
    </div>
  );
}
