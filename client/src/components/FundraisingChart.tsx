import { useEffect, useRef } from "react";
import { Chart, ChartConfiguration, DoughnutController, ArcElement, Tooltip, Legend } from "chart.js";
import { FUNDRAISING_GOAL, CURRENT_RAISED } from "@/lib/constants";

Chart.register(DoughnutController, ArcElement, Tooltip, Legend);

export default function FundraisingChart() {
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInstance = useRef<Chart | null>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    const ctx = chartRef.current.getContext("2d");
    if (!ctx) return;

    // Destroy existing chart if it exists
    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    const remaining = FUNDRAISING_GOAL - CURRENT_RAISED;

    const config: ChartConfiguration = {
      type: "doughnut",
      data: {
        labels: ["Raised", "Remaining"],
        datasets: [
          {
            data: [CURRENT_RAISED, remaining],
            backgroundColor: ["#C9A047", "#E5E5E5"],
            borderWidth: 0,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: "bottom",
            labels: {
              padding: 20,
              font: {
                size: 14,
              },
            },
          },
          tooltip: {
            callbacks: {
              label: (context) => {
                const value = context.parsed;
                return `${context.label}: $${value.toLocaleString()}`;
              },
            },
          },
        },
      },
    };

    chartInstance.current = new Chart(ctx, config);

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, []);

  return (
    <div className="w-full max-w-sm mx-auto h-96">
      <canvas ref={chartRef} />
    </div>
  );
}
