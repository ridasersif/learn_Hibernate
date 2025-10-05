"use client"

import { useState } from "react"
import { SectionLayout } from "@/components/section-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { CheckCircle2, XCircle, Trophy } from "lucide-react"

interface QuizSectionProps {
  onNext: () => void
  onComplete: () => void
  setQuizScore: (score: number) => void
}

const quizQuestions = [
  {
    question: "What is Hibernate?",
    options: [
      "A Java web framework",
      "An Object-Relational Mapping (ORM) framework",
      "A database management system",
      "A testing framework",
    ],
    correct: 1,
  },
  {
    question: "Which annotation marks a class as a Hibernate entity?",
    options: ["@Table", "@Entity", "@Model", "@Persistent"],
    correct: 1,
  },
  {
    question: "What does the @Id annotation represent?",
    options: ["A foreign key", "A unique constraint", "The primary key", "An index"],
    correct: 2,
  },
  {
    question: "Which method is used to save a new entity in Hibernate?",
    options: ["insert()", "save()", "create()", "add()"],
    correct: 1,
  },
  {
    question: "What is HQL?",
    options: [
      "Hibernate Query Language - an object-oriented query language",
      "HTML Query Language",
      "Hybrid Query Language",
      "High-level Query Language",
    ],
    correct: 0,
  },
  {
    question: "Which relationship annotation is used for a one-to-many association?",
    options: ["@OneToOne", "@OneToMany", "@ManyToOne", "@ManyToMany"],
    correct: 1,
  },
  {
    question: "What is the purpose of a Transaction in Hibernate?",
    options: [
      "To connect to the database",
      "To ensure ACID properties for database operations",
      "To cache query results",
      "To validate entity data",
    ],
    correct: 1,
  },
  {
    question: "What does the SessionFactory do?",
    options: ["Creates database tables", "Executes SQL queries", "Creates Session objects", "Manages transactions"],
    correct: 2,
  },
  {
    question: "Which configuration property controls automatic schema generation?",
    options: ["hibernate.auto.schema", "hibernate.hbm2ddl.auto", "hibernate.schema.generate", "hibernate.ddl.auto"],
    correct: 1,
  },
  {
    question: "What is the main advantage of Hibernate over JDBC?",
    options: [
      "Faster execution",
      "Less memory usage",
      "Automatic object-relational mapping and less boilerplate code",
      "Better security",
    ],
    correct: 2,
  },
]

export function QuizSection({ onNext, onComplete, setQuizScore }: QuizSectionProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>(new Array(quizQuestions.length).fill(-1))
  const [showResults, setShowResults] = useState(false)

  const handleAnswerSelect = (answerIndex: number) => {
    const newAnswers = [...selectedAnswers]
    newAnswers[currentQuestion] = answerIndex
    setSelectedAnswers(newAnswers)
  }

  const handleNext = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const handleSubmit = () => {
    const score = selectedAnswers.reduce((acc, answer, index) => {
      return answer === quizQuestions[index].correct ? acc + 1 : acc
    }, 0)
    setQuizScore(score)
    setShowResults(true)
    onComplete()
  }

  const calculateScore = () => {
    return selectedAnswers.reduce((acc, answer, index) => {
      return answer === quizQuestions[index].correct ? acc + 1 : acc
    }, 0)
  }

  const score = calculateScore()
  const percentage = Math.round((score / quizQuestions.length) * 100)

  if (showResults) {
    return (
      <SectionLayout title="Quiz Results" description="See how well you understood Hibernate concepts" onNext={onNext}>
        <Card className="bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-2xl">
              <Trophy className="h-8 w-8 text-accent" />
              Your Score
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center space-y-4">
              <div className="text-6xl font-bold text-primary">
                {score}/{quizQuestions.length}
              </div>
              <div className="text-2xl font-semibold text-foreground">{percentage}% Correct</div>
              <div className="text-lg text-muted-foreground">
                {percentage >= 80 ? "🎉 Excellent work!" : percentage >= 60 ? "👍 Good job!" : "📚 Keep learning!"}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Review Your Answers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {quizQuestions.map((q, index) => {
                const isCorrect = selectedAnswers[index] === q.correct
                return (
                  <div key={index} className="space-y-2">
                    <div className="flex items-start gap-2">
                      {isCorrect ? (
                        <CheckCircle2 className="h-5 w-5 text-secondary flex-shrink-0 mt-1" />
                      ) : (
                        <XCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-1" />
                      )}
                      <div className="flex-1">
                        <p className="font-semibold text-foreground mb-2">
                          {index + 1}. {q.question}
                        </p>
                        <div className="space-y-1 text-sm">
                          <p className="text-muted-foreground">
                            Your answer:{" "}
                            <span className={isCorrect ? "text-secondary font-medium" : "text-destructive font-medium"}>
                              {q.options[selectedAnswers[index]]}
                            </span>
                          </p>
                          {!isCorrect && (
                            <p className="text-secondary">
                              Correct answer: <span className="font-medium">{q.options[q.correct]}</span>
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </SectionLayout>
    )
  }

  const question = quizQuestions[currentQuestion]
  const isAnswered = selectedAnswers[currentQuestion] !== -1
  const allAnswered = selectedAnswers.every((answer) => answer !== -1)

  return (
    <SectionLayout
      title="Test Your Knowledge"
      description="Answer these questions to test your understanding of Hibernate"
      showNext={false}
    >
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>
              Question {currentQuestion + 1} of {quizQuestions.length}
            </CardTitle>
            <div className="text-sm text-muted-foreground">
              {selectedAnswers.filter((a) => a !== -1).length} / {quizQuestions.length} answered
            </div>
          </div>
          <div className="w-full bg-muted rounded-full h-2 mt-4">
            <div
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%` }}
            />
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="text-xl font-semibold text-foreground mb-4">{question.question}</h3>

            <RadioGroup
              value={selectedAnswers[currentQuestion].toString()}
              onValueChange={(value) => handleAnswerSelect(Number.parseInt(value))}
            >
              <div className="space-y-3">
                {question.options.map((option, index) => (
                  <div
                    key={index}
                    className={`flex items-center space-x-3 border rounded-lg p-4 cursor-pointer transition-colors ${
                      selectedAnswers[currentQuestion] === index
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50 hover:bg-muted/50"
                    }`}
                  >
                    <RadioGroupItem value={index.toString()} id={`q${currentQuestion}-option${index}`} />
                    <Label
                      htmlFor={`q${currentQuestion}-option${index}`}
                      className="flex-1 cursor-pointer text-foreground"
                    >
                      {option}
                    </Label>
                  </div>
                ))}
              </div>
            </RadioGroup>
          </div>

          <div className="flex items-center justify-between pt-4">
            <Button variant="outline" onClick={handlePrevious} disabled={currentQuestion === 0}>
              Previous
            </Button>

            <div className="flex gap-2">
              {currentQuestion < quizQuestions.length - 1 ? (
                <Button onClick={handleNext} disabled={!isAnswered}>
                  Next Question
                </Button>
              ) : (
                <Button onClick={handleSubmit} disabled={!allAnswered} className="bg-secondary hover:bg-secondary/90">
                  Submit Quiz
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Progress Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {quizQuestions.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentQuestion(index)}
                className={`h-10 w-10 rounded-lg font-semibold text-sm transition-colors ${
                  index === currentQuestion
                    ? "bg-primary text-primary-foreground"
                    : selectedAnswers[index] !== -1
                      ? "bg-secondary text-secondary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {index + 1}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>
    </SectionLayout>
  )
}
