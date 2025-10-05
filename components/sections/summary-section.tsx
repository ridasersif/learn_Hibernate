import { SectionLayout } from "@/components/section-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2, Lightbulb, BookOpen } from "lucide-react"

interface SummarySectionProps {
  onNext: () => void
  onComplete: () => void
}

export function SummarySection({ onNext, onComplete }: SummarySectionProps) {
  return (
    <SectionLayout
      title="Summary & Best Practices"
      description="Key takeaways and professional tips for using Hibernate effectively"
      onNext={onNext}
    >
      <Card className="bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-2xl">
            <BookOpen className="h-8 w-8 text-primary" />
            What You've Learned
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-secondary flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-foreground">Hibernate Fundamentals</h3>
                <p className="text-sm text-muted-foreground">ORM concepts and advantages over JDBC</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-secondary flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-foreground">Core Components</h3>
                <p className="text-sm text-muted-foreground">Entities, Session, Transaction, and HQL</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-secondary flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-foreground">Configuration</h3>
                <p className="text-sm text-muted-foreground">Setting up Hibernate with Maven/Gradle</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-secondary flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-foreground">CRUD Operations</h3>
                <p className="text-sm text-muted-foreground">Create, Read, Update, and Delete data</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-secondary flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-foreground">Entity Relationships</h3>
                <p className="text-sm text-muted-foreground">OneToOne, OneToMany, ManyToMany mappings</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-secondary flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-foreground">Transaction Management</h3>
                <p className="text-sm text-muted-foreground">ACID properties and best practices</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-secondary flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-foreground">HQL Queries</h3>
                <p className="text-sm text-muted-foreground">Object-oriented query language</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-secondary flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-foreground">Real-World Application</h3>
                <p className="text-sm text-muted-foreground">Complete Student Management System</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-primary">
            <Lightbulb className="h-6 w-6" />
            Best Practices
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-foreground mb-3 text-lg">Performance Optimization</h3>
              <div className="space-y-3">
                <div className="flex gap-3">
                  <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 text-primary font-semibold text-sm">
                    1
                  </div>
                  <div>
                    <p className="text-sm text-foreground font-medium">Use Lazy Loading Wisely</p>
                    <p className="text-sm text-muted-foreground">
                      Fetch associations only when needed to avoid N+1 query problems
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 text-primary font-semibold text-sm">
                    2
                  </div>
                  <div>
                    <p className="text-sm text-foreground font-medium">Enable Second-Level Cache</p>
                    <p className="text-sm text-muted-foreground">
                      Cache frequently accessed data to reduce database hits
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 text-primary font-semibold text-sm">
                    3
                  </div>
                  <div>
                    <p className="text-sm text-foreground font-medium">Use Batch Processing</p>
                    <p className="text-sm text-muted-foreground">Set hibernate.jdbc.batch_size for bulk operations</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 text-primary font-semibold text-sm">
                    4
                  </div>
                  <div>
                    <p className="text-sm text-foreground font-medium">Optimize Queries</p>
                    <p className="text-sm text-muted-foreground">Use JOIN FETCH to avoid lazy loading issues</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-3 text-lg">Code Quality</h3>
              <div className="space-y-3">
                <div className="flex gap-3">
                  <div className="h-6 w-6 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0 text-secondary font-semibold text-sm">
                    1
                  </div>
                  <div>
                    <p className="text-sm text-foreground font-medium">Use DAO Pattern</p>
                    <p className="text-sm text-muted-foreground">Separate data access logic from business logic</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="h-6 w-6 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0 text-secondary font-semibold text-sm">
                    2
                  </div>
                  <div>
                    <p className="text-sm text-foreground font-medium">Always Close Sessions</p>
                    <p className="text-sm text-muted-foreground">Use try-with-resources or finally blocks</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="h-6 w-6 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0 text-secondary font-semibold text-sm">
                    3
                  </div>
                  <div>
                    <p className="text-sm text-foreground font-medium">Use Named Queries</p>
                    <p className="text-sm text-muted-foreground">Define reusable queries with @NamedQuery</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="h-6 w-6 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0 text-secondary font-semibold text-sm">
                    4
                  </div>
                  <div>
                    <p className="text-sm text-foreground font-medium">Handle Exceptions Properly</p>
                    <p className="text-sm text-muted-foreground">Always rollback transactions on errors</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-3 text-lg">Security & Data Integrity</h3>
              <div className="space-y-3">
                <div className="flex gap-3">
                  <div className="h-6 w-6 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 text-accent font-semibold text-sm">
                    1
                  </div>
                  <div>
                    <p className="text-sm text-foreground font-medium">Use Parameterized Queries</p>
                    <p className="text-sm text-muted-foreground">Prevent SQL injection with setParameter()</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="h-6 w-6 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 text-accent font-semibold text-sm">
                    2
                  </div>
                  <div>
                    <p className="text-sm text-foreground font-medium">Validate Input Data</p>
                    <p className="text-sm text-muted-foreground">
                      Use Bean Validation annotations (@NotNull, @Size, etc.)
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="h-6 w-6 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 text-accent font-semibold text-sm">
                    3
                  </div>
                  <div>
                    <p className="text-sm text-foreground font-medium">Use Appropriate Cascade Types</p>
                    <p className="text-sm text-muted-foreground">
                      Be careful with CascadeType.ALL to avoid unintended deletions
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="h-6 w-6 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 text-accent font-semibold text-sm">
                    4
                  </div>
                  <div>
                    <p className="text-sm text-foreground font-medium">Keep Transactions Short</p>
                    <p className="text-sm text-muted-foreground">Minimize lock duration to improve concurrency</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-secondary">Common Pitfalls to Avoid</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4">
              <p className="text-sm font-semibold text-foreground mb-1">❌ N+1 Query Problem</p>
              <p className="text-sm text-muted-foreground">
                Use JOIN FETCH or batch fetching to avoid executing N+1 queries when loading collections
              </p>
            </div>

            <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4">
              <p className="text-sm font-semibold text-foreground mb-1">❌ Not Closing Sessions</p>
              <p className="text-sm text-muted-foreground">
                Always close sessions to prevent memory leaks and connection pool exhaustion
              </p>
            </div>

            <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4">
              <p className="text-sm font-semibold text-foreground mb-1">❌ Forgetting Transactions</p>
              <p className="text-sm text-muted-foreground">All write operations must be wrapped in transactions</p>
            </div>

            <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4">
              <p className="text-sm font-semibold text-foreground mb-1">❌ Using get() vs load() Incorrectly</p>
              <p className="text-sm text-muted-foreground">
                Use get() when entity might not exist, load() when you're sure it exists
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-secondary/10 to-accent/10 border-secondary/20">
        <CardHeader>
          <CardTitle className="text-2xl">Next Steps</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-foreground leading-relaxed mb-4">
            Congratulations on completing the Hibernate learning journey! Here's what you can explore next:
          </p>
          <ul className="space-y-2">
            <li className="flex items-start gap-2">
              <span className="text-secondary font-bold">•</span>
              <span className="text-foreground">Explore Spring Data JPA for even simpler data access</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-secondary font-bold">•</span>
              <span className="text-foreground">Learn about Hibernate caching strategies (first and second level)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-secondary font-bold">•</span>
              <span className="text-foreground">Study Criteria API for type-safe queries</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-secondary font-bold">•</span>
              <span className="text-foreground">Build a full-stack application with Hibernate and Spring Boot</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-secondary font-bold">•</span>
              <span className="text-foreground">Practice with real-world projects and scenarios</span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </SectionLayout>
  )
}
