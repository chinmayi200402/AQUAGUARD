"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Heart, Shield, DollarSign, AlertTriangle, Users, ArrowRight } from "lucide-react"

export function ImpactSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const impacts = [
    {
      icon: Heart,
      title: "Better Disease Control",
      description: "Continuous health monitoring reduces the risk of epidemic outbreaks",
      category: "Health Impact",
    },
    {
      icon: Shield,
      title: "Early Outbreak Detection",
      description: "AI-powered monitoring helps identify disease trends early",
      category: "Prevention",
    },
    {
      icon: Users,
      title: "Community Empowerment",
      description: "Self-reporting via mobile apps enables proactive health management",
      category: "Social Impact",
    },
    {
      icon: DollarSign,
      title: "Cost-Effective Healthcare",
      description: "Low-cost sensors and open-source platforms cut expenses",
      category: "Economic",
    },
  ]

  const benefits = [
    {
      title: "Affordable Healthcare Delivery",
      description:
        "Use of low-cost sensors and open-source platforms cuts expenses while expanding access to underserved regions",
    },
    {
      title: "Optimized Resource Allocation",
      description: "Real-time alerts help prioritize healthcare interventions, reducing unnecessary resource wastage",
    },
    {
      title: "Sustainable Development",
      description: "Supporting government health initiatives and CSR programs aligns with broader social goals",
    },
  ]

  const challenges = [
    {
      title: "Connectivity Barriers",
      description: "Limited internet access in rural areas may delay data synchronization and alerts",
      solution: "Offline-first design with local caching",
    },
    {
      title: "Training & Maintenance",
      description: "Ensuring proper use of devices and maintaining sensors in harsh conditions",
      solution: "Community training programs and local support",
    },
  ]

  return (
    <section id="impact" className="py-20 gradient-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-6">
            IMPACT & BENEFITS
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 text-balance">
            Transforming Rural Healthcare
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            AquaGuard delivers measurable impact across health, social, and economic dimensions while addressing key
            implementation challenges.
          </p>
        </div>

        {/* Impact Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {impacts.map((impact, index) => (
            <Card
              key={index}
              className="gradient-card border-border/50 hover:shadow-lg transition-all duration-300 cursor-pointer group text-center"
              onClick={() => scrollToSection("research")}
            >
              <CardHeader>
                <div className="w-16 h-16 gradient-accent rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <impact.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <Badge variant="outline" className="mb-2 text-xs">
                  {impact.category}
                </Badge>
                <CardTitle className="text-lg text-foreground">{impact.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{impact.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Benefits & Challenges */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Benefits */}
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-6">Key Benefits</h3>
            <div className="space-y-6">
              {benefits.map((benefit, index) => (
                <Card key={index} className="gradient-card border-border/50">
                  <CardContent className="p-6">
                    <h4 className="font-semibold text-foreground mb-2">{benefit.title}</h4>
                    <p className="text-muted-foreground text-sm">{benefit.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Challenges */}
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-6">Challenges & Solutions</h3>
            <div className="space-y-6">
              {challenges.map((challenge, index) => (
                <Card key={index} className="gradient-card border-border/50">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-3 mb-3">
                      <AlertTriangle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                      <h4 className="font-semibold text-foreground">{challenge.title}</h4>
                    </div>
                    <p className="text-muted-foreground text-sm mb-3">{challenge.description}</p>
                    <div className="bg-accent/10 rounded-lg p-3">
                      <p className="text-sm text-accent font-medium">Solution: {challenge.solution}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Impact Summary */}
        <Card className="gradient-card border-border/50 shadow-lg">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-foreground">Environmental & Social Impact</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="bg-primary/10 rounded-lg p-4">
                  <h4 className="font-semibold text-foreground mb-2">Health Resilience</h4>
                  <p className="text-sm text-muted-foreground">
                    Protecting vulnerable populations and improving overall health outcomes through continuous
                    monitoring
                  </p>
                </div>

                <div className="bg-accent/10 rounded-lg p-4">
                  <h4 className="font-semibold text-foreground mb-2">Community Trust</h4>
                  <p className="text-sm text-muted-foreground">
                    Building trust through local participation and transparent health management
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-secondary/10 rounded-lg p-4">
                  <h4 className="font-semibold text-foreground mb-2">Resource Efficiency</h4>
                  <p className="text-sm text-muted-foreground">
                    Optimizing healthcare delivery and reducing wastage through data-driven decisions
                  </p>
                </div>

                <div className="bg-primary/5 rounded-lg p-4">
                  <h4 className="font-semibold text-foreground mb-2">Sustainable Goals</h4>
                  <p className="text-sm text-muted-foreground">
                    Aligning with government initiatives and CSR programs for long-term impact
                  </p>
                </div>
              </div>
            </div>

            <div className="text-center mt-8 pt-6 border-t border-border">
              <Button
                onClick={() => scrollToSection("research")}
                className="gradient-accent text-primary-foreground hover:opacity-90"
              >
                View Research & References
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
