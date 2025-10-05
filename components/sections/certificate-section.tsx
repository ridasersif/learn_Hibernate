"use client"

import { useState, useRef } from "react"
import { SectionLayout } from "@/components/section-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Award, Download } from "lucide-react"

interface CertificateSectionProps {
  onComplete: () => void
  quizScore: number | null
}

export function CertificateSection({ onComplete, quizScore }: CertificateSectionProps) {
  const [name, setName] = useState("")
  const [showCertificate, setShowCertificate] = useState(false)
  const certificateRef = useRef<HTMLDivElement>(null)

  const handleGenerate = () => {
    if (name.trim()) {
      setShowCertificate(true)
      onComplete()
    }
  }

  const handleDownload = () => {
    // In a real application, you would use html2canvas or similar library
    alert("In a production app, this would download the certificate as a PDF or image!")
  }

  const today = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  const passed = quizScore !== null && quizScore >= 7

  return (
    <SectionLayout
      title="Certificate of Completion"
      description="Congratulations on completing the Hibernate learning course!"
      showNext={false}
    >
      {!showCertificate ? (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-6 w-6 text-accent" />
              Generate Your Certificate
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {quizScore !== null && (
              <div
                className={`p-4 rounded-lg ${passed ? "bg-secondary/10 border border-secondary/20" : "bg-destructive/10 border border-destructive/20"}`}
              >
                <p className="text-sm text-foreground font-semibold mb-1">
                  Quiz Score: {quizScore}/10 ({Math.round((quizScore / 10) * 100)}%)
                </p>
                <p className="text-sm text-muted-foreground">
                  {passed
                    ? "✅ Congratulations! You passed the quiz and earned your certificate!"
                    : "❌ You need at least 70% to earn a certificate. Review the material and try again!"}
                </p>
              </div>
            )}

            {(quizScore === null || passed) && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="name">Enter Your Full Name</Label>
                  <Input
                    id="name"
                    placeholder="John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="text-lg"
                  />
                </div>

                <Button
                  onClick={handleGenerate}
                  disabled={!name.trim()}
                  size="lg"
                  className="w-full bg-secondary hover:bg-secondary/90"
                >
                  Generate Certificate
                </Button>
              </>
            )}
          </CardContent>
        </Card>
      ) : (
        <>
          <Card ref={certificateRef} className="overflow-hidden">
            <div className="bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 p-8 sm:p-12">
              <div className="border-8 border-primary/20 rounded-lg p-8 sm:p-12 bg-card">
                <div className="text-center space-y-6">
                  {/* Header */}
                  <div className="space-y-2">
                    <Award className="h-16 w-16 text-accent mx-auto" />
                    <h2 className="text-3xl sm:text-4xl font-bold text-primary">Certificate of Completion</h2>
                    <div className="h-1 w-32 bg-gradient-to-r from-primary via-secondary to-accent mx-auto rounded-full" />
                  </div>

                  {/* Body */}
                  <div className="space-y-4 py-6">
                    <p className="text-lg text-muted-foreground">This is to certify that</p>
                    <p className="text-3xl sm:text-4xl font-bold text-foreground px-4 py-2 border-b-2 border-primary/30">
                      {name}
                    </p>
                    <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                      has successfully completed the comprehensive course on
                    </p>
                    <p className="text-2xl sm:text-3xl font-bold text-secondary">Hibernate ORM Framework</p>
                    <p className="text-base text-muted-foreground leading-relaxed max-w-2xl mx-auto pt-4">
                      Demonstrating proficiency in Object-Relational Mapping, entity management, HQL queries,
                      transaction handling, and building real-world Java applications with Hibernate.
                    </p>
                  </div>

                  {/* Footer */}
                  <div className="pt-8 space-y-4">
                    <div className="flex items-center justify-center gap-8 flex-wrap">
                      <div className="text-center">
                        <div className="h-px w-32 bg-border mb-2" />
                        <p className="text-sm font-semibold text-foreground">Date</p>
                        <p className="text-sm text-muted-foreground">{today}</p>
                      </div>
                      {quizScore !== null && (
                        <div className="text-center">
                          <div className="h-px w-32 bg-border mb-2" />
                          <p className="text-sm font-semibold text-foreground">Score</p>
                          <p className="text-sm text-muted-foreground">
                            {quizScore}/10 ({Math.round((quizScore / 10) * 100)}%)
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground pt-4">
                      <Award className="h-4 w-4" />
                      <span>Hibernate Learning Platform</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          <div className="flex justify-center">
            <Button onClick={handleDownload} size="lg" className="gap-2">
              <Download className="h-5 w-5" />
              Download Certificate
            </Button>
          </div>

          <Card className="bg-secondary/10 border-secondary/20">
            <CardContent className="pt-6">
              <p className="text-center text-foreground leading-relaxed">
                🎉 <strong>Congratulations!</strong> You've completed the Hibernate learning journey. Keep practicing
                and building amazing applications with Hibernate!
              </p>
            </CardContent>
          </Card>
        </>
      )}
    </SectionLayout>
  )
}
