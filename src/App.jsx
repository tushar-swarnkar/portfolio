export default function Portfolio() {
    return (
        <div className="min-h-screen bg-black text-white">
            <header className="sticky top-0 backdrop-blur bg-black/60 border-b border-white/10">
                <nav className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
                    <div className="text-xl font-semibold tracking-wide">Tushar Swarnkar</div>
                    <div className="flex gap-6 text-sm text-white/70">
                        <a href="#about" className="hover:text-white">About</a>
                        <a href="#skills" className="hover:text-white">Skills</a>
                        <a href="#projects" className="hover:text-white">Projects</a>
                        <a href="#contact" className="hover:text-white">Contact</a>
                    </div>
                </nav>
            </header>

            <section className="max-w-6xl mx-auto px-6 pt-20 pb-16 grid md:grid-cols-2 gap-10 items-center">
                <div>
                    <h1 className="text-5xl font-bold leading-tight">Backend Developer <span className="text-white/50">| Cloud & DevOps Enthusiast</span></h1>
                    <p className="mt-6 text-white/70 text-lg leading-relaxed">
                        I build scalable backend systems, production-style applications, and cloud-native solutions using Java, Spring Boot, Docker, Terraform, and AWS.
                    </p>
                    <div className="mt-8 flex gap-4">
                        <a href="#projects" className="px-5 py-3 rounded-2xl bg-white text-black font-medium hover:bg-white/90">View Projects</a>
                        <a href="#contact" className="px-5 py-3 rounded-2xl border border-white/20 hover:border-white/40">Contact Me</a>
                    </div>
                </div>
            </section>

            <section id="about" className="max-w-6xl mx-auto px-6 py-16 border-t border-white/10">
                <h2 className="text-4xl font-semibold mb-6">About</h2>
                <p className="text-white/70 leading-relaxed">
                    I’m a software developer with a strong interest in backend engineering, cloud infrastructure, and DevOps practices. I enjoy building practical, production-style projects using technologies like Java, Spring Boot, Docker, Terraform, and AWS. I’m particularly interested in designing scalable systems and understanding how applications run in real-world environments. I continuously improve my skills through hands-on projects and modern development workflows.
                </p>
                <div className="mt-6 text-white/60 text-sm">
                    <p>B.Tech CSE (AI & ML), VIT Bhopal University (2021 – 2025)</p>
                </div>
            </section>

            <section id="skills" className="max-w-6xl mx-auto px-6 py-16 border-t border-white/10">
                <h2 className="text-4xl font-semibold mb-10">Skills & Technologies</h2>
                <div className="grid md:grid-cols-2 gap-6">
                    {[
                        { title: 'Languages', items: ['Java', 'JavaScript (Node.js)'] },
                        { title: 'Frameworks', items: ['Spring Boot', 'Express.js', 'Hibernate', 'Maven'] },
                        { title: 'DevOps & Tools', items: ['Docker', 'Kubernetes', 'Terraform', 'Kafka', 'Redis'] },
                        { title: 'Cloud & Databases', items: ['AWS (EC2, S3, Lambda, RDS, DynamoDB)', 'MySQL', 'MongoDB'] },
                    ].map((group) => (
                        <div key={group.title} className="p-5 rounded-2xl bg-white/5 border border-white/10">
                            <h3 className="text-lg font-medium mb-3">{group.title}</h3>
                            <div className="flex flex-wrap gap-2 text-sm text-white/70">
                                {group.items.map((item) => (
                                    <span key={item} className="px-3 py-1 rounded-xl bg-white/10">{item}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>



            <section id="projects" className="max-w-6xl mx-auto px-6 py-16 border-t border-white/10">
                <h2 className="text-4xl font-semibold mb-10">Projects</h2>



                <div className="space-y-10">
                    <div>

                        <h3 className="text-2xl font-medium mb-4 text-white/80">DevOps & Cloud Projects</h3>
                        <div className="grid md:grid-cols-2 gap-6">
                            {[
                                {
                                    name: 'Smart Expense Insights System (SEIS)',
                                    desc: [
                                        'Designed a container-first backend deployment workflow using Docker',
                                        'Orchestrated multi-service setup with Docker Compose & MySQL',
                                        'Focused on reproducible environments & infrastructure consistency',
                                        'Deployed on AWS EC2 simulating production-style cloud deployment',
                                    ],
                                    stack: 'Docker, Docker Compose, AWS EC2, MySQL, Spring Boot',
                                    link: 'https://github.com/tushar-swarnkar/SEIS',
                                },
                                {
                                    name: 'AWS Infrastructure code - Terraform',
                                    desc: [
                                        'Developed reusable Terraform modules following IaC principles',
                                        'Provisioned AWS resources including VPC, subnets & security groups',
                                        'Designed modular infrastructure for scalability & repeatability',
                                        'Focused on version-controlled and environment-consistent setups',
                                    ],
                                    stack: 'Terraform (HCL), AWS (EC2, VPC, Networking), Modules',
                                    link: 'https://github.com/tushar-swarnkar/terraform-infrastructure-app-module',
                                },
                            ].map((project) => (
                                <div key={project.name} className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-white/30 transition">
                                    <h4 className="text-lg font-medium">{project.name}</h4>

                                    <ul className="text-white/70 text-sm mt-3 space-y-1">
                                        {project.desc.map((point) => (
                                            <li key={point}>• {point}</li>
                                        ))}
                                    </ul>

                                    <p className="text-white/50 text-xs mt-4">Tech Stack: {project.stack}</p>

                                    <a href={project.link} target="_blank" className="inline-block mt-3 text-sm text-white/70 hover:text-white">
                                        View on GitHub →
                                    </a>
                                </div>
                            ))}
                        </div>
                    </div>


                    <div>
                        <h3 className="text-2xl font-medium mb-4 text-white/80">Java Backend Projects</h3>
                        <div className="grid md:grid-cols-2 gap-6">
                            {[
                                {
                                    name: 'Secure Expense Tracker API',
                                    desc: [
                                        'Built a backend service for managing personal expenses with Spring Boot',
                                        'Implemented role‑based access control with JWT authentication & Spring Security',
                                        'Designed REST APIs for logging, retrieving, and filtering expenses by month/year',
                                        'Enabled admin functionality to manage user roles and ensure data integrity',
                                    ],
                                    stack: 'Java, Spring Boot, Spring Security, JWT, MySQL, Maven',
                                    link: 'https://github.com/tushar-swarnkar/expense‑tracker',
                                },
                                {
                                    name: 'Cafe Management System',
                                    desc: [
                                        'Developed RESTful APIs for managing core cafe operations',
                                        'Implemented authentication & authorization using Spring Security',
                                        'Designed layered architecture for controllers, services & persistence',
                                        'Integrated MySQL with JPA/Hibernate for relational data management',
                                    ],
                                    stack: 'Java, Spring Boot, Spring Security, MySQL, Maven',
                                    link: 'https://github.com/tushar-swarnkar/cafe-management-system',
                                },
                                {
                                    name: 'Journal App',
                                    desc: [
                                        'Built a secure backend supporting authenticated journal entries',
                                        'Designed structured REST APIs using Spring Boot best practices',
                                        'Integrated MongoDB for flexible document storage',
                                        'Focused on clean layering & maintainable service design',
                                    ],
                                    stack: 'Java, Spring Boot, MongoDB, Maven',
                                    link: 'https://github.com/tushar-swarnkar/Journal-App',
                                },
                            ].map((project) => (
                                <div key={project.name} className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-white/30 transition">
                                    <h4 className="text-lg font-medium">{project.name}</h4>
                                    <ul className="text-white/70 text-sm mt-3 space-y-1">
                                        {project.desc.map((point) => (
                                            <li key={point}>• {point}</li>
                                        ))}
                                    </ul>
                                    <p className="text-white/50 text-xs mt-4">Tech Stack: {project.stack}</p>
                                    <a href={project.link} target="_blank" className="inline-block mt-3 text-sm text-white/70 hover:text-white">
                                        View on GitHub →
                                    </a>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section id="contact" className="max-w-6xl mx-auto px-6 py-16 border-t border-white/10 pb-24">
                <h2 className="text-3xl font-semibold mb-6">Contact</h2>
                <div className="grid md:grid-cols-2 gap-4 text-white/70">
                    <p>Email: swarnkar.tushar03@gmail.com</p>
                    <p>Phone: +91 8091302194</p>
                    <p>LinkedIn: linkedin.com/in/tushar-swarnkar</p>
                    <p>GitHub: github.com/tushar-swarnkar</p>
                    <p>LeetCode: leetcode.com/tushar_swarnkar</p>
                </div>
            </section>
        </div>
    );
}
