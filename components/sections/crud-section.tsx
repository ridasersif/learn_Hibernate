import { SectionLayout } from "@/components/section-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CodeBlock } from "@/components/code-block"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface CrudSectionProps {
  onNext: () => void
  onComplete: () => void
}

export function CrudSection({ onNext, onComplete }: CrudSectionProps) {
  return (
    <SectionLayout
      title="CRUD Operations"
      description="Master Create, Read, Update, and Delete operations with Hibernate"
      onNext={onNext}
    >
      <Tabs defaultValue="create" className="w-full">
        <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4">
          <TabsTrigger value="create">Create</TabsTrigger>
          <TabsTrigger value="read">Read</TabsTrigger>
          <TabsTrigger value="update">Update</TabsTrigger>
          <TabsTrigger value="delete">Delete</TabsTrigger>
        </TabsList>

        <TabsContent value="create" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-secondary">Create (Insert)</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-foreground leading-relaxed">
                Creating new records in the database using Hibernate's{" "}
                <code className="bg-muted px-2 py-1 rounded text-sm">save()</code> or{" "}
                <code className="bg-muted px-2 py-1 rounded text-sm">persist()</code> methods.
              </p>

              <CodeBlock
                title="CreateStudent.java"
                code={`import org.hibernate.Session;
import org.hibernate.Transaction;
import com.example.util.HibernateUtil;
import com.example.model.Student;

public class CreateStudent {
    public static void main(String[] args) {
        // Get session from SessionFactory
        Session session = HibernateUtil.getSessionFactory().openSession();
        Transaction transaction = null;
        
        try {
            // Begin transaction
            transaction = session.beginTransaction();
            
            // Create new student object
            Student student = new Student();
            student.setName("John Doe");
            student.setEmail("john.doe@example.com");
            student.setAge(20);
            
            // Save student to database
            session.save(student);
            
            // Commit transaction
            transaction.commit();
            
            System.out.println("Student created successfully!");
            System.out.println("Generated ID: " + student.getId());
            
        } catch (Exception e) {
            if (transaction != null) {
                transaction.rollback();
            }
            e.printStackTrace();
        } finally {
            session.close();
        }
    }
}`}
              />

              <div className="bg-secondary/10 border border-secondary/20 rounded-lg p-4">
                <p className="text-sm text-foreground font-semibold mb-2">save() vs persist():</p>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                  <li>
                    <strong>save():</strong> Returns the generated identifier immediately
                  </li>
                  <li>
                    <strong>persist():</strong> Doesn't return anything, guarantees identifier on flush
                  </li>
                  <li>Both methods insert the entity into the database</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="read" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-primary">Read (Select)</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-foreground leading-relaxed">
                Retrieving data from the database using various methods.
              </p>

              <CodeBlock
                title="ReadStudent.java"
                code={`import org.hibernate.Session;
import com.example.util.HibernateUtil;
import com.example.model.Student;
import java.util.List;

public class ReadStudent {
    public static void main(String[] args) {
        Session session = HibernateUtil.getSessionFactory().openSession();
        
        try {
            // Method 1: Get by ID
            Student student = session.get(Student.class, 1L);
            if (student != null) {
                System.out.println("Student: " + student.getName());
            }
            
            // Method 2: Load by ID (lazy loading)
            Student lazyStudent = session.load(Student.class, 1L);
            System.out.println("Lazy Student: " + lazyStudent.getName());
            
            // Method 3: HQL Query - Get all students
            String hql = "FROM Student";
            List<Student> students = session.createQuery(hql, Student.class)
                                           .list();
            System.out.println("Total students: " + students.size());
            
            // Method 4: HQL with WHERE clause
            String hql2 = "FROM Student WHERE age > :minAge";
            List<Student> adults = session.createQuery(hql2, Student.class)
                                         .setParameter("minAge", 18)
                                         .list();
            
            // Method 5: Criteria API
            List<Student> allStudents = session.createQuery(
                "FROM Student", Student.class
            ).list();
            
            for (Student s : allStudents) {
                System.out.println(s.getName() + " - " + s.getEmail());
            }
            
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            session.close();
        }
    }
}`}
              />

              <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
                <p className="text-sm text-foreground font-semibold mb-2">get() vs load():</p>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                  <li>
                    <strong>get():</strong> Hits database immediately, returns null if not found
                  </li>
                  <li>
                    <strong>load():</strong> Returns proxy, hits database when accessed, throws exception if not found
                  </li>
                  <li>Use get() when you're not sure if the entity exists</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="update" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-accent">Update</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-foreground leading-relaxed">Modifying existing records in the database.</p>

              <CodeBlock
                title="UpdateStudent.java"
                code={`import org.hibernate.Session;
import org.hibernate.Transaction;
import com.example.util.HibernateUtil;
import com.example.model.Student;

public class UpdateStudent {
    public static void main(String[] args) {
        Session session = HibernateUtil.getSessionFactory().openSession();
        Transaction transaction = null;
        
        try {
            transaction = session.beginTransaction();
            
            // Method 1: Get and update
            Student student = session.get(Student.class, 1L);
            if (student != null) {
                student.setEmail("newemail@example.com");
                student.setAge(21);
                // No need to call update() - automatic dirty checking
            }
            
            // Method 2: Using update() method
            Student detachedStudent = new Student();
            detachedStudent.setId(2L);
            detachedStudent.setName("Jane Doe");
            detachedStudent.setEmail("jane@example.com");
            detachedStudent.setAge(22);
            session.update(detachedStudent);
            
            // Method 3: Using merge() method
            Student anotherStudent = new Student();
            anotherStudent.setId(3L);
            anotherStudent.setName("Bob Smith");
            anotherStudent.setEmail("bob@example.com");
            session.merge(anotherStudent);
            
            // Method 4: HQL Update
            String hql = "UPDATE Student SET age = :newAge WHERE id = :studentId";
            int result = session.createQuery(hql)
                               .setParameter("newAge", 25)
                               .setParameter("studentId", 4L)
                               .executeUpdate();
            
            transaction.commit();
            System.out.println("Student updated successfully!");
            
        } catch (Exception e) {
            if (transaction != null) {
                transaction.rollback();
            }
            e.printStackTrace();
        } finally {
            session.close();
        }
    }
}`}
              />

              <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
                <p className="text-sm text-foreground font-semibold mb-2">Update Methods:</p>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                  <li>
                    <strong>Automatic:</strong> Hibernate detects changes in managed entities
                  </li>
                  <li>
                    <strong>update():</strong> Reattaches detached entity and updates it
                  </li>
                  <li>
                    <strong>merge():</strong> Copies state to managed entity
                  </li>
                  <li>
                    <strong>HQL:</strong> Bulk updates without loading entities
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="delete" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-destructive">Delete</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-foreground leading-relaxed">Removing records from the database.</p>

              <CodeBlock
                title="DeleteStudent.java"
                code={`import org.hibernate.Session;
import org.hibernate.Transaction;
import com.example.util.HibernateUtil;
import com.example.model.Student;

public class DeleteStudent {
    public static void main(String[] args) {
        Session session = HibernateUtil.getSessionFactory().openSession();
        Transaction transaction = null;
        
        try {
            transaction = session.beginTransaction();
            
            // Method 1: Get and delete
            Student student = session.get(Student.class, 1L);
            if (student != null) {
                session.delete(student);
                System.out.println("Student deleted: " + student.getName());
            }
            
            // Method 2: Delete without loading
            Student studentToDelete = new Student();
            studentToDelete.setId(2L);
            session.delete(studentToDelete);
            
            // Method 3: HQL Delete
            String hql = "DELETE FROM Student WHERE age < :minAge";
            int deletedCount = session.createQuery(hql)
                                     .setParameter("minAge", 18)
                                     .executeUpdate();
            System.out.println("Deleted " + deletedCount + " students");
            
            // Method 4: Delete by ID using HQL
            String hql2 = "DELETE FROM Student WHERE id = :studentId";
            session.createQuery(hql2)
                  .setParameter("studentId", 3L)
                  .executeUpdate();
            
            transaction.commit();
            System.out.println("Delete operation completed!");
            
        } catch (Exception e) {
            if (transaction != null) {
                transaction.rollback();
            }
            e.printStackTrace();
        } finally {
            session.close();
        }
    }
}`}
              />

              <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4">
                <p className="text-sm text-foreground font-semibold mb-2">⚠️ Important Notes:</p>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                  <li>Always use transactions for delete operations</li>
                  <li>Be careful with bulk deletes - they bypass cascade rules</li>
                  <li>Consider soft deletes for important data</li>
                  <li>HQL deletes don't trigger entity lifecycle callbacks</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </SectionLayout>
  )
}
