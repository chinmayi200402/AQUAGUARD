"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Smartphone, Wifi, Brain, Bell, Globe, Database, CheckCircle, ArrowRight } from "lucide-react"

export function SolutionSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const features = [
    {
      icon: Database,
      title: "Water Quality Monitoring",
      description: "IoT sensors track turbidity, pH, and bacterial presence at community water sources",
    },
    {
      icon: Smartphone,
      title: "Mobile & SMS Reporting",
      description: "Symptom data collection through mobile apps and SMS from clinics and ASHA workers",
    },
    {
      icon: Brain,
      title: "AI-Driven Analytics",
      description: "Machine learning models analyze seasonal trends and predict potential outbreaks",
    },
    {
      icon: Bell,
      title: "Automated Alerts",
      description: "Real-time notifications to health officials and local governance channels",
    },
    {
      icon: Globe,
      title: "Multilingual Support",
      description: "Interfaces support tribal languages for inclusive community participation",
    },
    {
      icon: Wifi,
      title: "Offline-First Design",
      description: "Data caching and synchronization for continuous operation without internet",
    },
  ]

  const innovations = [
    "Decentralized health surveillance without central server dependency",
    "Community-driven data collection with AI analytics",
    "Offline capabilities ensuring uninterrupted disease monitoring",
    "Adaptive risk assessment with context-aware intervention strategies",
    "Enhanced data privacy through local processing and encryption",
  ]

  return (
    <section id="solution" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-6">
            PROPOSED SOLUTION
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold text-gradient mb-6 text-balance">AquaGuard System</h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto text-pretty">
            A decentralized health surveillance system integrating edge-based water quality sensing, symptom reporting,
            and AI-driven outbreak prediction — all operable in offline and low-connectivity regions.
          </p>
        </div>

        {/* Core Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="gradient-card border-border/50 hover:shadow-lg transition-all duration-300 cursor-pointer group"
              onClick={() => scrollToSection("technical")}
            >
              <CardHeader>
                <div className="w-12 h-12 gradient-accent rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <CardTitle className="text-lg text-foreground">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Innovation & Uniqueness */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-6">Innovation & Uniqueness</h3>
            <div className="space-y-4">
              {innovations.map((innovation, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <p className="text-muted-foreground">{innovation}</p>
                </div>
              ))}
            </div>
            <Button
              onClick={() => scrollToSection("technical")}
              className="mt-8 gradient-accent text-primary-foreground hover:opacity-90"
            >
              Explore Technical Details
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <Card className="gradient-card border-border/50 shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl text-foreground">System Benefits</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="bg-accent/10 rounded-lg p-4">
                  <h4 className="font-semibold text-foreground mb-2">Community Empowerment</h4>
                  <p className="text-sm text-muted-foreground">
                    Bridges the gap between vulnerable rural populations and health infrastructure
                  </p>
                </div>

                <div className="bg-primary/10 rounded-lg p-4">
                  <h4 className="font-semibold text-foreground mb-2">Early Detection</h4>
                  <p className="text-sm text-muted-foreground">
                    Reduces diagnosis and response delays in regions with limited healthcare access
                  </p>
                </div>

                <div className="bg-secondary/10 rounded-lg p-4">
                  <h4 className="font-semibold text-foreground mb-2">Trust Building</h4>
                  <p className="text-sm text-muted-foreground">
                    Offline capabilities and local-language support ensure seamless adoption
                  </p>
                </div>
              </div>

              <div className="text-center pt-4 border-t border-border">
                <p className="text-sm text-muted-foreground mb-4">
                  Empowering Communities to Prevent Water-Borne Diseases
                </p>
                <Button variant="outline" onClick={() => scrollToSection("impact")} className="w-full">
                  View Impact Analysis
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
