import React from "react";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gray-100 text-gray-800 p-8">
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-2">Bhuvnesh Jain</h1>
        <p className="text-lg text-gray-600">Senior Software Engineer | Java | Spring Boot | Microservices</p>
        <p className="text-sm text-gray-500 mt-2">Bangalore, India | +91 7891509113 | Bhuvnesh021@gmail.com</p>
      </header>

      <section className="mb-12 max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold mb-4">About Me</h2>
        <div className="p-4 bg-white rounded-xl shadow">
          <p>
            Software Engineer with 9 years of experience specializing in Java, Spring Boot,
            Microservices, and REST APIs. Skilled in designing scalable systems and delivering
            enterprise-grade applications across domains.
          </p>
        </div>
      </section>

      <section className="mb-12 max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold mb-4">Technical Skills</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {[
            "Java (9 years)",
            "Spring Boot (7 years)",
            "Microservices (6 years)",
            "REST API (9 years)",
            "Postgres (5 years)",
            "Git, Maven (5 years)",
            "Docker & Kafka",
            "Hibernate & JPA",
          ].map((skill, i) => (
            <div key={i} className="p-4 bg-white rounded-xl shadow text-center font-medium">
              {skill}
            </div>
          ))}
        </div>
      </section>

      <section className="mb-12 max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold mb-4">Experience</h2>
        <div className="p-4 bg-white rounded-xl shadow mb-4">
          <h3 className="text-xl font-semibold">Ness Digital Engineering</h3>
          <p className="text-sm text-gray-500">Senior Software Engineer | Current</p>
          <ul className="list-disc list-inside mt-2">
            <li>Developing enterprise applications using Java, Spring Boot, and Microservices.</li>
            <li>Building scalable REST APIs and integrating with databases.</li>
            <li>Implemented event-driven architecture using Kafka and MongoDB.</li>
          </ul>
        </div>
      </section>

      <section className="mb-12 max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold mb-4">Education</h2>
        <div className="p-4 bg-white rounded-xl shadow">
          <p><strong>MCA</strong> – Masters in Computer Applications</p>
        </div>
      </section>

      <section className="text-center">
        <h2 className="text-2xl font-semibold mb-4">Get in Touch</h2>
        <a href="mailto:Bhuvnesh021@gmail.com">
          <button className="px-6 py-2 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700">
            Contact Me
          </button>
        </a>
      </section>
    </div>
  );
}