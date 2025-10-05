"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Check, BookOpen } from "lucide-react"
import { cn } from "@/lib/utils"

interface NavigationProps {
  sections: Array<{ id: string; title: string }>
  activeSection: string
  completedSections: string[]
  onSectionChange: (id: string) => void
}

export function Navigation({ sections, activeSection, completedSections, onSectionChange }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {/* Mobile Menu Button */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-card border-b border-border p-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BookOpen className="h-6 w-6 text-primary" />
          <h1 className="text-lg font-bold text-foreground">Hibernate Learning</h1>
        </div>
        <Button variant="ghost" size="icon" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </Button>
      </div>

      {/* Sidebar Navigation */}
      <aside
        className={cn(
          "fixed top-0 left-0 z-40 h-screen w-64 bg-card border-r border-border transition-transform duration-300",
          "lg:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="h-full flex flex-col">
          {/* Header */}
          <div className="p-6 border-b border-border">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-primary flex items-center justify-center">
                <BookOpen className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Hibernate</h1>
                <p className="text-sm text-muted-foreground">Java ORM Framework</p>
              </div>
            </div>
          </div>

          {/* Navigation Items */}
          <nav className="flex-1 overflow-y-auto p-4">
            <ul className="space-y-2">
              {sections.map((section, index) => {
                const isActive = activeSection === section.id
                const isCompleted = completedSections.includes(section.id)

                return (
                  <li key={section.id}>
                    <button
                      onClick={() => {
                        onSectionChange(section.id)
                        setIsOpen(false)
                      }}
                      className={cn(
                        "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors",
                        isActive ? "bg-primary text-primary-foreground" : "hover:bg-muted text-foreground",
                      )}
                    >
                      <div
                        className={cn(
                          "flex items-center justify-center h-6 w-6 rounded-full text-xs font-semibold",
                          isActive
                            ? "bg-primary-foreground text-primary"
                            : isCompleted
                              ? "bg-secondary text-secondary-foreground"
                              : "bg-muted text-muted-foreground",
                        )}
                      >
                        {isCompleted ? <Check className="h-4 w-4" /> : index + 1}
                      </div>
                      <span className="font-medium">{section.title}</span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-border">
            <div className="text-sm text-muted-foreground text-center">
              <p className="font-semibold text-foreground mb-1">Progress</p>
              <p>
                {completedSections.length} / {sections.length} sections
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {isOpen && <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={() => setIsOpen(false)} />}
    </>
  )
}
