"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AlertTriangle, MapPin, Users, Zap } from "lucide-react"

export function ProblemSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="problem" className="py-20 gradient-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-destructive/10 rounded-full px-4 py-2 mb-6">
            <AlertTriangle className="w-4 h-4 text-destructive" />
            <span className="text-destructive text-sm font-medium">CRITICAL CHALLENGE</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 text-balance">Addressing the Problem</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Rural Northeast India faces significant challenges in monitoring and preventing water-borne diseases due to
            limited healthcare infrastructure and connectivity issues.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-6">Key Challenges</h3>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 gradient-accent rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Remote Geographic Locations</h4>
                  <p className="text-muted-foreground">
                    Limited access to healthcare facilities and delayed response times in rural areas
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 gradient-accent rounded-lg flex items-center justify-center flex-shrink-0">
                  <Zap className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Poor Connectivity</h4>
                  <p className="text-muted-foreground">
                    Intermittent internet access makes real-time health monitoring challenging
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 gradient-accent rounded-lg flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Vulnerable Populations</h4>
                  <p className="text-muted-foreground">
                    Tribal communities with limited access to clean water and healthcare resources
                  </p>
                </div>
              </div>
            </div>
          </div>

          <Card className="gradient-card border-border/50 shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl text-foreground">Problem Statement</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-primary/5 rounded-lg p-4">
                <p className="text-sm font-medium text-primary mb-2">SIH25001</p>
                <h4 className="font-semibold text-foreground mb-3">
                  Smart Community Health Monitoring and Early Warning System for Water-Borne Diseases in Rural Northeast
                  India
                </h4>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-xs">MedTech</span>
                  <span className="bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-xs">BioTech</span>
                  <span className="bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-xs">
                    HealthTech
                  </span>
                </div>
              </div>
              <p className="text-muted-foreground">
                Develop an innovative solution to monitor community health and provide early warnings for water-borne
                diseases in remote areas with limited infrastructure.
              </p>
              <Button
                onClick={() => scrollToSection("solution")}
                className="w-full gradient-accent text-primary-foreground hover:opacity-90"
              >
                View Our Solution
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
