"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { IntroSection } from "@/components/sections/intro-section"
import { CoreConceptsSection } from "@/components/sections/core-concepts-section"
import { SetupSection } from "@/components/sections/setup-section"
import { CrudSection } from "@/components/sections/crud-section"
import { EntityMappingSection } from "@/components/sections/entity-mapping-section"
import { TransactionsSection } from "@/components/sections/transactions-section"
import { HqlSection } from "@/components/sections/hql-section"
import { PracticalExampleSection } from "@/components/sections/practical-example-section"
import { SummarySection } from "@/components/sections/summary-section"
import { QuizSection } from "@/components/sections/quiz-section"
import { CertificateSection } from "@/components/sections/certificate-section"

export default function HibernateLearningPlatform() {
  const [activeSection, setActiveSection] = useState("intro")
  const [completedSections, setCompletedSections] = useState<string[]>([])
  const [quizScore, setQuizScore] = useState<number | null>(null)

  const sections = [
    { id: "intro", title: "Introduction", component: IntroSection },
    { id: "concepts", title: "Core Concepts", component: CoreConceptsSection },
    { id: "setup", title: "Setup", component: SetupSection },
    { id: "crud", title: "CRUD Operations", component: CrudSection },
    { id: "mapping", title: "Entity Mapping", component: EntityMappingSection },
    { id: "transactions", title: "Transactions", component: TransactionsSection },
    { id: "hql", title: "HQL & Queries", component: HqlSection },
    { id: "example", title: "Practical Example", component: PracticalExampleSection },
    { id: "summary", title: "Summary", component: SummarySection },
    { id: "quiz", title: "Quiz", component: QuizSection },
    { id: "certificate", title: "Certificate", component: CertificateSection },
  ]

  const markSectionComplete = (sectionId: string) => {
    if (!completedSections.includes(sectionId)) {
      setCompletedSections([...completedSections, sectionId])
    }
  }

  const ActiveComponent = sections.find((s) => s.id === activeSection)?.component || IntroSection

  return (
    <div className="min-h-screen bg-background">
      <Navigation
        sections={sections}
        activeSection={activeSection}
        completedSections={completedSections}
        onSectionChange={setActiveSection}
      />

      <main className="lg:ml-64">
        <ActiveComponent
          onComplete={() => markSectionComplete(activeSection)}
          onNext={() => {
            const currentIndex = sections.findIndex((s) => s.id === activeSection)
            if (currentIndex < sections.length - 1) {
              markSectionComplete(activeSection)
              setActiveSection(sections[currentIndex + 1].id)
            }
          }}
          quizScore={quizScore}
          setQuizScore={setQuizScore}
        />
      </main>
    </div>
  )
}
