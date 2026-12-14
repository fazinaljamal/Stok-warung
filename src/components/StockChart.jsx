import { BarElement, CategoryScale, Chart as ChartJS, Legend, LinearScale, Tooltip } from 'chart.js'
import { Bar } from 'react-chartjs-2'

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend)

export default function StockChart({ products }) {
  const data = {
    labels: products.map((product) => product.nama),
    datasets: [
      {
        label: 'Stok tersedia',
        data: products.map((product) => product.stok),
        backgroundColor: '#4F46E5',
        borderRadius: 5,
        maxBarThickness: 38,
      },
      {
        label: 'Batas minimum',
        data: products.map((product) => product.batasMinimum),
        backgroundColor: '#BCC5DA',
        borderRadius: 5,
        maxBarThickness: 38,
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: 'index',
      intersect: false,
    },
    plugins: {
      legend: {
        position: 'bottom',
        labels: { usePointStyle: true, pointStyle: 'circle', boxWidth: 8, boxHeight: 8, padding: 20, color: '#65718A', font: { size: 11, weight: '600' } },
      },
      tooltip: {
        backgroundColor: '#172033',
        padding: 14,
        cornerRadius: 10,
        titleFont: { size: 12, weight: '700' },
        bodyFont: { size: 11 },
        boxPadding: 5,
        usePointStyle: true,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        border: { display: false },
        grid: { color: '#EDF0F6' },
        ticks: { precision: 0, color: '#7C869C', padding: 8 },
      },
      x: {
        border: { display: false },
        grid: { display: false },
        ticks: { maxRotation: 35, minRotation: 35, font: { size: 10 }, color: '#7c8781' },
      },
    },
  }

  return <div className="h-[320px]"><Bar data={data} options={options} /></div>
}
