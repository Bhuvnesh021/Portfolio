import React from "react";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gray-100 text-gray-800 p-8">
      {/* Header */}
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-2">Bhuvnesh Jain</h1>
        <p className="text-lg text-gray-600">Principal Engineer</p>
        <p className="text-sm text-gray-500 mt-2">
          Marathahalli, Bangalore | +91 7891509113 |{" "}
          <a
            href="mailto:bhuvnesh021@gmail.com"
            className="text-blue-600 hover:underline"
          >
            bhuvnesh021@gmail.com
          </a>{" "}
          | <a href="https://www.linkedin.com/in/bhuvnesh-jain-88305266/" className="text-blue-600 hover:underline">LinkedIn</a> |{" "}
          <a href="https://github.com/Bhuvnesh021" className="text-blue-600 hover:underline">GitHub</a>
        </p>
      </header>

      {/* Professional Summary */}
      <section className="mb-12 max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold mb-4">Professional Summary</h2>
        <div className="p-4 bg-white rounded-xl shadow">
          <p>
            Backend Software Engineer with 9 years of experience in designing, developing,
            and deploying highly scalable, distributed, and resilient backend systems.
            Proven expertise in Kotlin, Java, Vert.x, Spring Boot, MongoDB, Kafka, and AWS cloud
            services. Adept in microservices architecture, event-driven systems, RESTful APIs,
            and CI/CD automation. Experienced in Agile methodologies with a focus on performance
            optimization, clean code practices, and problem-solving using data structures
            and algorithms.
          </p>
        </div>
      </section>

      {/* Technical Skills */}
      <section className="mb-12 max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold mb-4">Technical Skills</h2>
        <div className="p-4 bg-white rounded-xl shadow">
          <ul className="list-disc list-inside space-y-2">
            <li><strong>Programming Languages:</strong> Kotlin, Java, SQL</li>
            <li><strong>Frameworks:</strong> Spring Boot, Vert.x, Hibernate, JPA</li>
            <li><strong>Backend:</strong> Spring Boot, Vert.x</li>
            <li><strong>Tools:</strong> GitHub, Bitbucket, Agile, JIRA, Swagger, JUnit, REST API, Microservices</li>
            <li><strong>Databases:</strong> MongoDB, PostgreSQL, Oracle</li>
            <li><strong>Platforms:</strong> AWS (S3, Lambda, CloudWatch), Docker, Kubernetes, Jenkins</li>
            <li><strong>Methodologies:</strong> Agile</li>
            <li><strong>Others:</strong> Messaging: Kafka, OOP, GitHub, Bitbucket, DSA, Cloud Architecture</li>
          </ul>
        </div>
      </section>

      {/* Professional Experience */}
      <section className="mb-12 max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold mb-4">Professional Experience (9+ Years)</h2>
        {/* Wissen Technology */}
        <div className="p-4 bg-white rounded-xl shadow mb-4">
          <h3 className="text-xl font-semibold">Principal Engineer | Aug 2025 – Current</h3>
          <p className="text-sm text-gray-500">Wissen Technology | Bengaluru</p>
          <ul className="list-disc list-inside mt-2 space-y-1">
            <li>Designed scalable microservices using Java, Spring Boot, and MongoDB</li>
            <li>Designed and implemented LLD components such as data models, API contracts, and interaction flows.</li>
            <li>Architected and deployed distributed, horizontally scalable services using microservice principles with Kafka and MongoDB.</li>
            <li>Conducted design reviews with cross-functional teams, ensuring alignment on scalability, maintainability, and fault tolerance.</li>
          </ul>
        </div>

        {/* Ness Digital */}
        <div className="p-4 bg-white rounded-xl shadow mb-4">
          <h3 className="text-xl font-semibold">Engineering Lead | Jun 2023 – Aug 2025</h3>
          <p className="text-sm text-gray-500">Ness Digital Engineering | Bengaluru</p>
          <ul className="list-disc list-inside mt-2 space-y-1">
            <li>Designed scalable microservices using Kotlin, Vert.x, and MongoDB, supporting 10M concurrent users.</li>
            <li>Built event-driven workflows using Apache Kafka, improving registration and notification processing time by 30%.</li>
            <li>Integrated AWS services like S3, Lambda, and CloudWatch, enhancing system scalability and monitoring efficiency.</li>
            <li>Developed REST APIs with Swagger documentation, reducing frontend-backend integration time by 40%.</li>
            <li>Led POCs to assess architectural strategies and technology choices, improving decision-making for 9-10 stakeholders.</li>
            <li>Defined and documented HLD for new features, ensuring scalability and fault tolerance.</li>
            <li>Designed and implemented LLD components such as data models, API contracts, and interaction flows.</li>
            <li>Architected and deployed distributed, horizontally scalable services using microservice principles with Kafka and MongoDB.</li>
            <li>Conducted design reviews with cross-functional teams, ensuring alignment on scalability, maintainability, and fault tolerance.</li>
          </ul>
        </div>

        {/* Amdocs */}
        <div className="p-4 bg-white rounded-xl shadow mb-4">
          <h3 className="text-xl font-semibold">Senior Software Developer | Feb 2020 – Jun 2023</h3>
          <p className="text-sm text-gray-500">Amdocs Development Centre | Pune</p>
          <ul className="list-disc list-inside mt-2 space-y-1">
            <li>Developed and maintained microservices using Spring Boot and Java, reducing service latency by 30%.</li>
            <li>Refactored legacy components, improving performance and scalability, enabling 25% faster processing.</li>
            <li>Coordinated with business teams for requirement gathering and solution design, reducing requirement churn by 35%.</li>
            <li>Delivered production fixes under tight deadlines, ensuring 100% service availability.</li>
            <li>Mentored junior developers, improving team productivity and code quality by 50%.</li>
          </ul>
        </div>

        {/* HCE */}
        <div className="p-4 bg-white rounded-xl shadow">
          <h3 className="text-xl font-semibold">Software Developer | Aug 2016 – Dec 2018</h3>
          <p className="text-sm text-gray-500">HCE Secure IT Services | Indore</p>
          <ul className="list-disc list-inside mt-2 space-y-1">
            <li>Built secure, multi-threaded web services for wallet functionality using Java and Hibernate, improving transaction processing time by 30%.</li>
            <li>Designed relational schemas and managed backend using Oracle/PostgreSQL, reducing query execution time by 40%.</li>
            <li>Conducted unit and integration testing with JUnit, ensuring 90% code coverage and secure data flow.</li>
            <li>Collaborated on technical documentation and requirement analysis, improving project delivery timelines by 50%.</li>
          </ul>
        </div>
      </section>

      {/* Projects */}
      <section className="mb-12 max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold mb-4">Projects</h2>
        <div className="p-4 bg-white rounded-xl shadow mb-4">
          <h3 className="text-lg font-semibold">Dynamic Learning Platform | Jun 2023 – Present</h3>
          <p className="text-sm text-gray-500">Ness Digital Engineering</p>
          <ul className="list-disc list-inside mt-2 space-y-1">
            <li>Developed a dynamic learning platform enabling teachers and students to interact, register, and manage courses.</li>
            <li>Integrated organization-level onboarding and class scheduling capabilities.</li>
          </ul>
        </div>
        <div className="p-4 bg-white rounded-xl shadow mb-4">
          <h3 className="text-lg font-semibold">Comcast Orion | Dec 2018 – Jun 2023</h3>
          <p className="text-sm text-gray-500">Amdocs Development Centre</p>
          <ul className="list-disc list-inside mt-2 space-y-1">
            <li>Contributed to the OSS ecosystem that manages order fulfilment and orchestration processes in telecom.</li>
            <li>Integrated multiple systems including inventory and ordering platforms.</li>
          </ul>
        </div>
        <div className="p-4 bg-white rounded-xl shadow">
          <h3 className="text-lg font-semibold">Secure Wallet Platform | Aug 2016 – Dec 2018</h3>
          <p className="text-sm text-gray-500">HCE Secure IT Services</p>
          <ul className="list-disc list-inside mt-2 space-y-1">
            <li>Developed a secure wallet platform supporting mobile client integration, secure authentication, and request handling in a concurrent processing environment.</li>
          </ul>
        </div>
      </section>

      {/* Education */}
      <section className="mb-12 max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold mb-4">Education</h2>
        <div className="p-4 bg-white rounded-xl shadow space-y-2">
          <p><strong>MCA</strong> | 2013 – 2016 | Rajasthan Technical University | Kota, Rajasthan</p>
          <p><strong>BCA</strong> | 2010 – 2013 | University of Kota | Kota, Rajasthan</p>
          <p><strong>Senior Secondary</strong> | 2009 – 2010 | RBSE | Ajmer, Rajasthan</p>
          <p><strong>Secondary</strong> | 2007 – 2008 | RBSE | Ajmer, Rajasthan</p>
        </div>
      </section>

      {/* Contact */}
      <section className="text-center">
        <h2 className="text-2xl font-semibold mb-4">Get in Touch</h2>
        <a href="mailto:bhuvnesh021@gmail.com">
          <button className="px-6 py-2 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700">
            Contact Me
          </button>
        </a>
      </section>
    </div>
  );
}
