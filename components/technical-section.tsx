"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Code, Cpu, Smartphone, Shield, Database, Zap, ArrowRight } from "lucide-react"

export function TechnicalSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const technologies = [
    {
      category: "Programming Languages",
      icon: Code,
      items: ["Python (AI)", "Java/Kotlin (Android)", "Flutter (Cross-platform)"],
      color: "bg-blue-500/10 text-blue-600",
    },
    {
      category: "Frameworks & Libraries",
      icon: Cpu,
      items: ["TensorFlow", "PyTorch – AI models", "Firebase – Data sync", "Apache Kafka – Event streaming"],
      color: "bg-green-500/10 text-green-600",
    },
    {
      category: "Hardware",
      icon: Smartphone,
      items: [
        "IoT Sensors – Water quality monitoring",
        "Android Devices – Reporting and storage",
        "Test Kits – Field contamination checks",
      ],
      color: "bg-purple-500/10 text-purple-600",
    },
    {
      category: "APIs & Services",
      icon: Shield,
      items: [
        "Local caching – Offline-first operation",
        "Anomaly Detection – AI-powered alerts",
        "Secure Storage – Android TEE, encryption with RSA",
      ],
      color: "bg-orange-500/10 text-orange-600",
    },
  ]

  const architectureFeatures = [
    {
      title: "Edge Computing",
      description: "Local processing reduces latency and enables offline operation",
      icon: Cpu,
    },
    {
      title: "Data Synchronization",
      description: "Smart sync when connectivity is available, local storage when offline",
      icon: Database,
    },
    {
      title: "Real-time Analytics",
      description: "Continuous monitoring and instant alert generation",
      icon: Zap,
    },
  ]

  return (
    <section id="technical" className="py-20 gradient-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-6">
            TECHNICAL APPROACH
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 text-balance">Technologies to be Used</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            A comprehensive technology stack designed for reliability, scalability, and offline-first operation in
            challenging environments.
          </p>
        </div>

        {/* Technology Stack Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {technologies.map((tech, index) => (
            <Card
              key={index}
              className="gradient-card border-border/50 hover:shadow-lg transition-all duration-300 cursor-pointer group"
              onClick={() => scrollToSection("feasibility")}
            >
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div
                    className={`w-12 h-12 rounded-lg flex items-center justify-center ${tech.color} group-hover:scale-110 transition-transform`}
                  >
                    <tech.icon className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-lg text-foreground">{tech.category}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {tech.items.map((item, itemIndex) => (
                    <div key={itemIndex} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                      <span className="text-sm text-muted-foreground">{item}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* System Architecture */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-6">System Architecture</h3>
            <p className="text-muted-foreground mb-8">
              AquaGuard employs a pioneering health surveillance platform that synergizes edge-computing, low-cost IoT
              sensors, and AI algorithms within an offline-first framework.
            </p>

            <div className="space-y-6">
              {architectureFeatures.map((feature, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="w-12 h-12 gradient-accent rounded-lg flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">{feature.title}</h4>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <Button
              onClick={() => scrollToSection("feasibility")}
              className="mt-8 gradient-accent text-primary-foreground hover:opacity-90"
            >
              View Feasibility Analysis
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <Card className="gradient-card border-border/50 shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl text-foreground">Key Technical Features</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="bg-primary/10 rounded-lg p-4">
                  <h4 className="font-semibold text-foreground mb-2">Offline-First Design</h4>
                  <p className="text-sm text-muted-foreground">
                    Ensures uninterrupted disease monitoring without backend reliance
                  </p>
                </div>

                <div className="bg-accent/10 rounded-lg p-4">
                  <h4 className="font-semibold text-foreground mb-2">Adaptive Risk Assessment</h4>
                  <p className="text-sm text-muted-foreground">
                    Leverages environmental data and behavioral inputs to modulate alert thresholds
                  </p>
                </div>

                <div className="bg-secondary/10 rounded-lg p-4">
                  <h4 className="font-semibold text-foreground mb-2">Data Privacy</h4>
                  <p className="text-sm text-muted-foreground">
                    Decentralized processing enhances privacy and enables real-time health management
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">24/7</div>
                  <div className="text-xs text-muted-foreground">Monitoring</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-accent">Real-time</div>
                  <div className="text-xs text-muted-foreground">Alerts</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Technical Readiness */}
        <Card className="gradient-card border-border/50 shadow-lg">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-foreground">Technical Readiness</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 gradient-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-primary-foreground" />
                </div>
                <h4 className="font-semibold text-foreground mb-2">AI-Powered Models</h4>
                <p className="text-sm text-muted-foreground">
                  Disease prediction models refined for rural environments
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 gradient-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <Database className="w-8 h-8 text-primary-foreground" />
                </div>
                <h4 className="font-semibold text-foreground mb-2">Offline-First Design</h4>
                <p className="text-sm text-muted-foreground">Continuous operation despite weak networks</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 gradient-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-8 h-8 text-primary-foreground" />
                </div>
                <h4 className="font-semibold text-foreground mb-2">Community Integration</h4>
                <p className="text-sm text-muted-foreground">Utilizes existing health workers and local volunteers</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
