import { SectionLayout } from "@/components/section-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CodeBlock } from "@/components/code-block"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface SetupSectionProps {
  onNext: () => void
  onComplete: () => void
}

export function SetupSection({ onNext, onComplete }: SetupSectionProps) {
  return (
    <SectionLayout
      title="Setting Up Hibernate"
      description="Learn how to configure Hibernate in your Java project"
      onNext={onNext}
    >
      <Tabs defaultValue="maven" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="maven">Maven Setup</TabsTrigger>
          <TabsTrigger value="gradle">Gradle Setup</TabsTrigger>
        </TabsList>

        <TabsContent value="maven" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-primary">Maven Dependencies</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-foreground leading-relaxed">
                Add these dependencies to your <code className="bg-muted px-2 py-1 rounded text-sm">pom.xml</code> file:
              </p>

              <CodeBlock
                title="pom.xml"
                language="xml"
                code={`<dependencies>
     Hibernate Core 
    <dependency>
        <groupId>org.hibernate</groupId>
        <artifactId>hibernate-core</artifactId>
        <version>6.2.7.Final</version>
    </dependency>
    
     MySQL Connector (or your database driver) 
    <dependency>
        <groupId>mysql</groupId>
        <artifactId>mysql-connector-java</artifactId>
        <version>8.0.33</version>
    </dependency>
    
     Jakarta Persistence API 
    <dependency>
        <groupId>jakarta.persistence</groupId>
        <artifactId>jakarta.persistence-api</artifactId>
        <version>3.1.0</version>
    </dependency>
</dependencies>`}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="gradle" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-primary">Gradle Dependencies</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-foreground leading-relaxed">
                Add these dependencies to your <code className="bg-muted px-2 py-1 rounded text-sm">build.gradle</code>{" "}
                file:
              </p>

              <CodeBlock
                title="build.gradle"
                language="gradle"
                code={`dependencies {
    // Hibernate Core
    implementation 'org.hibernate:hibernate-core:6.2.7.Final'
    
    // MySQL Connector (or your database driver)
    implementation 'mysql:mysql-connector-java:8.0.33'
    
    // Jakarta Persistence API
    implementation 'jakarta.persistence:jakarta.persistence-api:3.1.0'
}`}
              />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Card>
        <CardHeader>
          <CardTitle className="text-secondary">Configuration File</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-foreground leading-relaxed">
            Create a <code className="bg-muted px-2 py-1 rounded text-sm">hibernate.cfg.xml</code> file in your{" "}
            <code className="bg-muted px-2 py-1 rounded text-sm">src/main/resources</code> directory:
          </p>

          <CodeBlock
            title="hibernate.cfg.xml"
            language="xml"
            code={`<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE hibernate-configuration PUBLIC
    "-//Hibernate/Hibernate Configuration DTD 3.0//EN"
    "http://www.hibernate.org/dtd/hibernate-configuration-3.0.dtd">

<hibernate-configuration>
    <session-factory>
         Database connection settings 
        <property name="hibernate.connection.driver_class">
            com.mysql.cj.jdbc.Driver
        </property>
        <property name="hibernate.connection.url">
            jdbc:mysql://localhost:3306/hibernate_db
        </property>
        <property name="hibernate.connection.username">root</property>
        <property name="hibernate.connection.password">password</property>
        
         JDBC connection pool settings 
        <property name="hibernate.connection.pool_size">10</property>
        
         SQL dialect 
        <property name="hibernate.dialect">
            org.hibernate.dialect.MySQLDialect
        </property>
        
         Echo all executed SQL to stdout 
        <property name="hibernate.show_sql">true</property>
        <property name="hibernate.format_sql">true</property>
        
         Drop and re-create the database schema on startup 
        <property name="hibernate.hbm2ddl.auto">update</property>
        
         Mention annotated entity classes 
        <mapping class="com.example.model.Student"/>
    </session-factory>
</hibernate-configuration>`}
          />

          <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
            <p className="text-sm text-foreground font-semibold mb-2">Important Configuration Properties:</p>
            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
              <li>
                <strong>hibernate.hbm2ddl.auto:</strong> create, update, validate, or create-drop
              </li>
              <li>
                <strong>hibernate.show_sql:</strong> Shows SQL queries in console
              </li>
              <li>
                <strong>hibernate.dialect:</strong> Database-specific SQL dialect
              </li>
              <li>
                <strong>hibernate.connection.pool_size:</strong> Connection pool size
              </li>
            </ul>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-primary">HibernateUtil Helper Class</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-foreground leading-relaxed">Create a utility class to manage the SessionFactory:</p>

          <CodeBlock
            title="HibernateUtil.java"
            code={`package com.example.util;

import org.hibernate.SessionFactory;
import org.hibernate.cfg.Configuration;

public class HibernateUtil {
    private static final SessionFactory sessionFactory;
    
    static {
        try {
            // Create SessionFactory from hibernate.cfg.xml
            sessionFactory = new Configuration()
                .configure("hibernate.cfg.xml")
                .buildSessionFactory();
        } catch (Throwable ex) {
            System.err.println("SessionFactory creation failed: " + ex);
            throw new ExceptionInInitializerError(ex);
        }
    }
    
    public static SessionFactory getSessionFactory() {
        return sessionFactory;
    }
    
    public static void shutdown() {
        // Close caches and connection pools
        getSessionFactory().close();
    }
}`}
          />
        </CardContent>
      </Card>
    </SectionLayout>
  )
}
