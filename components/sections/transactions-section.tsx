import { SectionLayout } from "@/components/section-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CodeBlock } from "@/components/code-block"

interface TransactionsSectionProps {
  onNext: () => void
  onComplete: () => void
}

export function TransactionsSection({ onNext, onComplete }: TransactionsSectionProps) {
  return (
    <SectionLayout
      title="Transactions in Hibernate"
      description="Understanding transaction management and best practices"
      onNext={onNext}
    >
      <Card>
        <CardHeader>
          <CardTitle className="text-primary">What are Transactions?</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-foreground leading-relaxed">
            A transaction is a sequence of database operations that are treated as a single unit of work. Transactions
            ensure data integrity and consistency by following ACID properties.
          </p>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
              <h3 className="font-semibold text-foreground mb-2">Atomicity</h3>
              <p className="text-sm text-muted-foreground">
                All operations succeed or all fail - no partial completion
              </p>
            </div>
            <div className="bg-secondary/10 border border-secondary/20 rounded-lg p-4">
              <h3 className="font-semibold text-foreground mb-2">Consistency</h3>
              <p className="text-sm text-muted-foreground">
                Database remains in a valid state before and after transaction
              </p>
            </div>
            <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
              <h3 className="font-semibold text-foreground mb-2">Isolation</h3>
              <p className="text-sm text-muted-foreground">Concurrent transactions don't interfere with each other</p>
            </div>
            <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
              <h3 className="font-semibold text-foreground mb-2">Durability</h3>
              <p className="text-sm text-muted-foreground">Committed changes persist even after system failure</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-secondary">Basic Transaction Pattern</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <CodeBlock
            title="TransactionExample.java"
            code={`import org.hibernate.Session;
import org.hibernate.Transaction;
import com.example.util.HibernateUtil;
import com.example.model.Student;

public class TransactionExample {
    public static void main(String[] args) {
        Session session = HibernateUtil.getSessionFactory().openSession();
        Transaction transaction = null;
        
        try {
            // Step 1: Begin transaction
            transaction = session.beginTransaction();
            
            // Step 2: Perform database operations
            Student student1 = new Student("Alice", "alice@example.com", 20);
            Student student2 = new Student("Bob", "bob@example.com", 22);
            
            session.save(student1);
            session.save(student2);
            
            // Step 3: Commit transaction
            transaction.commit();
            System.out.println("Transaction committed successfully!");
            
        } catch (Exception e) {
            // Step 4: Rollback on error
            if (transaction != null) {
                transaction.rollback();
                System.out.println("Transaction rolled back due to error");
            }
            e.printStackTrace();
            
        } finally {
            // Step 5: Close session
            session.close();
        }
    }
}`}
          />

          <div className="bg-secondary/10 border border-secondary/20 rounded-lg p-4">
            <p className="text-sm text-foreground font-semibold mb-2">Transaction Lifecycle:</p>
            <ol className="list-decimal list-inside text-sm text-muted-foreground space-y-1">
              <li>
                Begin transaction with <code className="bg-muted px-1 rounded">beginTransaction()</code>
              </li>
              <li>Perform database operations (save, update, delete)</li>
              <li>
                Commit with <code className="bg-muted px-1 rounded">commit()</code> if successful
              </li>
              <li>
                Rollback with <code className="bg-muted px-1 rounded">rollback()</code> if error occurs
              </li>
              <li>Always close session in finally block</li>
            </ol>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-accent">Transaction Isolation Levels</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-foreground leading-relaxed">
            Isolation levels control how transaction changes are visible to other concurrent transactions.
          </p>

          <CodeBlock
            title="Setting Isolation Level"
            code={`// In hibernate.cfg.xml
<property name="hibernate.connection.isolation">2</property>

// Or programmatically
session.doWork(connection -> {
    connection.setTransactionIsolation(
        Connection.TRANSACTION_READ_COMMITTED
    );
});`}
          />

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Level</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Value</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                <tr>
                  <td className="py-3 px-4 font-medium text-foreground">READ_UNCOMMITTED</td>
                  <td className="py-3 px-4 text-muted-foreground">1</td>
                  <td className="py-3 px-4 text-muted-foreground">Lowest isolation, dirty reads possible</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium text-foreground">READ_COMMITTED</td>
                  <td className="py-3 px-4 text-muted-foreground">2</td>
                  <td className="py-3 px-4 text-muted-foreground">Prevents dirty reads (default)</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium text-foreground">REPEATABLE_READ</td>
                  <td className="py-3 px-4 text-muted-foreground">4</td>
                  <td className="py-3 px-4 text-muted-foreground">Prevents dirty & non-repeatable reads</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium text-foreground">SERIALIZABLE</td>
                  <td className="py-3 px-4 text-muted-foreground">8</td>
                  <td className="py-3 px-4 text-muted-foreground">Highest isolation, prevents all anomalies</td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-primary">Best Practices</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex gap-3">
              <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center flex-shrink-0 text-secondary-foreground font-semibold">
                1
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Keep Transactions Short</h3>
                <p className="text-sm text-muted-foreground">
                  Minimize the time a transaction is open to reduce lock contention
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center flex-shrink-0 text-secondary-foreground font-semibold">
                2
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Always Use Try-Catch-Finally</h3>
                <p className="text-sm text-muted-foreground">
                  Ensure proper rollback and resource cleanup in case of errors
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center flex-shrink-0 text-secondary-foreground font-semibold">
                3
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">One Transaction Per Request</h3>
                <p className="text-sm text-muted-foreground">
                  In web applications, use one transaction per HTTP request
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center flex-shrink-0 text-secondary-foreground font-semibold">
                4
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Avoid Nested Transactions</h3>
                <p className="text-sm text-muted-foreground">
                  Hibernate doesn't support nested transactions - use savepoints instead
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center flex-shrink-0 text-secondary-foreground font-semibold">
                5
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Choose Appropriate Isolation Level</h3>
                <p className="text-sm text-muted-foreground">
                  Balance between data consistency and performance based on your needs
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </SectionLayout>
  )
}
