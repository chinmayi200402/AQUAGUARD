"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Users, Award, Target, Mail, Phone, MapPin } from "lucide-react"

export function TeamFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <section id="team" className="py-20 gradient-hero">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Team Section */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-6 bg-primary-foreground/20 text-primary-foreground">
            TEAM JALSURAKSHA
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold text-primary-foreground mb-6 text-balance">
            Smart India Hackathon 2025
          </h2>
          <p className="text-xl text-primary-foreground/80 max-w-3xl mx-auto text-pretty">
            Dedicated to transforming rural healthcare through innovative technology solutions and community
            empowerment.
          </p>
        </div>

        {/* Team Info Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card className="bg-primary-foreground/10 backdrop-blur-sm border-primary-foreground/20">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-primary-foreground/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-primary-foreground" />
              </div>
              <CardTitle className="text-primary-foreground">Problem Statement</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <div className="space-y-2">
                <p className="text-primary-foreground/80 text-sm">ID: SIH25001</p>
                <p className="text-primary-foreground/80 text-sm">Category: Software</p>
                <p className="text-primary-foreground/80 text-sm">Theme: MedTech / BioTech / HealthTech</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-primary-foreground/10 backdrop-blur-sm border-primary-foreground/20">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-primary-foreground/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-primary-foreground" />
              </div>
              <CardTitle className="text-primary-foreground">Team JalSuraksha</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <div className="space-y-2">
                <p className="text-primary-foreground/80 text-sm">Innovative Healthcare Solutions</p>
                <p className="text-primary-foreground/80 text-sm">Rural Community Focus</p>
                <p className="text-primary-foreground/80 text-sm">AI-Powered Technology</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-primary-foreground/10 backdrop-blur-sm border-primary-foreground/20">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-primary-foreground/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-primary-foreground" />
              </div>
              <CardTitle className="text-primary-foreground">AquaGuard System</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <div className="space-y-2">
                <p className="text-primary-foreground/80 text-sm">Water Quality Monitoring</p>
                <p className="text-primary-foreground/80 text-sm">Disease Prevention</p>
                <p className="text-primary-foreground/80 text-sm">Community Empowerment</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Contact & Action */}
        <div className="text-center">
          <Card className="bg-primary-foreground/10 backdrop-blur-sm border-primary-foreground/20 max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle className="text-2xl text-primary-foreground">Ready to Transform Rural Healthcare?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-primary-foreground/80">
                Join us in revolutionizing community health monitoring and early disease detection in rural Northeast
                India.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  onClick={scrollToTop}
                  className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
                >
                  Explore Solution Again
                </Button>
                <Button
                  variant="outline"
                  className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
                >
                  Contact Team
                </Button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-primary-foreground/20">
                <div className="flex items-center justify-center gap-2 text-primary-foreground/80">
                  <Mail className="w-4 h-4" />
                  <span className="text-sm">team@jalsuraksha.in</span>
                </div>
                <div className="flex items-center justify-center gap-2 text-primary-foreground/80">
                  <Phone className="w-4 h-4" />
                  <span className="text-sm">+91 98765 43210</span>
                </div>
                <div className="flex items-center justify-center gap-2 text-primary-foreground/80">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">Northeast India</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Footer */}
        <div className="text-center mt-16 pt-8 border-t border-primary-foreground/20">
          <p className="text-primary-foreground/60 text-sm">
            © 2025 Team JalSuraksha • Smart India Hackathon 2025 • AquaGuard - Empowering Communities to Prevent
            Water-Borne Diseases
          </p>
        </div>
      </div>
    </section>
  )
}
