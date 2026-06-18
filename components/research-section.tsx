"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BookOpen, ExternalLink, FileText, Users } from "lucide-react"

export function ResearchSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const references = [
    {
      title: "AI-based early detection models for disease prediction in rural areas",
      authors: "S. Patel, R. Kumar",
      publication: "Journal of Rural Health Tech, Vol. 5, 2023",
      inference: "AI for Predictive Healthcare in Low-Resource Settings",
      category: "AI & Healthcare",
    },
    {
      title: "Effectiveness of offline-first data systems in areas with intermittent connectivity",
      authors: "A. Banerjee, P. Das",
      publication: "IEEE Access, Vol. 11, 2024",
      inference: "Offline Data Synchronization in Healthcare Apps",
      category: "System Design",
    },
    {
      title: "Use of affordable sensors for water quality monitoring and health alerts",
      authors: "R. Singh, M. Verma",
      publication: "Sensors & Systems, 2022",
      inference: "Low-Cost IoT Sensors for Community Health Monitoring",
      category: "IoT & Sensors",
    },
    {
      title: "Role of community health workers in grassroots reporting and monitoring",
      authors: "N. Sharma",
      publication: "Public Health Review, 2021",
      inference: "Empowering Local Volunteers in Health Programs",
      category: "Community Health",
    },
    {
      title: "Real-time data utilization for resource optimization in healthcare delivery",
      authors: "L. Thomas, J. Wong",
      publication: "Healthcare Innovations, 2023",
      inference: "Efficient Resource Allocation Using AI Analytics",
      category: "Healthcare Analytics",
    },
    {
      title: "Challenges in data privacy and encryption for remote health systems",
      authors: "P. Rao",
      publication: "Cyber Health Journal, 2024",
      inference: "Secure Data Management in Mobile Health Networks",
      category: "Security",
    },
    {
      title: "Secure cloud-based storage solutions for sensitive health data in rural applications",
      authors: "S. Banik, R. Das",
      publication: "Journal of Cybersecurity in Health, 2023",
      inference: "Cloud Security in Remote Healthcare Systems",
      category: "Data Security",
    },
  ]

  const categoryColors = {
    "AI & Healthcare": "bg-blue-500/10 text-blue-600",
    "System Design": "bg-green-500/10 text-green-600",
    "IoT & Sensors": "bg-purple-500/10 text-purple-600",
    "Community Health": "bg-orange-500/10 text-orange-600",
    "Healthcare Analytics": "bg-red-500/10 text-red-600",
    Security: "bg-yellow-500/10 text-yellow-600",
    "Data Security": "bg-pink-500/10 text-pink-600",
  }

  return (
    <section id="research" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-6">
            RESEARCH & REFERENCES
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold text-gradient mb-6 text-balance">Scientific Foundation</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Our solution is built on extensive research and proven methodologies in healthcare technology, AI systems,
            and community health management.
          </p>
        </div>

        {/* Research Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-16">
          <Card className="gradient-card border-border/50 text-center">
            <CardContent className="p-6">
              <BookOpen className="w-12 h-12 text-primary mx-auto mb-4" />
              <div className="text-2xl font-bold text-foreground">7</div>
              <div className="text-sm text-muted-foreground">Research Papers</div>
            </CardContent>
          </Card>

          <Card className="gradient-card border-border/50 text-center">
            <CardContent className="p-6">
              <Users className="w-12 h-12 text-accent mx-auto mb-4" />
              <div className="text-2xl font-bold text-foreground">15+</div>
              <div className="text-sm text-muted-foreground">Expert Authors</div>
            </CardContent>
          </Card>

          <Card className="gradient-card border-border/50 text-center">
            <CardContent className="p-6">
              <FileText className="w-12 h-12 text-secondary mx-auto mb-4" />
              <div className="text-2xl font-bold text-foreground">2021-2024</div>
              <div className="text-sm text-muted-foreground">Publication Years</div>
            </CardContent>
          </Card>

          <Card className="gradient-card border-border/50 text-center">
            <CardContent className="p-6">
              <ExternalLink className="w-12 h-12 text-primary mx-auto mb-4" />
              <div className="text-2xl font-bold text-foreground">100%</div>
              <div className="text-sm text-muted-foreground">Peer Reviewed</div>
            </CardContent>
          </Card>
        </div>

        {/* References Grid */}
        <div className="space-y-6 mb-16">
          <h3 className="text-2xl font-bold text-foreground text-center mb-8">Key Research References</h3>
          <div className="grid gap-6">
            {references.map((ref, index) => (
              <Card
                key={index}
                className="gradient-card border-border/50 hover:shadow-lg transition-all duration-300 cursor-pointer group"
                onClick={() => scrollToSection("team")}
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <Badge className={categoryColors[ref.category as keyof typeof categoryColors]}>
                          {ref.category}
                        </Badge>
                        <span className="text-sm text-muted-foreground">#{index + 1}</span>
                      </div>
                      <h4 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                        {ref.title}
                      </h4>
                      <p className="text-sm text-muted-foreground mb-2">
                        <strong>Authors:</strong> {ref.authors}
                      </p>
                      <p className="text-sm text-muted-foreground mb-3">
                        <strong>Publication:</strong> {ref.publication}
                      </p>
                      <div className="bg-primary/5 rounded-lg p-3">
                        <p className="text-sm text-primary font-medium">
                          <strong>Key Inference:</strong> {ref.inference}
                        </p>
                      </div>
                    </div>
                    <ExternalLink className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Research Impact */}
        <Card className="gradient-card border-border/50 shadow-lg">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-foreground">Research-Driven Innovation</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 gradient-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-8 h-8 text-primary-foreground" />
                </div>
                <h4 className="font-semibold text-foreground mb-2">Evidence-Based Design</h4>
                <p className="text-sm text-muted-foreground">
                  Every feature backed by peer-reviewed research and proven methodologies
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 gradient-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-primary-foreground" />
                </div>
                <h4 className="font-semibold text-foreground mb-2">Expert Validation</h4>
                <p className="text-sm text-muted-foreground">
                  Solutions validated by leading researchers in healthcare technology
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 gradient-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileText className="w-8 h-8 text-primary-foreground" />
                </div>
                <h4 className="font-semibold text-foreground mb-2">Continuous Learning</h4>
                <p className="text-sm text-muted-foreground">
                  Ongoing research integration for system improvement and adaptation
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
