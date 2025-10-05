"use client"

import type { ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

interface SectionLayoutProps {
  title: string
  description?: string
  children: ReactNode
  onNext?: () => void
  showNext?: boolean
}

export function SectionLayout({ title, description, children, onNext, showNext = true }: SectionLayoutProps) {
  return (
    <div className="min-h-screen pt-20 lg:pt-8 px-4 sm:px-6 lg:px-8 pb-12">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 text-balance">{title}</h1>
          {description && <p className="text-lg text-muted-foreground text-pretty">{description}</p>}
        </div>

        {/* Content */}
        <div className="space-y-8">{children}</div>

        {/* Next Button */}
        {showNext && onNext && (
          <div className="mt-12 flex justify-end">
            <Button onClick={onNext} size="lg" className="gap-2">
              Next Section
              <ArrowRight className="h-5 w-5" />
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
