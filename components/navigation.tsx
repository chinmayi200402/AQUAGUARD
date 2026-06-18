"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setIsMenuOpen(false)
    }
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 gradient-hero rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">A</span>
            </div>
            <span className="font-bold text-xl text-gradient">AquaGuard</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection("problem")}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Problem
            </button>
            <button
              onClick={() => scrollToSection("solution")}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Solution
            </button>
            <button
              onClick={() => scrollToSection("technical")}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Technical
            </button>
            <button
              onClick={() => scrollToSection("impact")}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Impact
            </button>
            <Button
              onClick={() => scrollToSection("team")}
              className="gradient-accent text-primary-foreground hover:opacity-90"
            >
              Team JalSuraksha
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button variant="ghost" size="sm" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col space-y-4">
              <button
                onClick={() => scrollToSection("problem")}
                className="text-left text-muted-foreground hover:text-foreground transition-colors"
              >
                Problem
              </button>
              <button
                onClick={() => scrollToSection("solution")}
                className="text-left text-muted-foreground hover:text-foreground transition-colors"
              >
                Solution
              </button>
              <button
                onClick={() => scrollToSection("technical")}
                className="text-left text-muted-foreground hover:text-foreground transition-colors"
              >
                Technical
              </button>
              <button
                onClick={() => scrollToSection("impact")}
                className="text-left text-muted-foreground hover:text-foreground transition-colors"
              >
                Impact
              </button>
              <Button
                onClick={() => scrollToSection("team")}
                className="gradient-accent text-primary-foreground hover:opacity-90 w-fit"
              >
                Team JalSuraksha
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
