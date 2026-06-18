"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Activity, Droplets, MapPin, AlertTriangle, TrendingUp, Users } from "lucide-react"
import { SymptomAnalyzer } from "@/components/symptom-analyzer"
import { WaterQualityMonitor } from "@/components/water-quality-monitor"
import { DiseasePredictor } from "@/components/disease-predictor"
import { GeographicMap } from "@/components/geographic-map"

export function HealthDashboard() {
  const [activeTab, setActiveTab] = useState("overview")

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 via-teal-600 to-green-600 text-white p-6 shadow-lg">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">AquaGuard Health Monitor</h1>
              <p className="text-blue-100 mt-1">AI-Powered Community Health Surveillance</p>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="secondary" className="bg-white/20 text-white">
                <Activity className="w-4 h-4 mr-1" />
                Live Monitoring
              </Badge>
              <Badge variant="secondary" className="bg-white/20 text-white">
                <Users className="w-4 h-4 mr-1" />
                Team JalSuraksha
              </Badge>
            </div>
          </div>
        </div>
      </header>

      {/* Main Dashboard */}
      <div className="max-w-7xl mx-auto p-6">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100">Active Monitors</p>
                  <p className="text-3xl font-bold">247</p>
                </div>
                <Activity className="w-8 h-8 text-blue-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-teal-500 to-teal-600 text-white border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-teal-100">Water Sources</p>
                  <p className="text-3xl font-bold">89</p>
                </div>
                <Droplets className="w-8 h-8 text-teal-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100">Locations</p>
                  <p className="text-3xl font-bold">34</p>
                </div>
                <MapPin className="w-8 h-8 text-green-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-500 to-red-500 text-white border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-100">Risk Level</p>
                  <p className="text-3xl font-bold">Low</p>
                </div>
                <TrendingUp className="w-8 h-8 text-orange-200" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 bg-white/50 backdrop-blur-sm">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="symptoms">Symptom Analysis</TabsTrigger>
            <TabsTrigger value="water">Water Quality</TabsTrigger>
            <TabsTrigger value="prediction">AI Prediction</TabsTrigger>
            <TabsTrigger value="map">Geographic Map</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-gradient-to-br from-white to-blue-50 border-blue-200">
                <CardHeader>
                  <CardTitle className="text-blue-800">Recent Alerts</CardTitle>
                  <CardDescription>Latest health monitoring alerts</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                      <AlertTriangle className="w-5 h-5 text-yellow-600" />
                      <div>
                        <p className="font-medium text-yellow-800">Water Quality Alert</p>
                        <p className="text-sm text-yellow-600">High turbidity detected in Sector 7</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg border border-green-200">
                      <Activity className="w-5 h-5 text-green-600" />
                      <div>
                        <p className="font-medium text-green-800">System Normal</p>
                        <p className="text-sm text-green-600">All sensors operational</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-white to-teal-50 border-teal-200">
                <CardHeader>
                  <CardTitle className="text-teal-800">Quick Actions</CardTitle>
                  <CardDescription>Start health monitoring tasks</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button
                    onClick={() => setActiveTab("symptoms")}
                    className="w-full bg-gradient-to-r from-blue-500 to-teal-500 hover:from-blue-600 hover:to-teal-600"
                  >
                    <Activity className="w-4 h-4 mr-2" />
                    Analyze Symptoms
                  </Button>
                  <Button
                    onClick={() => setActiveTab("water")}
                    className="w-full bg-gradient-to-r from-teal-500 to-green-500 hover:from-teal-600 hover:to-green-600"
                  >
                    <Droplets className="w-4 h-4 mr-2" />
                    Check Water Quality
                  </Button>
                  <Button
                    onClick={() => setActiveTab("prediction")}
                    className="w-full bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600"
                  >
                    <TrendingUp className="w-4 h-4 mr-2" />
                    AI Disease Prediction
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="symptoms">
            <SymptomAnalyzer />
          </TabsContent>

          <TabsContent value="water">
            <WaterQualityMonitor />
          </TabsContent>

          <TabsContent value="prediction">
            <DiseasePredictor />
          </TabsContent>

          <TabsContent value="map">
            <GeographicMap />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
