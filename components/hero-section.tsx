"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowRight, Shield, Droplets, Users } from "lucide-react"

export function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="min-h-screen gradient-hero flex items-center justify-center relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-32 h-32 rounded-full bg-primary-foreground/20"></div>
        <div className="absolute bottom-20 right-20 w-24 h-24 rounded-full bg-primary-foreground/15"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 rounded-full bg-primary-foreground/10"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary-foreground/10 backdrop-blur-sm rounded-full px-4 py-2 mb-8">
            <Shield className="w-4 h-4 text-primary-foreground" />
            <span className="text-primary-foreground text-sm font-medium">SMART INDIA HACKATHON 2025</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-6 text-balance">
            Smart Community Health
            <span className="block">Monitoring System</span>
          </h1>

          <p className="text-xl md:text-2xl text-primary-foreground/80 mb-8 max-w-4xl mx-auto text-pretty">
            AquaGuard delivers a decentralized health surveillance system for early detection of water-borne diseases in
            rural Northeast India
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button
              size="lg"
              onClick={() => scrollToSection("solution")}
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 text-lg px-8 py-6"
            >
              Explore Solution
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollToSection("technical")}
              className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary text-lg px-8 py-6"
            >
              Technical Approach
            </Button>
          </div>
        </div>

        {/* Key Features Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card
            className="bg-primary-foreground/10 backdrop-blur-sm border-primary-foreground/20 p-6 hover:bg-primary-foreground/15 transition-all duration-300 cursor-pointer"
            onClick={() => scrollToSection("solution")}
          >
            <Droplets className="w-12 h-12 text-primary-foreground mb-4" />
            <h3 className="text-xl font-semibold text-primary-foreground mb-2">Water Quality Monitoring</h3>
            <p className="text-primary-foreground/70">
              Real-time IoT sensors track contamination parameters at community water sources
            </p>
          </Card>

          <Card
            className="bg-primary-foreground/10 backdrop-blur-sm border-primary-foreground/20 p-6 hover:bg-primary-foreground/15 transition-all duration-300 cursor-pointer"
            onClick={() => scrollToSection("technical")}
          >
            <Shield className="w-12 h-12 text-primary-foreground mb-4" />
            <h3 className="text-xl font-semibold text-primary-foreground mb-2">AI-Powered Prediction</h3>
            <p className="text-primary-foreground/70">
              Machine learning models analyze trends to predict potential disease outbreaks
            </p>
          </Card>

          <Card
            className="bg-primary-foreground/10 backdrop-blur-sm border-primary-foreground/20 p-6 hover:bg-primary-foreground/15 transition-all duration-300 cursor-pointer"
            onClick={() => scrollToSection("impact")}
          >
            <Users className="w-12 h-12 text-primary-foreground mb-4" />
            <h3 className="text-xl font-semibold text-primary-foreground mb-2">Community Empowerment</h3>
            <p className="text-primary-foreground/70">
              Offline-first design ensures continuous operation in network-sparse regions
            </p>
          </Card>
        </div>

        {/* Team Badge */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-3 bg-primary-foreground/10 backdrop-blur-sm rounded-full px-6 py-3">
            <span className="text-primary-foreground/60 text-sm">Problem Statement ID:</span>
            <span className="text-primary-foreground font-semibold">SIH25001</span>
            <span className="text-primary-foreground/60 text-sm">•</span>
            <span className="text-primary-foreground font-semibold">Team JalSuraksha</span>
          </div>
        </div>
      </div>
    </section>
  )
}
