import { motion } from 'motion/react';
import { Briefcase, GraduationCap, Award, Calendar } from 'lucide-react';

export function Experience() {
  const experiences = [
    {
      title: 'IT Business Analyst Intern',
      company: 'Tech Solutions Inc.',
      period: '2025 - Present',
      type: 'work',
      icon: Briefcase,
      gradient: 'from-purple-500 to-indigo-500',
      description: 'Spearheading cross-functional initiatives to bridge business requirements with technical solutions. Leading data-driven decision-making processes and strategic technology implementations.',
      achievements: [
        'Improved reporting efficiency by 30% through automated data pipelines',
        'Led CRM system implementation serving 5,000+ users',
        'Delivered 15+ business intelligence reports to C-suite executives',
        'Reduced operational costs by $150K annually through process optimization'
      ]
    },
    {
      title: 'Junior Developer',
      company: 'Digital Innovations Ltd.',
      period: '2024 - 2025',
      type: 'work',
      icon: Briefcase,
      gradient: 'from-blue-500 to-cyan-500',
      description: 'Engineered scalable web applications and optimized database architectures. Championed agile methodologies and collaborated on enterprise-level solutions.',
      achievements: [
        'Architected and deployed 5+ production-grade web applications',
        'Reduced database query response time by 25% through optimization',
        'Mentored 3 junior developers in best coding practices',
        'Contributed to open-source projects with 1,000+ GitHub stars'
      ]
    },
    {
      title: 'Bachelor of Business Information Technology',
      company: 'University Name',
      period: '2022 - 2026',
      type: 'education',
      icon: GraduationCap,
      gradient: 'from-pink-500 to-rose-500',
      description: 'Comprehensive program blending business strategy, information systems, and software engineering. Focus on data analytics, enterprise architecture, and digital transformation.',
      achievements: [
        'Dean\'s List recognition for 3 consecutive semesters',
        'Led university Tech Innovation Club with 200+ members',
        'Published research on AI in business process automation',
        'GPA: 3.8/4.0 - Top 10% of graduating class'
      ]
    }
  ];

  return (
    <section id="experience" className="min-h-screen flex items-center justify-center px-6 py-20 bg-muted/20">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl mb-4">
            <span className="bg-gradient-to-r from-purple-600 via-blue-600 to-pink-600 bg-clip-text text-transparent">
              Experience & Education
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A journey of continuous growth and impactful contributions
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 via-blue-500 to-pink-500"></div>

          <div className="space-y-12">
            {experiences.map((exp, idx) => {
              const Icon = exp.icon;
              const isEven = idx % 2 === 0;

              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.2, duration: 0.5 }}
                  className={`relative flex flex-col md:flex-row gap-8 ${isEven ? 'md:flex-row-reverse' : ''}`}
                >
                  <div className="md:w-1/2"></div>

                  <div className={`absolute left-0 md:left-1/2 top-8 -ml-6 md:-ml-6 w-12 h-12 rounded-full bg-gradient-to-br ${exp.gradient} flex items-center justify-center z-10 shadow-lg`}>
                    <Icon className="text-white" size={24} />
                  </div>

                  <div className="md:w-1/2 pl-16 md:pl-0">
                    <div className="group bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-6 hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-300 hover:-translate-y-2">
                      <div className={`h-1 w-20 bg-gradient-to-r ${exp.gradient} rounded-full mb-4`}></div>

                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-xl md:text-2xl pr-4">{exp.title}</h3>
                        <div className="flex items-center gap-2 text-muted-foreground text-sm whitespace-nowrap">
                          <Calendar size={16} />
                          <span>{exp.period}</span>
                        </div>
                      </div>

                      <p className={`text-lg bg-gradient-to-r ${exp.gradient} bg-clip-text text-transparent mb-4`}>
                        {exp.company}
                      </p>

                      <p className="text-muted-foreground mb-6 leading-relaxed">
                        {exp.description}
                      </p>

                      <div className="space-y-3">
                        {exp.achievements.map((achievement, achIdx) => (
                          <div key={achIdx} className="flex items-start gap-3">
                            <div className={`mt-1 w-1.5 h-1.5 rounded-full bg-gradient-to-r ${exp.gradient} flex-shrink-0`}></div>
                            <p className="text-sm text-muted-foreground leading-relaxed">{achievement}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
