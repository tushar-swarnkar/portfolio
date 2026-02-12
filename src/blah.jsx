<section id="projects" className="max-w-6xl mx-auto px-6 py-16 border-t border-white/10">
    <h2 className="text-4xl font-semibold mb-10">Projects</h2>

    <div className="grid md:grid-cols-2 gap-6">
        {[
            {
                name: 'Smart Expense Insights System (SEIS)',
                desc: [
                    'Engineered a production-style Spring Boot backend focused on scalability',
                    'Designed modular service layers and persistent MySQL storage',
                    'Implemented container-first workflows using Docker & Compose',
                    'Deployed on AWS EC2 simulating real-world environments',
                ],
                stack: 'Java, Spring Boot, MySQL, Docker, Docker Compose, AWS EC2',
                link: 'https://github.com/tushar-swarnkar/SEIS',
            },
            {
                name: 'AWS Infrastructure using Terraform',
                desc: [
                    'Developed reusable Terraform modules following IaC principles',
                    'Provisioned AWS resources including VPC, subnets & security groups',
                    'Designed modular infrastructure for scalability & repeatability',
                    'Focused on version-controlled and environment-consistent setups',
                ],
                stack: 'Terraform (HCL), AWS (EC2, VPC, Networking), Modules',
                link: 'https://github.com/tushar-swarnkar/terraform-infrastructure-app-module',
            },
            {
                name: 'Subscription Tracker',
                desc: [
                    'Designed RESTful APIs for subscription & reminder management',
                    'Implemented modular Express.js routing & controller structure',
                    'Modeled flexible NoSQL schemas using MongoDB',
                    'Focused on lightweight architecture & maintainable services',
                ],
                stack: 'Node.js, Express.js, MongoDB',
                link: 'https://github.com/tushar-swarnkar/subscription-tracker',
            },
            {
                name: 'Journal App',
                desc: [
                    'Built a secure journaling backend with authenticated access',
                    'Designed structured REST APIs using Spring Boot',
                    'Integrated MongoDB for flexible document storage',
                    'Emphasized clean layering & maintainable architecture',
                ],
                stack: 'Java, Spring Boot, MongoDB, Maven',
                link: 'https://github.com/tushar-swarnkar/Journal-App',
            },
        ].map((project) => (
            <div
                key={project.name}
                className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-white/30 transition"
            >
                <h3 className="text-lg font-medium">{project.name}</h3>

                <ul className="text-white/70 text-sm mt-3 space-y-1">
                    {project.desc.map((point) => (
                        <li key={point}>• {point}</li>
                    ))}
                </ul>

                <p className="text-white/50 text-xs mt-4">
                    Tech Stack: {project.stack}
                </p>

                <a
                    href={project.link}
                    target="_blank"
                    className="inline-block mt-3 text-sm text-white/70 hover:text-white"
                >
                    View on GitHub →
                </a>
            </div>
        ))}
    </div>
</section>