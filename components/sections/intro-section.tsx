import { SectionLayout } from "@/components/section-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Database, Zap, Shield, Code } from "lucide-react"

interface IntroSectionProps {
  onNext: () => void
  onComplete: () => void
}

export function IntroSection({ onNext, onComplete }: IntroSectionProps) {
  return (
    <SectionLayout
      title="Introduction to Hibernate"
      description="Learn what Hibernate is, why it's used, and its advantages over plain JDBC"
      onNext={onNext}
    >
      {/* What is Hibernate */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database className="h-6 w-6 text-primary" />
            What is Hibernate?
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-foreground leading-relaxed">
            Hibernate is a powerful, high-performance Object-Relational Mapping (ORM) framework for Java. It simplifies
            database interactions by mapping Java objects to database tables, allowing developers to work with objects
            instead of writing complex SQL queries.
          </p>
          <div className="bg-secondary/10 border border-secondary/20 rounded-lg p-4">
            <p className="text-sm text-foreground font-medium">
              💡 <strong>Key Point:</strong> Hibernate acts as a bridge between your Java application and the database,
              handling all the complex SQL operations behind the scenes.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Why Use Hibernate */}
      <Card>
        <CardHeader>
          <CardTitle>Why Use Hibernate?</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex gap-3">
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Zap className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Productivity</h3>
                <p className="text-sm text-muted-foreground">Write less boilerplate code and focus on business logic</p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="h-10 w-10 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                <Database className="h-5 w-5 text-secondary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Database Independence</h3>
                <p className="text-sm text-muted-foreground">Switch databases without changing your code</p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="h-10 w-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                <Shield className="h-5 w-5 text-accent" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Automatic SQL</h3>
                <p className="text-sm text-muted-foreground">Hibernate generates optimized SQL queries automatically</p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Code className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Object-Oriented</h3>
                <p className="text-sm text-muted-foreground">Work with Java objects instead of SQL tables</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Hibernate vs JDBC */}
      <Card>
        <CardHeader>
          <CardTitle>Hibernate vs Plain JDBC</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Feature</th>
                  <th className="text-left py-3 px-4 font-semibold text-primary">Hibernate</th>
                  <th className="text-left py-3 px-4 font-semibold text-muted-foreground">JDBC</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                <tr>
                  <td className="py-3 px-4 font-medium text-foreground">Code Complexity</td>
                  <td className="py-3 px-4 text-secondary">✓ Low (less boilerplate)</td>
                  <td className="py-3 px-4 text-destructive">✗ High (verbose)</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium text-foreground">SQL Writing</td>
                  <td className="py-3 px-4 text-secondary">✓ Automatic</td>
                  <td className="py-3 px-4 text-destructive">✗ Manual</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium text-foreground">Database Portability</td>
                  <td className="py-3 px-4 text-secondary">✓ High</td>
                  <td className="py-3 px-4 text-destructive">✗ Low</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium text-foreground">Caching</td>
                  <td className="py-3 px-4 text-secondary">✓ Built-in</td>
                  <td className="py-3 px-4 text-destructive">✗ Manual implementation</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium text-foreground">Object Mapping</td>
                  <td className="py-3 px-4 text-secondary">✓ Automatic</td>
                  <td className="py-3 px-4 text-destructive">✗ Manual</td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </SectionLayout>
  )
}
