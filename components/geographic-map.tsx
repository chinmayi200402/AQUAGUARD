"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { MapPin, Droplets, AlertTriangle, Users, Activity, Navigation, Zap } from "lucide-react"

interface LocationData {
  id: string
  name: string
  coordinates: { lat: number; lng: number }
  type: "water_source" | "health_center" | "outbreak" | "sensor"
  status: "safe" | "warning" | "danger"
  details: {
    population?: number
    cases?: number
    water_quality?: number
    last_updated?: string
  }
}

interface MapRegion {
  name: string
  bounds: { north: number; south: number; east: number; west: number }
  risk_level: "low" | "medium" | "high"
  population: number
  active_cases: number
}

export function GeographicMap() {
  const [selectedLocation, setSelectedLocation] = useState<LocationData | null>(null)
  const [mapView, setMapView] = useState<"overview" | "water" | "health" | "risk">("overview")

  // Simulated location data for Northeast India
  const locations: LocationData[] = [
    {
      id: "1",
      name: "Guwahati Water Treatment Plant",
      coordinates: { lat: 26.1445, lng: 91.7362 },
      type: "water_source",
      status: "safe",
      details: { water_quality: 85, last_updated: "2 hours ago" },
    },
    {
      id: "2",
      name: "Dibrugarh Community Well",
      coordinates: { lat: 27.4728, lng: 94.912 },
      type: "water_source",
      status: "warning",
      details: { water_quality: 65, last_updated: "1 hour ago" },
    },
    {
      id: "3",
      name: "Imphal Health Center",
      coordinates: { lat: 24.817, lng: 93.9368 },
      type: "health_center",
      status: "safe",
      details: { cases: 12, population: 5000 },
    },
    {
      id: "4",
      name: "Silchar Outbreak Zone",
      coordinates: { lat: 24.8333, lng: 92.7789 },
      type: "outbreak",
      status: "danger",
      details: { cases: 45, population: 8000 },
    },
    {
      id: "5",
      name: "Tezpur IoT Sensor Network",
      coordinates: { lat: 26.634, lng: 92.8 },
      type: "sensor",
      status: "safe",
      details: { water_quality: 92, last_updated: "30 minutes ago" },
    },
    {
      id: "6",
      name: "Shillong Water Source",
      coordinates: { lat: 25.5788, lng: 91.8933 },
      type: "water_source",
      status: "warning",
      details: { water_quality: 58, last_updated: "45 minutes ago" },
    },
  ]

  const regions: MapRegion[] = [
    {
      name: "Assam Valley",
      bounds: { north: 27.5, south: 26.0, east: 95.0, west: 89.5 },
      risk_level: "medium",
      population: 150000,
      active_cases: 23,
    },
    {
      name: "Manipur Hills",
      bounds: { north: 25.5, south: 24.0, east: 94.5, west: 93.0 },
      risk_level: "high",
      population: 85000,
      active_cases: 45,
    },
    {
      name: "Meghalaya Plateau",
      bounds: { north: 26.0, south: 25.0, east: 92.5, west: 90.0 },
      risk_level: "low",
      population: 60000,
      active_cases: 8,
    },
  ]

  const getStatusIcon = (type: string, status: string) => {
    const iconClass = `w-5 h-5 ${
      status === "safe" ? "text-green-500" : status === "warning" ? "text-yellow-500" : "text-red-500"
    }`

    switch (type) {
      case "water_source":
        return <Droplets className={iconClass} />
      case "health_center":
        return <Activity className={iconClass} />
      case "outbreak":
        return <AlertTriangle className={iconClass} />
      case "sensor":
        return <Zap className={iconClass} />
      default:
        return <MapPin className={iconClass} />
    }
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

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "low":
        return "bg-green-100 border-green-300"
      case "medium":
        return "bg-yellow-100 border-yellow-300"
      case "high":
        return "bg-red-100 border-red-300"
      default:
        return "bg-gray-100 border-gray-300"
    }
  }

  return (
    <div className="space-y-6">
      {/* Map Controls */}
      <Card className="bg-gradient-to-br from-white to-indigo-50 border-indigo-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-indigo-800">
            <Navigation className="w-5 h-5" />
            Interactive Geographic Health Map
          </CardTitle>
          <CardDescription>
            Real-time visualization of health monitoring locations across Northeast India
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2 mb-4">
            <Button
              variant={mapView === "overview" ? "default" : "outline"}
              onClick={() => setMapView("overview")}
              size="sm"
            >
              Overview
            </Button>
            <Button variant={mapView === "water" ? "default" : "outline"} onClick={() => setMapView("water")} size="sm">
              <Droplets className="w-4 h-4 mr-1" />
              Water Sources
            </Button>
            <Button
              variant={mapView === "health" ? "default" : "outline"}
              onClick={() => setMapView("health")}
              size="sm"
            >
              <Activity className="w-4 h-4 mr-1" />
              Health Centers
            </Button>
            <Button variant={mapView === "risk" ? "default" : "outline"} onClick={() => setMapView("risk")} size="sm">
              <AlertTriangle className="w-4 h-4 mr-1" />
              Risk Zones
            </Button>
          </div>

          {/* Simulated Map Display */}
          <div className="relative bg-gradient-to-br from-blue-100 to-green-100 rounded-lg p-8 min-h-[400px] border-2 border-dashed border-gray-300">
            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
              <h3 className="font-semibold text-gray-800 mb-2">Northeast India</h3>
              <div className="space-y-1 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span>Safe ({locations.filter((l) => l.status === "safe").length})</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <span>Warning ({locations.filter((l) => l.status === "warning").length})</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span>Danger ({locations.filter((l) => l.status === "danger").length})</span>
                </div>
              </div>
            </div>

            {/* Regional Risk Overlay */}
            {mapView === "risk" && (
              <div className="absolute inset-4 space-y-2">
                {regions.map((region, index) => (
                  <div
                    key={index}
                    className={`p-4 rounded-lg border-2 ${getRiskColor(region.risk_level)} backdrop-blur-sm`}
                    style={{
                      position: "absolute",
                      top: `${20 + index * 25}%`,
                      left: `${10 + index * 20}%`,
                      width: "200px",
                    }}
                  >
                    <h4 className="font-semibold text-gray-800">{region.name}</h4>
                    <p className="text-sm text-gray-600">Risk: {region.risk_level.toUpperCase()}</p>
                    <p className="text-xs text-gray-500">{region.active_cases} active cases</p>
                  </div>
                ))}
              </div>
            )}

            {/* Location Markers */}
            <div className="absolute inset-0">
              {locations
                .filter(
                  (location) =>
                    mapView === "overview" ||
                    (mapView === "water" && location.type === "water_source") ||
                    (mapView === "health" && (location.type === "health_center" || location.type === "outbreak")) ||
                    mapView === "risk",
                )
                .map((location, index) => (
                  <div
                    key={location.id}
                    className="absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2"
                    style={{
                      top: `${30 + ((index * 15) % 60)}%`,
                      left: `${20 + ((index * 25) % 70)}%`,
                    }}
                    onClick={() => setSelectedLocation(location)}
                  >
                    <div
                      className={`p-2 rounded-full ${getStatusColor(location.status)} shadow-lg hover:scale-110 transition-transform`}
                    >
                      {getStatusIcon(location.type, location.status)}
                    </div>
                    <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-1 bg-white/90 backdrop-blur-sm rounded px-2 py-1 text-xs font-medium shadow-lg whitespace-nowrap">
                      {location.name}
                    </div>
                  </div>
                ))}
            </div>

            {/* Map Center Indicator */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Location Details */}
      {selectedLocation && (
        <Card className="bg-gradient-to-br from-white to-gray-50 border-gray-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {getStatusIcon(selectedLocation.type, selectedLocation.status)}
              {selectedLocation.name}
            </CardTitle>
            <CardDescription>
              Coordinates: {selectedLocation.coordinates.lat.toFixed(4)}, {selectedLocation.coordinates.lng.toFixed(4)}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-2">
              <Badge className={`${getStatusColor(selectedLocation.status)} text-white`}>
                {selectedLocation.status.toUpperCase()}
              </Badge>
              <Badge variant="outline">{selectedLocation.type.replace("_", " ").toUpperCase()}</Badge>
            </div>

            {selectedLocation.type === "water_source" && (
              <Alert className="border-blue-200 bg-blue-50">
                <Droplets className="h-4 w-4" />
                <AlertDescription>
                  Water Quality Score: {selectedLocation.details.water_quality}%
                  <br />
                  Last Updated: {selectedLocation.details.last_updated}
                </AlertDescription>
              </Alert>
            )}

            {selectedLocation.type === "health_center" && (
              <Alert className="border-green-200 bg-green-50">
                <Activity className="h-4 w-4" />
                <AlertDescription>
                  Active Cases: {selectedLocation.details.cases}
                  <br />
                  Serving Population: {selectedLocation.details.population?.toLocaleString()}
                </AlertDescription>
              </Alert>
            )}

            {selectedLocation.type === "outbreak" && (
              <Alert className="border-red-200 bg-red-50">
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  <strong>Outbreak Alert:</strong> {selectedLocation.details.cases} confirmed cases
                  <br />
                  Affected Population: {selectedLocation.details.population?.toLocaleString()}
                </AlertDescription>
              </Alert>
            )}

            {selectedLocation.type === "sensor" && (
              <Alert className="border-purple-200 bg-purple-50">
                <Zap className="h-4 w-4" />
                <AlertDescription>
                  IoT Sensor Network Active
                  <br />
                  Water Quality: {selectedLocation.details.water_quality}% | Last Update:{" "}
                  {selectedLocation.details.last_updated}
                </AlertDescription>
              </Alert>
            )}

            <div className="flex gap-2">
              <Button size="sm" className="bg-blue-500 hover:bg-blue-600">
                <Navigation className="w-4 h-4 mr-1" />
                Get Directions
              </Button>
              <Button size="sm" variant="outline">
                <Users className="w-4 h-4 mr-1" />
                Contact Local Team
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Regional Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {regions.map((region, index) => (
          <Card key={index} className="bg-white">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <MapPin className="w-5 h-5 text-gray-500" />
                {region.name}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Risk Level</span>
                <Badge
                  className={`${
                    region.risk_level === "high"
                      ? "bg-red-500"
                      : region.risk_level === "medium"
                        ? "bg-yellow-500"
                        : "bg-green-500"
                  } text-white`}
                >
                  {region.risk_level.toUpperCase()}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Population</span>
                <span className="font-medium">{region.population.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Active Cases</span>
                <span className="font-medium text-red-600">{region.active_cases}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
