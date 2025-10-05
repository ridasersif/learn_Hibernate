import { SectionLayout } from "@/components/section-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CodeBlock } from "@/components/code-block"

interface EntityMappingSectionProps {
  onNext: () => void
  onComplete: () => void
}

export function EntityMappingSection({ onNext, onComplete }: EntityMappingSectionProps) {
  return (
    <SectionLayout
      title="Entity Mapping"
      description="Learn about annotations and relationships in Hibernate"
      onNext={onNext}
    >
      <Card>
        <CardHeader>
          <CardTitle className="text-primary">Basic Annotations</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <CodeBlock
            title="Student.java - Complete Entity"
            code={`package com.example.model;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "students", 
       uniqueConstraints = @UniqueConstraint(columnNames = "email"))
public class Student {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "student_id")
    private Long id;
    
    @Column(name = "full_name", nullable = false, length = 100)
    private String name;
    
    @Column(name = "email", unique = true, nullable = false)
    private String email;
    
    @Column(name = "age")
    private Integer age;
    
    @Column(name = "enrollment_date")
    @Temporal(TemporalType.DATE)
    private LocalDate enrollmentDate;
    
    @Transient
    private String temporaryData; // Not persisted
    
    @Lob
    @Column(name = "profile_picture")
    private byte[] profilePicture;
    
    // Constructors
    public Student() {}
    
    public Student(String name, String email, Integer age) {
        this.name = name;
        this.email = email;
        this.age = age;
        this.enrollmentDate = LocalDate.now();
    }
    
    // Getters and Setters
    // ... (omitted for brevity)
}`}
          />

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
              <p className="text-sm font-semibold text-foreground mb-2">@Entity</p>
              <p className="text-sm text-muted-foreground">Marks class as JPA entity</p>
            </div>
            <div className="bg-secondary/10 border border-secondary/20 rounded-lg p-4">
              <p className="text-sm font-semibold text-foreground mb-2">@Table</p>
              <p className="text-sm text-muted-foreground">Specifies table details</p>
            </div>
            <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
              <p className="text-sm font-semibold text-foreground mb-2">@Id</p>
              <p className="text-sm text-muted-foreground">Marks primary key field</p>
            </div>
            <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
              <p className="text-sm font-semibold text-foreground mb-2">@GeneratedValue</p>
              <p className="text-sm text-muted-foreground">Auto-generate ID values</p>
            </div>
            <div className="bg-secondary/10 border border-secondary/20 rounded-lg p-4">
              <p className="text-sm font-semibold text-foreground mb-2">@Column</p>
              <p className="text-sm text-muted-foreground">Maps field to column</p>
            </div>
            <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
              <p className="text-sm font-semibold text-foreground mb-2">@Transient</p>
              <p className="text-sm text-muted-foreground">Field not persisted</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-secondary">@OneToOne Relationship</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-foreground leading-relaxed">
            One-to-one relationship where each entity instance is related to a single instance of another entity.
          </p>

          <CodeBlock
            title="Student.java & StudentProfile.java"
            code={`// Student.java
@Entity
public class Student {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String name;
    
    @OneToOne(mappedBy = "student", cascade = CascadeType.ALL)
    private StudentProfile profile;
    
    // Getters and setters...
}

// StudentProfile.java
@Entity
public class StudentProfile {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String bio;
    private String phoneNumber;
    
    @OneToOne
    @JoinColumn(name = "student_id")
    private Student student;
    
    // Getters and setters...
}`}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-primary">@OneToMany & @ManyToOne</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-foreground leading-relaxed">
            One-to-many and many-to-one relationships for parent-child associations.
          </p>

          <CodeBlock
            title="Department.java & Student.java"
            code={`// Department.java
@Entity
public class Department {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String name;
    
    @OneToMany(mappedBy = "department", cascade = CascadeType.ALL)
    private List<Student> students = new ArrayList<>();
    
    // Helper method
    public void addStudent(Student student) {
        students.add(student);
        student.setDepartment(this);
    }
    
    // Getters and setters...
}

// Student.java
@Entity
public class Student {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String name;
    
    @ManyToOne
    @JoinColumn(name = "department_id")
    private Department department;
    
    // Getters and setters...
}`}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-accent">@ManyToMany Relationship</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-foreground leading-relaxed">Many-to-many relationship using a join table.</p>

          <CodeBlock
            title="Student.java & Course.java"
            code={`// Student.java
@Entity
public class Student {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String name;
    
    @ManyToMany(cascade = {CascadeType.PERSIST, CascadeType.MERGE})
    @JoinTable(
        name = "student_course",
        joinColumns = @JoinColumn(name = "student_id"),
        inverseJoinColumns = @JoinColumn(name = "course_id")
    )
    private Set<Course> courses = new HashSet<>();
    
    // Helper methods
    public void enrollCourse(Course course) {
        courses.add(course);
        course.getStudents().add(this);
    }
    
    public void dropCourse(Course course) {
        courses.remove(course);
        course.getStudents().remove(this);
    }
    
    // Getters and setters...
}

// Course.java
@Entity
public class Course {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String title;
    private String code;
    
    @ManyToMany(mappedBy = "courses")
    private Set<Student> students = new HashSet<>();
    
    // Getters and setters...
}`}
          />

          <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
            <p className="text-sm text-foreground font-semibold mb-2">Cascade Types:</p>
            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
              <li>
                <strong>ALL:</strong> All operations cascade
              </li>
              <li>
                <strong>PERSIST:</strong> Cascade persist operations
              </li>
              <li>
                <strong>MERGE:</strong> Cascade merge operations
              </li>
              <li>
                <strong>REMOVE:</strong> Cascade remove operations
              </li>
              <li>
                <strong>REFRESH:</strong> Cascade refresh operations
              </li>
              <li>
                <strong>DETACH:</strong> Cascade detach operations
              </li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </SectionLayout>
  )
}
