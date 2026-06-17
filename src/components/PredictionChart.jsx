import React, { useState, useEffect } from 'react'

const PredictionChart = ({ title = "Demand Trend (OpenRouter AI)", history = [] }) => {
  const [chartData, setChartData] = useState([])
  const [metrics, setMetrics] = useState({ avg: 0, confidence: 0, growth: 0 })

  useEffect(() => {
    if (!history || history.length === 0) {
      setChartData([])
      return
    }

    // 1. Process History: Fill missing dates
    const formatDate = (date) => {
      const d = new Date(date)
      const year = d.getFullYear()
      const month = String(d.getMonth() + 1).padStart(2, '0')
      const day = String(d.getDate()).padStart(2, '0')
      return `${year}-${month}-${day}`
    }

    const today = new Date()
    const dataMap = new Map()
    history.forEach(h => {
      dataMap.set(h.date, h.count)
    })

    const processedData = []
    // Look back 30 days instead of 14 for more robustness
    const windowSize = 30
    for (let i = windowSize - 1; i >= 0; i--) {
      const d = new Date()
      d.setDate(today.getDate() - i)
      const dateStr = formatDate(d)
      processedData.push({
        date: dateStr,
        x: windowSize - i,
        y: dataMap.get(dateStr) || 0,
        type: 'actual'
      })
    }

    // 2. Calculate Linear Regression
    const n = processedData.length
    let m = 0, b = 0, r2 = 0
    
    if (n >= 2) {
      let sumX = 0, sumY = 0, sumXY = 0, sumX2 = 0
      processedData.forEach(p => {
        sumX += p.x
        sumY += p.y
        sumXY += p.x * p.y
        sumX2 += p.x * p.x
      })
      
      const denominator = (n * sumX2 - sumX * sumX)
      if (denominator !== 0) {
        m = (n * sumXY - sumX * sumY) / denominator
        b = (sumY - m * sumX) / n
        
        // Calculate R2
        const meanY = sumY / n
        const ssRes = processedData.reduce((acc, p) => acc + Math.pow(p.y - (m * p.x + b), 2), 0)
        const ssTot = processedData.reduce((acc, p) => acc + Math.pow(p.y - meanY, 2), 0)
        r2 = ssTot === 0 ? 1 : 1 - (ssRes / ssTot)
      }
    }

    // 3. Generate Chart Data (Past 7 days + Next 3 days)
    const displayData = []
    
    // Last 7 days actuals
    for (let i = 6; i >= 0; i--) {
      const d = new Date()
      d.setDate(today.getDate() - i)
      const dateStr = formatDate(d)
      const actual = dataMap.get(dateStr) || 0
      const x = windowSize - i
      const trend = Math.max(0, m * x + b)
      
      displayData.push({
        label: d.toLocaleDateString('en-US', { weekday: 'short' }),
        date: dateStr,
        demand: actual,
        predicted: trend, 
        isFuture: false
      })
    }

    // Next 3 days prediction
    for (let i = 1; i <= 3; i++) {
      const d = new Date()
      d.setDate(today.getDate() + i)
      const dateStr = formatDate(d)
      const x = windowSize + i
      const pred = Math.max(0, m * x + b)
      
      displayData.push({
        label: d.toLocaleDateString('en-US', { weekday: 'short' }),
        date: dateStr,
        demand: 0,
        predicted: pred,
        isFuture: true
      })
    }

    setChartData(displayData)
    
    // Calculate metrics
    const totalActual = processedData.reduce((s, i) => s + i.y, 0)
    const avg = totalActual / n
    // Growth: Slope m represents daily growth
    // If avg is 0, growth is 0
    const growth = avg > 0 ? (m * 7) / avg : 0 // approx weekly growth rate relative to avg

    setMetrics({
      avg: Math.round(avg * 10) / 10,
      confidence: Math.round(Math.max(0, Math.min(1, r2)) * 100),
      growth: Math.round(growth * 100)
    })

  }, [history])

  const maxValue = Math.max(1, ...chartData.map(d => Math.max(d.demand, d.predicted)))

  const getBarHeight = (value) => {
    return Math.min(100, (value / maxValue) * 100)
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        <p className="text-sm text-gray-600 mt-1">AI-powered trend analysis based on borrowing history</p>
      </div>

      {chartData.length === 0 ? (
        <div className="h-64 flex items-center justify-center text-gray-400">
          No sufficient data for prediction
        </div>
      ) : (
        <>
          {/* Chart */}
          <div className="relative h-64 mb-4 border-b border-gray-100">
            <div className="absolute inset-0 flex items-end justify-between gap-2 px-2">
              {chartData.map((item, index) => (
                <div key={index} className="flex-1 flex flex-col items-center group">
                  <div className="w-full flex flex-col items-center justify-end h-full relative">
                    
                    {/* Tooltip */}
                    <div className="opacity-0 group-hover:opacity-100 absolute bottom-full mb-2 bg-gray-800 text-white text-xs rounded py-1 px-2 z-10 whitespace-nowrap">
                      {item.isFuture ? 'Forecast: ' : 'Actual: '}{item.isFuture ? item.predicted.toFixed(1) : item.demand}
                      <br/>
                      Trend: {item.predicted.toFixed(1)}
                    </div>

                    {/* Bars */}
                    <div className="w-full flex items-end justify-center gap-1 h-full">
                      {!item.isFuture && (
                        <div
                          className="w-1/2 bg-blue-600 rounded-t-sm transition-all duration-500 hover:bg-blue-700"
                          style={{ height: `${getBarHeight(item.demand)}%` }}
                        ></div>
                      )}
                      <div
                        className={`w-1/2 rounded-t-sm transition-all duration-500 ${item.isFuture ? 'bg-purple-400 hover:bg-purple-500' : 'bg-gray-300 opacity-50'}`}
                        style={{ height: `${getBarHeight(item.predicted)}%` }}
                      ></div>
                    </div>
                  </div>
                  <div className={`text-xs mt-2 text-center ${item.isFuture ? 'text-purple-600 font-medium' : 'text-gray-600'}`}>
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Legend */}
          <div className="flex justify-center gap-6 mb-4">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-blue-600 rounded-sm mr-2"></div>
              <span className="text-sm text-gray-700">Actual</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-purple-400 rounded-sm mr-2"></div>
              <span className="text-sm text-gray-700">Forecast</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-gray-300 rounded-sm mr-2"></div>
              <span className="text-sm text-gray-700">Trend Line</span>
            </div>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-200">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">
                {metrics.avg}
              </div>
              <div className="text-sm text-gray-600">Daily Avg (Last 14d)</div>
            </div>
            <div className="text-center">
              <div className={`text-2xl font-bold ${metrics.confidence > 70 ? 'text-green-600' : 'text-yellow-600'}`}>
                {metrics.confidence}%
              </div>
              <div className="text-sm text-gray-600">Model Confidence (R²)</div>
            </div>
            <div className="text-center">
              <div className={`text-2xl font-bold ${metrics.growth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {metrics.growth >= 0 ? '+' : ''}{metrics.growth}%
              </div>
              <div className="text-sm text-gray-600">Weekly Growth Trend</div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default PredictionChart
