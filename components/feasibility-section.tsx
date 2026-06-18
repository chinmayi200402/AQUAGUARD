"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, DollarSign, TrendingUp, Users, ArrowRight } from "lucide-react"

export function FeasibilitySection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const feasibilityPoints = [
    {
      title: "Technological Readiness",
      description: "AI-powered disease prediction models refined for rural environments",
      details: "Offline-first design ensures continuous operation despite weak networks",
    },
    {
      title: "Community Integration",
      description: "Utilizes existing health workers and local volunteers",
      details: "Enables self-reporting and proactive monitoring at grassroots level",
    },
    {
      title: "Economic Sustainability",
      description: "Affordable sensors and open-source platforms reduce setup costs",
      details: "Government schemes and CSR initiatives can support deployment",
    },
  ]

  const viabilityMetrics = [
    {
      icon: DollarSign,
      title: "Cost Efficiency",
      description: "Affordable sensors and open-source tools keep implementation cost-effective",
      highlight: "Low-cost deployment",
    },
    {
      icon: TrendingUp,
      title: "Revenue & Sustainability",
      description: "Real-time data enables efficient allocation of healthcare resources",
      highlight: "Resource optimization",
    },
    {
      icon: Users,
      title: "Scalability & Impact",
      description: "Modular system design allows easy expansion to new regions",
      highlight: "Nationwide potential",
    },
  ]

  return (
    <section id="feasibility" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-6">
            FEASIBILITY & VIABILITY
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold text-gradient mb-6 text-balance">Project Viability Analysis</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Comprehensive analysis demonstrating the technical feasibility, economic viability, and sustainable impact
            of the AquaGuard system.
          </p>
        </div>

        {/* Feasibility Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {feasibilityPoints.map((point, index) => (
            <Card
              key={index}
              className="gradient-card border-border/50 hover:shadow-lg transition-all duration-300 cursor-pointer group"
              onClick={() => scrollToSection("impact")}
            >
              <CardHeader>
                <div className="w-12 h-12 gradient-accent rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <CheckCircle className="w-6 h-6 text-primary-foreground" />
                </div>
                <CardTitle className="text-lg text-foreground">{point.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-3">{point.description}</p>
                <p className="text-sm text-muted-foreground/80">{point.details}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Viability Metrics */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-6">Economic Viability</h3>
            <div className="space-y-6">
              {viabilityMetrics.map((metric, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="w-12 h-12 gradient-accent rounded-lg flex items-center justify-center flex-shrink-0">
                    <metric.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="font-semibold text-foreground">{metric.title}</h4>
                      <Badge variant="outline" className="text-xs">
                        {metric.highlight}
                      </Badge>
                    </div>
                    <p className="text-muted-foreground">{metric.description}</p>
                  </div>
                </div>
              ))}
            </div>
            <Button
              onClick={() => scrollToSection("impact")}
              className="mt-8 gradient-accent text-primary-foreground hover:opacity-90"
            >
              View Impact Analysis
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <Card className="gradient-card border-border/50 shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl text-foreground">Conclusion</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-muted-foreground">
                This project is technically and operationally feasible with proven AI-driven monitoring and seamless
                integration into existing healthcare systems.
              </p>

              <div className="space-y-4">
                <div className="bg-primary/10 rounded-lg p-4">
                  <h4 className="font-semibold text-foreground mb-2">Technically Feasible</h4>
                  <p className="text-sm text-muted-foreground">
                    Proven AI-driven monitoring with seamless healthcare integration
                  </p>
                </div>

                <div className="bg-accent/10 rounded-lg p-4">
                  <h4 className="font-semibold text-foreground mb-2">Economically Viable</h4>
                  <p className="text-sm text-muted-foreground">
                    Affordable tools and government support ensure sustainability
                  </p>
                </div>

                <div className="bg-secondary/10 rounded-lg p-4">
                  <h4 className="font-semibold text-foreground mb-2">Socially Impactful</h4>
                  <p className="text-sm text-muted-foreground">
                    Empowers rural communities while aligning with public health goals
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">100%</div>
                  <div className="text-xs text-muted-foreground">Feasible</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-accent">Scalable</div>
                  <div className="text-xs text-muted-foreground">Solution</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
