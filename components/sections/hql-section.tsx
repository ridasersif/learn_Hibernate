import { SectionLayout } from "@/components/section-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CodeBlock } from "@/components/code-block"

interface HqlSectionProps {
  onNext: () => void
  onComplete: () => void
}

export function HqlSection({ onNext, onComplete }: HqlSectionProps) {
  return (
    <SectionLayout
      title="HQL & Queries"
      description="Master Hibernate Query Language for powerful data retrieval"
      onNext={onNext}
    >
      <Card>
        <CardHeader>
          <CardTitle className="text-primary">What is HQL?</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-foreground leading-relaxed">
            HQL (Hibernate Query Language) is an object-oriented query language similar to SQL, but instead of operating
            on tables and columns, HQL works with persistent objects and their properties.
          </p>

          <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
            <p className="text-sm text-foreground font-semibold mb-2">Key Differences from SQL:</p>
            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
              <li>Uses class names instead of table names</li>
              <li>Uses property names instead of column names</li>
              <li>Case-sensitive for class and property names</li>
              <li>Returns objects instead of result sets</li>
              <li>Database-independent</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-secondary">Basic HQL Queries</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <CodeBlock
            title="Basic SELECT Queries"
            code={`import org.hibernate.Session;
import org.hibernate.query.Query;
import com.example.model.Student;
import java.util.List;

public class HQLExamples {
    public static void main(String[] args) {
        Session session = HibernateUtil.getSessionFactory().openSession();
        
        try {
            // 1. Select all students
            String hql1 = "FROM Student";
            Query<Student> query1 = session.createQuery(hql1, Student.class);
            List<Student> students = query1.list();
            
            // 2. Select with WHERE clause
            String hql2 = "FROM Student WHERE age > 18";
            List<Student> adults = session.createQuery(hql2, Student.class)
                                         .list();
            
            // 3. Select specific properties
            String hql3 = "SELECT s.name, s.email FROM Student s";
            Query<Object[]> query3 = session.createQuery(hql3, Object[].class);
            List<Object[]> results = query3.list();
            
            // 4. Using parameters (prevents SQL injection)
            String hql4 = "FROM Student WHERE name = :studentName";
            Student student = session.createQuery(hql4, Student.class)
                                    .setParameter("studentName", "John Doe")
                                    .uniqueResult();
            
            // 5. Multiple parameters
            String hql5 = "FROM Student WHERE age BETWEEN :minAge AND :maxAge";
            List<Student> ageRange = session.createQuery(hql5, Student.class)
                                           .setParameter("minAge", 18)
                                           .setParameter("maxAge", 25)
                                           .list();
            
        } finally {
            session.close();
        }
    }
}`}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-accent">Advanced HQL Features</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <CodeBlock
            title="Advanced Queries"
            code={`// 1. ORDER BY
String hql = "FROM Student s ORDER BY s.name ASC, s.age DESC";
List<Student> sorted = session.createQuery(hql, Student.class).list();

// 2. Pagination
String hql2 = "FROM Student";
List<Student> page = session.createQuery(hql2, Student.class)
                           .setFirstResult(0)  // Start index
                           .setMaxResults(10)  // Page size
                           .list();

// 3. Aggregate functions
String hql3 = "SELECT COUNT(s), AVG(s.age), MAX(s.age), MIN(s.age) FROM Student s";
Object[] stats = session.createQuery(hql3, Object[].class)
                       .uniqueResult();

// 4. GROUP BY and HAVING
String hql4 = "SELECT s.department, COUNT(s) FROM Student s " +
              "GROUP BY s.department HAVING COUNT(s) > 5";
List<Object[]> deptStats = session.createQuery(hql4, Object[].class)
                                 .list();

// 5. JOIN queries
String hql5 = "SELECT s FROM Student s JOIN s.courses c WHERE c.title = :courseTitle";
List<Student> enrolled = session.createQuery(hql5, Student.class)
                               .setParameter("courseTitle", "Java Programming")
                               .list();

// 6. LEFT JOIN
String hql6 = "SELECT s FROM Student s LEFT JOIN s.courses c";
List<Student> allStudents = session.createQuery(hql6, Student.class)
                                  .list();

// 7. Subqueries
String hql7 = "FROM Student s WHERE s.age > " +
              "(SELECT AVG(s2.age) FROM Student s2)";
List<Student> aboveAverage = session.createQuery(hql7, Student.class)
                                   .list();

// 8. LIKE operator
String hql8 = "FROM Student WHERE name LIKE :pattern";
List<Student> matching = session.createQuery(hql8, Student.class)
                               .setParameter("pattern", "John%")
                               .list();`}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-primary">UPDATE and DELETE with HQL</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <CodeBlock
            title="Bulk Operations"
            code={`Session session = HibernateUtil.getSessionFactory().openSession();
Transaction transaction = session.beginTransaction();

try {
    // 1. UPDATE query
    String hql1 = "UPDATE Student SET age = :newAge WHERE id = :studentId";
    int updatedCount = session.createQuery(hql1)
                             .setParameter("newAge", 21)
                             .setParameter("studentId", 1L)
                             .executeUpdate();
    System.out.println("Updated " + updatedCount + " records");
    
    // 2. Bulk UPDATE
    String hql2 = "UPDATE Student SET age = age + 1 WHERE age < 25";
    int bulkUpdated = session.createQuery(hql2)
                            .executeUpdate();
    
    // 3. DELETE query
    String hql3 = "DELETE FROM Student WHERE age < :minAge";
    int deletedCount = session.createQuery(hql3)
                             .setParameter("minAge", 18)
                             .executeUpdate();
    System.out.println("Deleted " + deletedCount + " records");
    
    transaction.commit();
    
} catch (Exception e) {
    transaction.rollback();
    e.printStackTrace();
} finally {
    session.close();
}`}
          />

          <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4">
            <p className="text-sm text-foreground font-semibold mb-2">⚠️ Important Notes on Bulk Operations:</p>
            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
              <li>Bulk operations bypass the first-level cache</li>
              <li>They don't trigger entity lifecycle callbacks</li>
              <li>Cascade rules are not applied</li>
              <li>Always use within a transaction</li>
              <li>Consider clearing the session after bulk operations</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-secondary">Named Queries</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-foreground leading-relaxed">
            Named queries are predefined, reusable queries that can be defined using annotations.
          </p>

          <CodeBlock
            title="Defining Named Queries"
            code={`@Entity
@NamedQueries({
    @NamedQuery(
        name = "Student.findAll",
        query = "FROM Student"
    ),
    @NamedQuery(
        name = "Student.findByAge",
        query = "FROM Student WHERE age = :age"
    ),
    @NamedQuery(
        name = "Student.findByDepartment",
        query = "FROM Student s WHERE s.department.name = :deptName"
    )
})
public class Student {
    // Entity fields...
}

// Using named queries
Session session = HibernateUtil.getSessionFactory().openSession();

// Execute named query
List<Student> all = session.createNamedQuery("Student.findAll", Student.class)
                          .list();

List<Student> age20 = session.createNamedQuery("Student.findByAge", Student.class)
                            .setParameter("age", 20)
                            .list();`}
          />
        </CardContent>
      </Card>
    </SectionLayout>
  )
}
