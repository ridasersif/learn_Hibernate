import { SectionLayout } from "@/components/section-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CodeBlock } from "@/components/code-block"
import { GraduationCap } from "lucide-react"

interface PracticalExampleSectionProps {
  onNext: () => void
  onComplete: () => void
}

export function PracticalExampleSection({ onNext, onComplete }: PracticalExampleSectionProps) {
  return (
    <SectionLayout
      title="Practical Example"
      description="Build a complete Student Management System using Hibernate"
      onNext={onNext}
    >
      <Card className="bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-2xl">
            <GraduationCap className="h-8 w-8 text-primary" />
            Student Management System
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-foreground leading-relaxed">
            Let's build a complete Student Management System that demonstrates all the Hibernate concepts we've learned.
            This system will manage students, courses, and enrollments.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-primary">Step 1: Entity Classes</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <CodeBlock
            title="Student.java"
            code={`package com.example.model;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "students")
@NamedQueries({
    @NamedQuery(name = "Student.findAll", query = "FROM Student"),
    @NamedQuery(name = "Student.findByName", 
                query = "FROM Student WHERE name LIKE :name")
})
public class Student {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false, length = 100)
    private String name;
    
    @Column(unique = true, nullable = false)
    private String email;
    
    @Column
    private Integer age;
    
    @Column(name = "enrollment_date")
    private LocalDate enrollmentDate;
    
    @ManyToMany(cascade = {CascadeType.PERSIST, CascadeType.MERGE})
    @JoinTable(
        name = "student_course",
        joinColumns = @JoinColumn(name = "student_id"),
        inverseJoinColumns = @JoinColumn(name = "course_id")
    )
    private Set<Course> courses = new HashSet<>();
    
    // Constructors
    public Student() {
        this.enrollmentDate = LocalDate.now();
    }
    
    public Student(String name, String email, Integer age) {
        this();
        this.name = name;
        this.email = email;
        this.age = age;
    }
    
    // Helper methods
    public void enrollCourse(Course course) {
        courses.add(course);
        course.getStudents().add(this);
    }
    
    public void dropCourse(Course course) {
        courses.remove(course);
        course.getStudents().remove(this);
    }
    
    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    
    public Integer getAge() { return age; }
    public void setAge(Integer age) { this.age = age; }
    
    public LocalDate getEnrollmentDate() { return enrollmentDate; }
    public void setEnrollmentDate(LocalDate date) { this.enrollmentDate = date; }
    
    public Set<Course> getCourses() { return courses; }
    public void setCourses(Set<Course> courses) { this.courses = courses; }
    
    @Override
    public String toString() {
        return "Student{id=" + id + ", name='" + name + "', email='" + email + 
               "', age=" + age + ", courses=" + courses.size() + "}";
    }
}`}
          />

          <CodeBlock
            title="Course.java"
            code={`package com.example.model;

import jakarta.persistence.*;
import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "courses")
public class Course {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false, length = 100)
    private String title;
    
    @Column(unique = true, nullable = false, length = 20)
    private String code;
    
    @Column
    private Integer credits;
    
    @ManyToMany(mappedBy = "courses")
    private Set<Student> students = new HashSet<>();
    
    // Constructors
    public Course() {}
    
    public Course(String title, String code, Integer credits) {
        this.title = title;
        this.code = code;
        this.credits = credits;
    }
    
    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    
    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }
    
    public Integer getCredits() { return credits; }
    public void setCredits(Integer credits) { this.credits = credits; }
    
    public Set<Student> getStudents() { return students; }
    public void setStudents(Set<Student> students) { this.students = students; }
    
    @Override
    public String toString() {
        return "Course{id=" + id + ", title='" + title + "', code='" + code + 
               "', credits=" + credits + "}";
    }
}`}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-secondary">Step 2: DAO (Data Access Object)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <CodeBlock
            title="StudentDAO.java"
            code={`package com.example.dao;

import com.example.model.Student;
import com.example.model.Course;
import com.example.util.HibernateUtil;
import org.hibernate.Session;
import org.hibernate.Transaction;
import java.util.List;

public class StudentDAO {
    
    // Create
    public void saveStudent(Student student) {
        Transaction transaction = null;
        try (Session session = HibernateUtil.getSessionFactory().openSession()) {
            transaction = session.beginTransaction();
            session.save(student);
            transaction.commit();
        } catch (Exception e) {
            if (transaction != null) transaction.rollback();
            e.printStackTrace();
        }
    }
    
    // Read - Get by ID
    public Student getStudent(Long id) {
        try (Session session = HibernateUtil.getSessionFactory().openSession()) {
            return session.get(Student.class, id);
        }
    }
    
    // Read - Get all
    public List<Student> getAllStudents() {
        try (Session session = HibernateUtil.getSessionFactory().openSession()) {
            return session.createNamedQuery("Student.findAll", Student.class)
                         .list();
        }
    }
    
    // Read - Search by name
    public List<Student> searchStudentsByName(String name) {
        try (Session session = HibernateUtil.getSessionFactory().openSession()) {
            return session.createNamedQuery("Student.findByName", Student.class)
                         .setParameter("name", "%" + name + "%")
                         .list();
        }
    }
    
    // Update
    public void updateStudent(Student student) {
        Transaction transaction = null;
        try (Session session = HibernateUtil.getSessionFactory().openSession()) {
            transaction = session.beginTransaction();
            session.update(student);
            transaction.commit();
        } catch (Exception e) {
            if (transaction != null) transaction.rollback();
            e.printStackTrace();
        }
    }
    
    // Delete
    public void deleteStudent(Long id) {
        Transaction transaction = null;
        try (Session session = HibernateUtil.getSessionFactory().openSession()) {
            transaction = session.beginTransaction();
            Student student = session.get(Student.class, id);
            if (student != null) {
                session.delete(student);
            }
            transaction.commit();
        } catch (Exception e) {
            if (transaction != null) transaction.rollback();
            e.printStackTrace();
        }
    }
    
    // Enroll student in course
    public void enrollStudentInCourse(Long studentId, Long courseId) {
        Transaction transaction = null;
        try (Session session = HibernateUtil.getSessionFactory().openSession()) {
            transaction = session.beginTransaction();
            
            Student student = session.get(Student.class, studentId);
            Course course = session.get(Course.class, courseId);
            
            if (student != null && course != null) {
                student.enrollCourse(course);
                session.update(student);
            }
            
            transaction.commit();
        } catch (Exception e) {
            if (transaction != null) transaction.rollback();
            e.printStackTrace();
        }
    }
    
    // Get students by course
    public List<Student> getStudentsByCourse(String courseCode) {
        try (Session session = HibernateUtil.getSessionFactory().openSession()) {
            String hql = "SELECT s FROM Student s JOIN s.courses c WHERE c.code = :code";
            return session.createQuery(hql, Student.class)
                         .setParameter("code", courseCode)
                         .list();
        }
    }
}`}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-accent">Step 3: Main Application</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <CodeBlock
            title="StudentManagementApp.java"
            code={`package com.example;

import com.example.dao.StudentDAO;
import com.example.model.Student;
import com.example.model.Course;
import com.example.util.HibernateUtil;
import org.hibernate.Session;
import org.hibernate.Transaction;
import java.util.List;

public class StudentManagementApp {
    public static void main(String[] args) {
        StudentDAO studentDAO = new StudentDAO();
        
        // Create courses
        createSampleCourses();
        
        // Create students
        System.out.println("\\n=== Creating Students ===");
        Student student1 = new Student("Alice Johnson", "alice@example.com", 20);
        Student student2 = new Student("Bob Smith", "bob@example.com", 22);
        Student student3 = new Student("Charlie Brown", "charlie@example.com", 21);
        
        studentDAO.saveStudent(student1);
        studentDAO.saveStudent(student2);
        studentDAO.saveStudent(student3);
        System.out.println("Students created successfully!");
        
        // Read all students
        System.out.println("\\n=== All Students ===");
        List<Student> allStudents = studentDAO.getAllStudents();
        allStudents.forEach(System.out::println);
        
        // Enroll students in courses
        System.out.println("\\n=== Enrolling Students in Courses ===");
        studentDAO.enrollStudentInCourse(student1.getId(), 1L); // Java
        studentDAO.enrollStudentInCourse(student1.getId(), 2L); // Python
        studentDAO.enrollStudentInCourse(student2.getId(), 1L); // Java
        studentDAO.enrollStudentInCourse(student3.getId(), 3L); // Database
        System.out.println("Enrollments completed!");
        
        // Search students
        System.out.println("\\n=== Searching for 'Alice' ===");
        List<Student> searchResults = studentDAO.searchStudentsByName("Alice");
        searchResults.forEach(System.out::println);
        
        // Get students by course
        System.out.println("\\n=== Students in Java Course ===");
        List<Student> javaStudents = studentDAO.getStudentsByCourse("CS101");
        javaStudents.forEach(s -> System.out.println(s.getName()));
        
        // Update student
        System.out.println("\\n=== Updating Student ===");
        Student toUpdate = studentDAO.getStudent(student1.getId());
        toUpdate.setAge(21);
        studentDAO.updateStudent(toUpdate);
        System.out.println("Student updated: " + toUpdate);
        
        // Delete student
        System.out.println("\\n=== Deleting Student ===");
        studentDAO.deleteStudent(student3.getId());
        System.out.println("Student deleted!");
        
        // Final list
        System.out.println("\\n=== Final Student List ===");
        studentDAO.getAllStudents().forEach(System.out::println);
        
        // Cleanup
        HibernateUtil.shutdown();
    }
    
    private static void createSampleCourses() {
        Transaction transaction = null;
        try (Session session = HibernateUtil.getSessionFactory().openSession()) {
            transaction = session.beginTransaction();
            
            Course java = new Course("Java Programming", "CS101", 4);
            Course python = new Course("Python Basics", "CS102", 3);
            Course database = new Course("Database Systems", "CS201", 4);
            
            session.save(java);
            session.save(python);
            session.save(database);
            
            transaction.commit();
            System.out.println("Sample courses created!");
        } catch (Exception e) {
            if (transaction != null) transaction.rollback();
            e.printStackTrace();
        }
    }
}`}
          />

          <div className="bg-secondary/10 border border-secondary/20 rounded-lg p-4">
            <p className="text-sm text-foreground font-semibold mb-2">✅ This example demonstrates:</p>
            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
              <li>Entity creation with relationships (Many-to-Many)</li>
              <li>Complete CRUD operations</li>
              <li>Transaction management</li>
              <li>HQL queries and named queries</li>
              <li>DAO pattern for clean architecture</li>
              <li>Proper resource management with try-with-resources</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </SectionLayout>
  )
}
