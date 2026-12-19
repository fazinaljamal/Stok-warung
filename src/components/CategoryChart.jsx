import { ArcElement, Chart as ChartJS, Legend, Tooltip } from 'chart.js'
import { Doughnut } from 'react-chartjs-2'

ChartJS.register(ArcElement, Tooltip, Legend)

const colors = ['#C2410C', '#C2410C', '#818CF8', '#93C5FD', '#57534E', '#C7D2FE']

export default function CategoryChart({ products }) {
  const counts = products.reduce((result, product) => {
    result[product.kategori] = (result[product.kategori] ?? 0) + 1
    return result
  }, {})
  const categories = Object.keys(counts)

  if (categories.length === 0) {
    return <p className="py-8 text-center text-sm text-[#747078]">Belum ada kategori produk.</p>
  }

  const data = {
    labels: categories,
    datasets: [{
      data: categories.map((category) => counts[category]),
      backgroundColor: categories.map((_, index) => colors[index % colors.length]),
      borderWidth: 3,
      borderColor: '#fff',
      hoverOffset: 4,
    }],
  }

  const options = {
    cutout: '68%',
    plugins: {
      legend: {
        position: 'bottom',
        labels: { usePointStyle: true, pointStyle: 'circle', boxWidth: 8, boxHeight: 8, padding: 16, color: '#78716C', font: { size: 11, weight: '600' } },
      },
      tooltip: {
        backgroundColor: '#242128',
        padding: 12,
        cornerRadius: 8,
      },
    },
  }

  return (
    <div className="relative mx-auto h-[230px] max-w-[310px]">
      <Doughnut data={data} options={options} />
      <div className="pointer-events-none absolute inset-0 grid place-content-center text-center">
        <span className="text-2xl font-bold tabular-nums text-[#242128]">{products.length}</span>
        <span className="text-xs text-[#747078]">produk</span>
      </div>
    </div>
  )
}
