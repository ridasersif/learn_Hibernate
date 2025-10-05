import { SectionLayout } from "@/components/section-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CodeBlock } from "@/components/code-block"

interface CoreConceptsSectionProps {
  onNext: () => void
  onComplete: () => void
}

export function CoreConceptsSection({ onNext, onComplete }: CoreConceptsSectionProps) {
  return (
    <SectionLayout
      title="Core Concepts"
      description="Understanding the fundamental building blocks of Hibernate"
      onNext={onNext}
    >
      <Tabs defaultValue="entities" className="w-full">
        <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4">
          <TabsTrigger value="entities">Entities</TabsTrigger>
          <TabsTrigger value="session">Session</TabsTrigger>
          <TabsTrigger value="transaction">Transaction</TabsTrigger>
          <TabsTrigger value="hql">HQL</TabsTrigger>
        </TabsList>

        <TabsContent value="entities" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-primary">Entities</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-foreground leading-relaxed">
                An <strong>Entity</strong> is a Java class that represents a table in your database. Each instance of
                the entity corresponds to a row in that table.
              </p>

              <CodeBlock
                title="Student.java"
                code={`@Entity
@Table(name = "students")
public class Student {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(name = "name", nullable = false)
    private String name;
    
    @Column(name = "email")
    private String email;
    
    // Constructors, getters, and setters
    public Student() {}
    
    public Student(String name, String email) {
        this.name = name;
        this.email = email;
    }
    
    // Getters and setters...
}`}
              />

              <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
                <p className="text-sm text-foreground">
                  <strong>Key Points:</strong>
                </p>
                <ul className="list-disc list-inside text-sm text-muted-foreground mt-2 space-y-1">
                  <li>@Entity marks the class as a Hibernate entity</li>
                  <li>@Table specifies the database table name</li>
                  <li>@Id marks the primary key field</li>
                  <li>@Column maps fields to table columns</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="session" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-primary">Session</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-foreground leading-relaxed">
                A <strong>Session</strong> is the main interface between your Java application and Hibernate. It
                represents a single unit of work with the database and provides methods for CRUD operations.
              </p>

              <CodeBlock
                title="Using Session"
                code={`// Create SessionFactory (usually done once)
SessionFactory sessionFactory = new Configuration()
    .configure("hibernate.cfg.xml")
    .addAnnotatedClass(Student.class)
    .buildSessionFactory();

// Open a session
Session session = sessionFactory.openSession();

try {
    // Perform database operations
    Student student = new Student("John Doe", "john@example.com");
    session.save(student);
    
    // Retrieve data
    Student retrieved = session.get(Student.class, 1L);
    
} finally {
    session.close();
}`}
              />

              <div className="bg-secondary/10 border border-secondary/20 rounded-lg p-4">
                <p className="text-sm text-foreground">
                  <strong>Session Lifecycle:</strong>
                </p>
                <ol className="list-decimal list-inside text-sm text-muted-foreground mt-2 space-y-1">
                  <li>Open session from SessionFactory</li>
                  <li>Begin transaction</li>
                  <li>Perform database operations</li>
                  <li>Commit transaction</li>
                  <li>Close session</li>
                </ol>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="transaction" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-primary">Transaction</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-foreground leading-relaxed">
                A <strong>Transaction</strong> represents a unit of work that must be completed entirely or not at all.
                It ensures data consistency and integrity.
              </p>

              <CodeBlock
                title="Transaction Example"
                code={`Session session = sessionFactory.openSession();
Transaction transaction = null;

try {
    // Begin transaction
    transaction = session.beginTransaction();
    
    // Perform multiple operations
    Student student1 = new Student("Alice", "alice@example.com");
    Student student2 = new Student("Bob", "bob@example.com");
    
    session.save(student1);
    session.save(student2);
    
    // Commit transaction
    transaction.commit();
    
} catch (Exception e) {
    // Rollback on error
    if (transaction != null) {
        transaction.rollback();
    }
    e.printStackTrace();
} finally {
    session.close();
}`}
              />

              <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
                <p className="text-sm text-foreground">
                  <strong>ACID Properties:</strong>
                </p>
                <ul className="list-disc list-inside text-sm text-muted-foreground mt-2 space-y-1">
                  <li>
                    <strong>Atomicity:</strong> All or nothing execution
                  </li>
                  <li>
                    <strong>Consistency:</strong> Database remains in valid state
                  </li>
                  <li>
                    <strong>Isolation:</strong> Transactions don't interfere
                  </li>
                  <li>
                    <strong>Durability:</strong> Changes persist after commit
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="hql" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-primary">HQL (Hibernate Query Language)</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-foreground leading-relaxed">
                <strong>HQL</strong> is an object-oriented query language similar to SQL, but it works with entity
                objects instead of database tables.
              </p>

              <CodeBlock
                title="HQL Examples"
                code={`// Select all students
String hql = "FROM Student";
Query<Student> query = session.createQuery(hql, Student.class);
List<Student> students = query.list();

// Select with WHERE clause
String hql2 = "FROM Student WHERE name = :studentName";
Query<Student> query2 = session.createQuery(hql2, Student.class);
query2.setParameter("studentName", "John Doe");
Student student = query2.uniqueResult();

// Update query
String hql3 = "UPDATE Student SET email = :newEmail WHERE id = :studentId";
Query query3 = session.createQuery(hql3);
query3.setParameter("newEmail", "newemail@example.com");
query3.setParameter("studentId", 1L);
int result = query3.executeUpdate();

// Delete query
String hql4 = "DELETE FROM Student WHERE id = :studentId";
Query query4 = session.createQuery(hql4);
query4.setParameter("studentId", 1L);
query4.executeUpdate();`}
              />

              <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
                <p className="text-sm text-foreground">
                  <strong>HQL vs SQL:</strong>
                </p>
                <ul className="list-disc list-inside text-sm text-muted-foreground mt-2 space-y-1">
                  <li>HQL uses class names instead of table names</li>
                  <li>HQL uses property names instead of column names</li>
                  <li>HQL is database-independent</li>
                  <li>HQL returns objects, not result sets</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </SectionLayout>
  )
}
