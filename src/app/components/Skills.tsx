import { motion } from 'motion/react';
import { Code2, Briefcase, Users, Database, Cloud, LineChart } from 'lucide-react';

export function Skills() {
  const skillCategories = [
    {
      title: 'Technical Excellence',
      icon: Code2,
      color: 'from-purple-500 to-purple-600',
      skills: [
        { name: 'Programming', level: 90, tech: 'Java, Python, JavaScript' },
        { name: 'Web Development', level: 85, tech: 'React, Node.js, TypeScript' },
        { name: 'Database Management', level: 88, tech: 'SQL, MongoDB, PostgreSQL' }
      ]
    },
    {
      title: 'Cloud & Infrastructure',
      icon: Cloud,
      color: 'from-blue-500 to-blue-600',
      skills: [
        { name: 'Cloud Platforms', level: 82, tech: 'AWS, Azure, GCP' },
        { name: 'DevOps', level: 78, tech: 'Docker, CI/CD, Git' },
        { name: 'System Architecture', level: 80, tech: 'Microservices, APIs' }
      ]
    },
    {
      title: 'Data & Analytics',
      icon: LineChart,
      color: 'from-pink-500 to-pink-600',
      skills: [
        { name: 'Data Analysis', level: 87, tech: 'Python, R, Excel' },
        { name: 'Visualization', level: 85, tech: 'Tableau, Power BI' },
        { name: 'Machine Learning', level: 75, tech: 'TensorFlow, Scikit-learn' }
      ]
    },
    {
      title: 'Business Acumen',
      icon: Briefcase,
      color: 'from-indigo-500 to-indigo-600',
      skills: [
        { name: 'Business Analysis', level: 92, tech: 'Requirements, Process Design' },
        { name: 'Project Management', level: 88, tech: 'Agile, Scrum, Kanban' },
        { name: 'Strategic Planning', level: 85, tech: 'Roadmapping, KPIs' }
      ]
    },
    {
      title: 'Database Expertise',
      icon: Database,
      color: 'from-cyan-500 to-cyan-600',
      skills: [
        { name: 'SQL Databases', level: 90, tech: 'MySQL, PostgreSQL' },
        { name: 'NoSQL', level: 82, tech: 'MongoDB, Redis' },
        { name: 'Data Modeling', level: 86, tech: 'ERD, Schema Design' }
      ]
    },
    {
      title: 'Leadership & Collaboration',
      icon: Users,
      color: 'from-emerald-500 to-emerald-600',
      skills: [
        { name: 'Team Leadership', level: 88, tech: 'Mentoring, Coaching' },
        { name: 'Communication', level: 92, tech: 'Stakeholder Management' },
        { name: 'Problem Solving', level: 90, tech: 'Critical Thinking' }
      ]
    }
  ];

  return (
    <section id="skills" className="min-h-screen flex items-center justify-center px-6 py-20 bg-muted/20">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl mb-4">
            <span className="bg-gradient-to-r from-purple-600 via-blue-600 to-pink-600 bg-clip-text text-transparent">
              Skills & Expertise
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A comprehensive blend of technical prowess and business intelligence
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, idx) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="group bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-6 hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-300 hover:-translate-y-2"
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className="text-white" size={28} />
                </div>

                <h3 className="text-xl mb-6">{category.title}</h3>

                <div className="space-y-4">
                  {category.skills.map((skill, skillIdx) => (
                    <div key={skillIdx}>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm">{skill.name}</span>
                        <span className="text-sm text-muted-foreground">{skill.level}%</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ delay: idx * 0.1 + skillIdx * 0.1, duration: 1, ease: "easeOut" }}
                          className={`h-full bg-gradient-to-r ${category.color} rounded-full`}
                        />
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">{skill.tech}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
