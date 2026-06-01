import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Tooltip,
    Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

type Props = {
    data: {
        name: string;
        stock: number;
        minStock: number;
    }[];
};

export default function LowStockChart({ data }: Props) {

    const chartData = {
        labels: data.map((x) => x.name),
        datasets: [
            {
                label: "Stock actual",
                data: data.map((x) => x.stock),
                backgroundColor: data.map((x) =>
                    x.stock <= x.minStock
                        ? "rgba(239, 68, 68, 0.8)"
                        : "#33D970" 
                ),
                borderRadius: 8,
            },
        ],
    };

    const options = {
        indexAxis: "y" as const,
        responsive: true,
        plugins: {
            legend: {
                display: false,
            },
        },
        scales: {
            x: {
                beginAtZero: true,
            },
        },
    };

    return <Bar data={chartData} options={options} />;
}