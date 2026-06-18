"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { Droplets, AlertTriangle, CheckCircle, TrendingUp, RefreshCw, Thermometer } from "lucide-react"

interface WaterQualityData {
  location: string
  ph: number
  turbidity: number
  temperature: number
  bacteria: number
  chlorine: number
  timestamp: string
  status: "safe" | "warning" | "danger"
}

interface QualityPrediction {
  risk_level: "low" | "medium" | "high"
  diseases: string[]
  recommendations: string[]
  confidence: number
}

export function WaterQualityMonitor() {
  const [waterData, setWaterData] = useState<WaterQualityData[]>([])
  const [selectedLocation, setSelectedLocation] = useState<string>("")
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [prediction, setPrediction] = useState<QualityPrediction | null>(null)

  // Simulate real-time water quality data
  useEffect(() => {
    const generateWaterData = (): WaterQualityData[] => {
      const locations = ["Village Well A", "Community Pond B", "River Source C", "Borewell D", "Treatment Plant E"]
      return locations.map((location) => {
        const ph = 6.5 + Math.random() * 2 // 6.5-8.5
        const turbidity = Math.random() * 10 // 0-10 NTU
        const temperature = 20 + Math.random() * 15 // 20-35°C
        const bacteria = Math.random() * 1000 // 0-1000 CFU/ml
        const chlorine = Math.random() * 2 // 0-2 mg/L

        let status: "safe" | "warning" | "danger" = "safe"
        if (ph < 6.5 || ph > 8.5 || turbidity > 5 || bacteria > 100) {
          status = turbidity > 8 || bacteria > 500 ? "danger" : "warning"
        }

        return {
          location,
          ph: Math.round(ph * 10) / 10,
          turbidity: Math.round(turbidity * 10) / 10,
          temperature: Math.round(temperature * 10) / 10,
          bacteria: Math.round(bacteria),
          chlorine: Math.round(chlorine * 100) / 100,
          timestamp: new Date().toLocaleTimeString(),
          status,
        }
      })
    }

    setWaterData(generateWaterData())
    const interval = setInterval(() => {
      setWaterData(generateWaterData())
    }, 10000) // Update every 10 seconds

    return () => clearInterval(interval)
  }, [])

  const analyzeWaterQuality = async (data: WaterQualityData) => {
    setIsAnalyzing(true)
    setSelectedLocation(data.location)

    await new Promise((resolve) => setTimeout(resolve, 1500))

    // AI-based risk assessment
    let risk_level: "low" | "medium" | "high" = "low"
    const diseases: string[] = []
    const recommendations: string[] = []
    let confidence = 0

    // Risk assessment logic
    if (data.ph < 6.5 || data.ph > 8.5) {
      risk_level = "medium"
      diseases.push("Gastrointestinal irritation")
      recommendations.push("Adjust pH levels using appropriate treatment")
    }

    if (data.turbidity > 5) {
      risk_level = data.turbidity > 8 ? "high" : "medium"
      diseases.push("Cholera", "Typhoid", "Hepatitis A")
      recommendations.push("Install filtration system", "Boil water before consumption")
    }

    if (data.bacteria > 100) {
      risk_level = data.bacteria > 500 ? "high" : "medium"
      diseases.push("E. coli infection", "Gastroenteritis", "Dysentery")
      recommendations.push("Disinfect water source", "Use chlorination treatment")
    }

    if (data.chlorine < 0.2) {
      recommendations.push("Increase chlorine levels for disinfection")
    }

    if (data.temperature > 30) {
      recommendations.push("Monitor for algae growth", "Provide shade for water storage")
    }

    // Default safe recommendations
    if (risk_level === "low") {
      recommendations.push("Continue regular monitoring", "Maintain current treatment protocols")
    }

    confidence = risk_level === "high" ? 90 : risk_level === "medium" ? 75 : 85

    setPrediction({
      risk_level,
      diseases: diseases.length > 0 ? diseases : ["No immediate disease risk detected"],
      recommendations,
      confidence,
    })
    setIsAnalyzing(false)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "safe":
        return "bg-green-500"
      case "warning":
        return "bg-yellow-500"
      case "danger":
        return "bg-red-500"
      default:
        return "bg-gray-500"
    }
  }

  const getParameterStatus = (value: number, min: number, max: number) => {
    if (value < min || value > max) return "danger"
    if (value < min * 1.1 || value > max * 0.9) return "warning"
    return "safe"
  }

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-br from-white to-teal-50 border-teal-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-teal-800">
            <Droplets className="w-5 h-5" />
            Real-Time Water Quality Monitoring
          </CardTitle>
          <CardDescription>
            IoT sensor data from community water sources with AI-powered risk assessment
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
            {waterData.map((data, index) => (
              <Card key={index} className="bg-white border-2 hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{data.location}</CardTitle>
                    <Badge className={`${getStatusColor(data.status)} text-white`}>{data.status.toUpperCase()}</Badge>
                  </div>
                  <CardDescription>Last updated: {data.timestamp}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">pH Level</span>
                      <span
                        className={`font-medium ${getParameterStatus(data.ph, 6.5, 8.5) === "safe" ? "text-green-600" : "text-red-600"}`}
                      >
                        {data.ph}
                      </span>
                    </div>
                    <Progress value={(data.ph / 14) * 100} className="h-2" />
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Turbidity (NTU)</span>
                      <span className={`font-medium ${data.turbidity > 5 ? "text-red-600" : "text-green-600"}`}>
                        {data.turbidity}
                      </span>
                    </div>
                    <Progress value={(data.turbidity / 10) * 100} className="h-2" />
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Bacteria (CFU/ml)</span>
                      <span className={`font-medium ${data.bacteria > 100 ? "text-red-600" : "text-green-600"}`}>
                        {data.bacteria}
                      </span>
                    </div>
                    <Progress value={(data.bacteria / 1000) * 100} className="h-2" />
                  </div>

                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <Thermometer className="w-4 h-4" />
                      {data.temperature}°C
                    </div>
                    <div>Cl₂: {data.chlorine}mg/L</div>
                  </div>

                  <Button
                    onClick={() => analyzeWaterQuality(data)}
                    disabled={isAnalyzing}
                    className="w-full bg-gradient-to-r from-teal-500 to-blue-500 hover:from-teal-600 hover:to-blue-600"
                    size="sm"
                  >
                    {isAnalyzing && selectedLocation === data.location ? (
                      <>
                        <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <TrendingUp className="w-4 h-4 mr-2" />
                        AI Analysis
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* AI Prediction Results */}
      {prediction && (
        <Card className="bg-gradient-to-br from-white to-blue-50 border-blue-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-blue-800">
              <TrendingUp className="w-5 h-5" />
              AI Water Quality Assessment - {selectedLocation}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-gray-800">Risk Level: {prediction.risk_level.toUpperCase()}</h3>
              </div>
              <Badge
                className={`${
                  prediction.risk_level === "high"
                    ? "bg-red-500"
                    : prediction.risk_level === "medium"
                      ? "bg-yellow-500"
                      : "bg-green-500"
                } text-white`}
              >
                {prediction.confidence}% Confidence
              </Badge>
            </div>

            <Alert
              className={
                prediction.risk_level === "high"
                  ? "border-red-200 bg-red-50"
                  : prediction.risk_level === "medium"
                    ? "border-yellow-200 bg-yellow-50"
                    : "border-green-200 bg-green-50"
              }
            >
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                {prediction.risk_level === "high"
                  ? "High contamination risk detected. Immediate action required."
                  : prediction.risk_level === "medium"
                    ? "Moderate risk detected. Monitor closely and take preventive measures."
                    : "Water quality is within acceptable parameters."}
              </AlertDescription>
            </Alert>

            <div>
              <h4 className="font-semibold text-gray-800 mb-2">Potential Disease Risks:</h4>
              <div className="flex flex-wrap gap-2">
                {prediction.diseases.map((disease, index) => (
                  <Badge key={index} variant="outline" className="text-sm">
                    {disease}
                  </Badge>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-gray-800 mb-2">Recommended Actions:</h4>
              <ul className="space-y-2">
                {prediction.recommendations.map((rec, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{rec}</span>
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
