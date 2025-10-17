import { Info } from "lucide-react"

interface Metric {
  label: string
  value: number
}

interface MetricsPanelProps {
  metrics: Metric[]
}

export default function MetricsPanel({ metrics }: MetricsPanelProps) {
  return (
    <div className="space-y-6">
      {metrics.map((metric, index) => (
        <div key={index} className="bg-white rounded-lg px-6 py-2">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-gray-600 text-sm">{metric.label}</h4>
            <Info size={16} className="text-gray-400 cursor-pointer" />
          </div>
          <div className="text-2xl font-bold">
            USD {metric.value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
        </div>
      ))}
    </div>
  )
}
