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
        backgroundColor: '#147D68',
        borderRadius: 5,
        maxBarThickness: 38,
      },
      {
        label: 'Batas minimum',
        data: products.map((product) => product.batasMinimum),
        backgroundColor: '#C4CDC8',
        borderRadius: 5,
        maxBarThickness: 38,
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: { usePointStyle: true, pointStyle: 'circle', boxWidth: 8, boxHeight: 8, padding: 20, color: '#64716b' },
      },
      tooltip: {
        backgroundColor: '#17211f',
        padding: 12,
        cornerRadius: 8,
        titleFont: { weight: '600' },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        border: { display: false },
        grid: { color: '#edf0ed' },
        ticks: { precision: 0, color: '#7c8781', padding: 8 },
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
