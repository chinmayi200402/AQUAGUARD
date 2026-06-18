"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Checkbox } from "@/components/ui/checkbox"
import { Activity, AlertCircle, CheckCircle, MapPin, Clock } from "lucide-react"

interface SymptomData {
  symptoms: string[]
  description: string
  duration: string
  location: string
  age: string
  severity: string
}

interface PredictionResult {
  disease: string
  confidence: number
  symptoms_match: string[]
  prevention: string[]
  urgency: "low" | "medium" | "high"
  description: string
}

export function SymptomAnalyzer() {
  const [symptomData, setSymptomData] = useState<SymptomData>({
    symptoms: [],
    description: "",
    duration: "",
    location: "",
    age: "",
    severity: "mild",
  })
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [prediction, setPrediction] = useState<PredictionResult | null>(null)

  const commonSymptoms = [
    "Diarrhea",
    "Vomiting",
    "Nausea",
    "Fever",
    "Abdominal pain",
    "Dehydration",
    "Headache",
    "Fatigue",
    "Loss of appetite",
    "Muscle cramps",
    "Bloody stool",
    "Skin rash",
  ]

  const handleSymptomToggle = (symptom: string) => {
    setSymptomData((prev) => ({
      ...prev,
      symptoms: prev.symptoms.includes(symptom)
        ? prev.symptoms.filter((s) => s !== symptom)
        : [...prev.symptoms, symptom],
    }))
  }

  const analyzeSymptoms = async () => {
    setIsAnalyzing(true)

    // Simulate AI analysis with realistic disease prediction logic
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Simple rule-based prediction for demonstration
    let predictedDisease = "Unknown condition"
    let confidence = 0
    let urgency: "low" | "medium" | "high" = "low"
    let prevention: string[] = []
    let description = ""

    if (symptomData.symptoms.includes("Diarrhea") && symptomData.symptoms.includes("Vomiting")) {
      if (symptomData.symptoms.includes("Fever")) {
        predictedDisease = "Cholera"
        confidence = 85
        urgency = "high"
        prevention = [
          "Drink only boiled or bottled water",
          "Avoid raw or undercooked food",
          "Practice proper hand hygiene",
          "Seek immediate medical attention",
          "Use ORS for rehydration",
        ]
        description =
          "Cholera is a waterborne disease caused by Vibrio cholerae bacteria, commonly found in contaminated water sources."
      } else {
        predictedDisease = "Gastroenteritis"
        confidence = 75
        urgency = "medium"
        prevention = [
          "Stay hydrated with clean water",
          "Eat bland, easy-to-digest foods",
          "Avoid dairy and fatty foods",
          "Rest and monitor symptoms",
        ]
        description =
          "Gastroenteritis is inflammation of the stomach and intestines, often caused by contaminated food or water."
      }
    } else if (symptomData.symptoms.includes("Fever") && symptomData.symptoms.includes("Headache")) {
      predictedDisease = "Typhoid Fever"
      confidence = 70
      urgency = "high"
      prevention = [
        "Complete antibiotic course as prescribed",
        "Drink only safe, boiled water",
        "Maintain strict hygiene",
        "Avoid street food",
        "Get vaccinated if traveling",
      ]
      description =
        "Typhoid fever is a bacterial infection caused by Salmonella typhi, spread through contaminated food and water."
    } else if (symptomData.symptoms.includes("Diarrhea")) {
      predictedDisease = "Traveler's Diarrhea"
      confidence = 60
      urgency = "low"
      prevention = [
        "Drink bottled or boiled water",
        "Avoid ice cubes and raw vegetables",
        "Use hand sanitizer frequently",
        "Take probiotics",
      ]
      description =
        "Traveler's diarrhea is usually caused by consuming contaminated food or water in areas with poor sanitation."
    }

    setPrediction({
      disease: predictedDisease,
      confidence,
      symptoms_match: symptomData.symptoms,
      prevention,
      urgency,
      description,
    })
    setIsAnalyzing(false)
  }

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case "high":
        return "bg-red-500"
      case "medium":
        return "bg-yellow-500"
      case "low":
        return "bg-green-500"
      default:
        return "bg-gray-500"
    }
  }

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-br from-white to-blue-50 border-blue-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-blue-800">
            <Activity className="w-5 h-5" />
            AI-Powered Symptom Analysis
          </CardTitle>
          <CardDescription>
            Enter symptoms to get AI-powered disease predictions and prevention measures
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Symptom Selection */}
          <div>
            <Label className="text-base font-medium mb-3 block">Select Symptoms</Label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {commonSymptoms.map((symptom) => (
                <div key={symptom} className="flex items-center space-x-2">
                  <Checkbox
                    id={symptom}
                    checked={symptomData.symptoms.includes(symptom)}
                    onCheckedChange={() => handleSymptomToggle(symptom)}
                  />
                  <Label htmlFor={symptom} className="text-sm cursor-pointer">
                    {symptom}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Additional Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="duration">Duration of Symptoms</Label>
              <Input
                id="duration"
                placeholder="e.g., 2 days, 1 week"
                value={symptomData.duration}
                onChange={(e) => setSymptomData((prev) => ({ ...prev, duration: e.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                placeholder="Village/District name"
                value={symptomData.location}
                onChange={(e) => setSymptomData((prev) => ({ ...prev, location: e.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="age">Age</Label>
              <Input
                id="age"
                placeholder="Patient age"
                value={symptomData.age}
                onChange={(e) => setSymptomData((prev) => ({ ...prev, age: e.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="severity">Severity</Label>
              <select
                id="severity"
                className="w-full p-2 border rounded-md"
                value={symptomData.severity}
                onChange={(e) => setSymptomData((prev) => ({ ...prev, severity: e.target.value }))}
              >
                <option value="mild">Mild</option>
                <option value="moderate">Moderate</option>
                <option value="severe">Severe</option>
              </select>
            </div>
          </div>

          <div>
            <Label htmlFor="description">Additional Description</Label>
            <Textarea
              id="description"
              placeholder="Describe any additional symptoms or concerns..."
              value={symptomData.description}
              onChange={(e) => setSymptomData((prev) => ({ ...prev, description: e.target.value }))}
            />
          </div>

          <Button
            onClick={analyzeSymptoms}
            disabled={symptomData.symptoms.length === 0 || isAnalyzing}
            className="w-full bg-gradient-to-r from-blue-500 to-teal-500 hover:from-blue-600 hover:to-teal-600"
          >
            {isAnalyzing ? (
              <>
                <Activity className="w-4 h-4 mr-2 animate-spin" />
                Analyzing Symptoms...
              </>
            ) : (
              <>
                <Activity className="w-4 h-4 mr-2" />
                Analyze Symptoms with AI
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Prediction Results */}
      {prediction && (
        <Card className="bg-gradient-to-br from-white to-green-50 border-green-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-green-800">
              <CheckCircle className="w-5 h-5" />
              AI Prediction Results
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-gray-800">{prediction.disease}</h3>
                <p className="text-gray-600">{prediction.description}</p>
              </div>
              <div className="text-right">
                <Badge className={`${getUrgencyColor(prediction.urgency)} text-white`}>
                  {prediction.urgency.toUpperCase()} RISK
                </Badge>
                <p className="text-sm text-gray-500 mt-1">{prediction.confidence}% confidence</p>
              </div>
            </div>

            <Alert
              className={prediction.urgency === "high" ? "border-red-200 bg-red-50" : "border-blue-200 bg-blue-50"}
            >
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                {prediction.urgency === "high"
                  ? "High risk detected. Seek immediate medical attention."
                  : "Monitor symptoms and follow prevention measures below."}
              </AlertDescription>
            </Alert>

            <div>
              <h4 className="font-semibold text-gray-800 mb-2">Prevention Measures:</h4>
              <ul className="space-y-2">
                {prediction.prevention.map((measure, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{measure}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center gap-4 text-sm text-gray-500">
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                {symptomData.location || "Location not specified"}
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                Duration: {symptomData.duration || "Not specified"}
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
