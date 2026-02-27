import { useRef, useEffect } from 'react'
import * as echarts from 'echarts/core'
import { GaugeChart } from 'echarts/charts'
import { CanvasRenderer } from 'echarts/renderers'

echarts.use([GaugeChart, CanvasRenderer])

// colorIntervals: array of [percentage (0-1), color] pairs, e.g.
//   [[0.425, '#5470c6'], [0.70, '#91cc75'], [1.0, '#ee6666']]
export default function Gauge({ title, value, min, max, colorIntervals, unit }) {
  const containerRef = useRef(null)
  const chartRef = useRef(null)

  useEffect(() => {
    const chart = echarts.init(containerRef.current, null, { renderer: 'canvas' })
    chartRef.current = chart
    return () => {
      chart.dispose()
      chartRef.current = null
    }
  }, [])

  useEffect(() => {
    if (!chartRef.current) return
    chartRef.current.setOption({
      series: [
        {
          type: 'gauge',
          min,
          max,
          axisLine: {
            lineStyle: {
              width: 15,
              color: colorIntervals,
            },
          },
          pointer: { itemStyle: { color: 'auto' } },
          axisTick: { distance: -15, length: 6, lineStyle: { color: '#fff', width: 1 } },
          splitLine: { distance: -15, length: 12, lineStyle: { color: '#fff', width: 2 } },
          axisLabel: { color: 'inherit', distance: 20, fontSize: 11 },
          detail: {
            valueAnimation: true,
            formatter: `{value} ${unit}`,
            color: 'inherit',
            fontSize: 14,
          },
          title: { fontSize: 13, offsetCenter: [0, '70%'] },
          data: [{ value: Math.max(min, Math.min(max, value)), name: title }],
        },
      ],
    })
  }, [value, min, max, colorIntervals, unit, title])

  return <div ref={containerRef} style={{ width: '200px', height: '200px' }} />
}
