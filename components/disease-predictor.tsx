"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { Brain, TrendingUp, AlertTriangle, MapPin, Calendar, Users, Activity } from "lucide-react"

interface OutbreakPrediction {
  disease: string
  probability: number
  peak_date: string
  affected_population: number
  risk_factors: string[]
  prevention_measures: string[]
  confidence: number
}

interface HistoricalData {
  month: string
  cholera: number
  typhoid: number
  hepatitis: number
  gastroenteritis: number
}

interface RegionData {
  region: string
  risk_score: number
  population: number
  water_sources: number
  recent_cases: number
}

export function DiseasePredictor() {
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [prediction, setPrediction] = useState<OutbreakPrediction | null>(null)
  const [selectedRegion, setSelectedRegion] = useState<string>("All Regions")

  // Historical disease data for trend analysis
  const historicalData: HistoricalData[] = [
    { month: "Jan", cholera: 12, typhoid: 8, hepatitis: 5, gastroenteritis: 25 },
    { month: "Feb", cholera: 15, typhoid: 10, hepatitis: 7, gastroenteritis: 30 },
    { month: "Mar", cholera: 20, typhoid: 15, hepatitis: 12, gastroenteritis: 45 },
    { month: "Apr", cholera: 35, typhoid: 25, hepatitis: 18, gastroenteritis: 60 },
    { month: "May", cholera: 45, typhoid: 30, hepatitis: 22, gastroenteritis: 75 },
    { month: "Jun", cholera: 60, typhoid: 40, hepatitis: 28, gastroenteritis: 90 },
    { month: "Jul", cholera: 75, typhoid: 50, hepatitis: 35, gastroenteritis: 110 },
    { month: "Aug", cholera: 65, typhoid: 45, hepatitis: 30, gastroenteritis: 95 },
    { month: "Sep", cholera: 50, typhoid: 35, hepatitis: 25, gastroenteritis: 80 },
    { month: "Oct", cholera: 30, typhoid: 20, hepatitis: 15, gastroenteritis: 55 },
    { month: "Nov", cholera: 18, typhoid: 12, hepatitis: 8, gastroenteritis: 35 },
    { month: "Dec", cholera: 10, typhoid: 6, hepatitis: 4, gastroenteritis: 20 },
  ]

  // Regional risk assessment data
  const regionData: RegionData[] = [
    { region: "Assam Valley", risk_score: 85, population: 15000, water_sources: 12, recent_cases: 23 },
    { region: "Manipur Hills", risk_score: 72, population: 8500, water_sources: 8, recent_cases: 15 },
    { region: "Tripura Plains", risk_score: 68, population: 12000, water_sources: 10, recent_cases: 18 },
    { region: "Nagaland Highlands", risk_score: 45, population: 6000, water_sources: 15, recent_cases: 8 },
    { region: "Mizoram Valleys", risk_score: 38, population: 4500, water_sources: 12, recent_cases: 5 },
  ]

  const runAIPrediction = async () => {
    setIsAnalyzing(true)

    // Simulate AI model processing
    await new Promise((resolve) => setTimeout(resolve, 3000))

    // AI prediction logic based on current trends and environmental factors
    const currentMonth = new Date().getMonth()
    const isMonsooonSeason = currentMonth >= 5 && currentMonth <= 8 // June to September

    let disease = "Cholera"
    let probability = 0
    let risk_factors: string[] = []
    let prevention_measures: string[] = []

    if (isMonsooonSeason) {
      probability = 78
      risk_factors = [
        "Monsoon season increasing water contamination",
        "Flooding affecting sanitation systems",
        "Higher humidity promoting bacterial growth",
        "Overcrowded temporary shelters",
      ]
      prevention_measures = [
        "Intensify water quality monitoring",
        "Deploy mobile water treatment units",
        "Increase health worker presence in high-risk areas",
        "Distribute water purification tablets",
        "Set up temporary medical camps",
      ]
    } else {
      disease = "Gastroenteritis"
      probability = 45
      risk_factors = [
        "Seasonal temperature variations",
        "Limited water storage capacity",
        "Reduced water flow in dry season",
        "Increased concentration of contaminants",
      ]
      prevention_measures = [
        "Regular water source maintenance",
        "Community health education programs",
        "Improved food storage practices",
        "Enhanced personal hygiene campaigns",
      ]
    }

    const peakDate = new Date()
    peakDate.setDate(peakDate.getDate() + Math.floor(Math.random() * 30) + 15)

    setPrediction({
      disease,
      probability,
      peak_date: peakDate.toLocaleDateString(),
      affected_population: Math.floor(probability * 2.5), // Rough estimate
      risk_factors,
      prevention_measures,
      confidence: probability > 70 ? 92 : 78,
    })
    setIsAnalyzing(false)
  }

  const getRiskColor = (score: number) => {
    if (score >= 80) return "bg-red-500"
    if (score >= 60) return "bg-yellow-500"
    return "bg-green-500"
  }

  return (
    <div className="space-y-6">
      {/* AI Prediction Card */}
      <Card className="bg-gradient-to-br from-white to-purple-50 border-purple-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-purple-800">
            <Brain className="w-5 h-5" />
            AI Disease Outbreak Prediction
          </CardTitle>
          <CardDescription>
            Advanced machine learning models analyze environmental data, historical trends, and current conditions
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button
            onClick={runAIPrediction}
            disabled={isAnalyzing}
            className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600"
          >
            {isAnalyzing ? (
              <>
                <Brain className="w-4 h-4 mr-2 animate-pulse" />
                AI Model Processing...
              </>
            ) : (
              <>
                <Brain className="w-4 h-4 mr-2" />
                Run AI Outbreak Prediction
              </>
            )}
          </Button>

          {prediction && (
            <div className="space-y-4 mt-6">
              <Alert
                className={prediction.probability > 70 ? "border-red-200 bg-red-50" : "border-yellow-200 bg-yellow-50"}
              >
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  <strong>{prediction.probability}% probability</strong> of {prediction.disease} outbreak in the next 30
                  days
                </AlertDescription>
              </Alert>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="bg-white">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-blue-500" />
                      <div>
                        <p className="text-sm text-gray-600">Predicted Peak</p>
                        <p className="font-semibold">{prediction.peak_date}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2">
                      <Users className="w-5 h-5 text-green-500" />
                      <div>
                        <p className="text-sm text-gray-600">Est. Affected</p>
                        <p className="font-semibold">{prediction.affected_population} people</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2">
                      <Activity className="w-5 h-5 text-purple-500" />
                      <div>
                        <p className="text-sm text-gray-600">Confidence</p>
                        <p className="font-semibold">{prediction.confidence}%</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <Card className="bg-white">
                  <CardHeader>
                    <CardTitle className="text-lg">Risk Factors</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {prediction.risk_factors.map((factor, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <AlertTriangle className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{factor}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                <Card className="bg-white">
                  <CardHeader>
                    <CardTitle className="text-lg">Prevention Measures</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {prediction.prevention_measures.map((measure, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <TrendingUp className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{measure}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Historical Trends */}
      <Card className="bg-gradient-to-br from-white to-blue-50 border-blue-200">
        <CardHeader>
          <CardTitle className="text-blue-800">Historical Disease Trends</CardTitle>
          <CardDescription>Monthly disease cases over the past year</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={historicalData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="cholera" stroke="#ef4444" strokeWidth={2} name="Cholera" />
              <Line type="monotone" dataKey="typhoid" stroke="#f97316" strokeWidth={2} name="Typhoid" />
              <Line type="monotone" dataKey="hepatitis" stroke="#eab308" strokeWidth={2} name="Hepatitis" />
              <Line type="monotone" dataKey="gastroenteritis" stroke="#22c55e" strokeWidth={2} name="Gastroenteritis" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Regional Risk Assessment */}
      <Card className="bg-gradient-to-br from-white to-green-50 border-green-200">
        <CardHeader>
          <CardTitle className="text-green-800">Regional Risk Assessment</CardTitle>
          <CardDescription>AI-calculated risk scores for different regions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {regionData.map((region, index) => (
              <Card key={index} className="bg-white">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-gray-500" />
                      <span className="font-medium">{region.region}</span>
                    </div>
                    <Badge className={`${getRiskColor(region.risk_score)} text-white`}>
                      Risk: {region.risk_score}%
                    </Badge>
                  </div>
                  <Progress value={region.risk_score} className="mb-2" />
                  <div className="grid grid-cols-3 gap-4 text-sm text-gray-600">
                    <div>Population: {region.population.toLocaleString()}</div>
                    <div>Water Sources: {region.water_sources}</div>
                    <div>Recent Cases: {region.recent_cases}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
