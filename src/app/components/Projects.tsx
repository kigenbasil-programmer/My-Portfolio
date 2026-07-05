import { motion } from 'motion/react';
import { ExternalLink, Github, TrendingUp, Shield, Zap, Target } from 'lucide-react';

export function Projects() {
  const projects = [
    {
      title: 'E-Commerce Analytics Platform',
      description: 'Enterprise-grade analytics dashboard delivering real-time insights into sales performance, customer behavior, and market trends. Reduced reporting time by 75% and increased data accuracy to 99.8%.',
      impact: '+250% ROI',
      icon: TrendingUp,
      technologies: ['React', 'Python', 'PostgreSQL', 'AWS', 'Tableau'],
      gradient: 'from-purple-500 to-indigo-500',
      metrics: ['10M+ transactions/day', '99.9% uptime', '2.5s avg response']
    },
    {
      title: 'Business Process Automation Suite',
      description: 'Intelligent automation platform that transformed manual workflows into seamless digital processes. Achieved 40% reduction in processing time and eliminated 95% of human errors.',
      impact: '40% time saved',
      icon: Zap,
      technologies: ['Node.js', 'MongoDB', 'Express', 'React', 'RabbitMQ'],
      gradient: 'from-blue-500 to-cyan-500',
      metrics: ['15+ processes automated', '1000+ hours saved/month', '$2M cost reduction']
    },
    {
      title: 'Enterprise Inventory Intelligence',
      description: 'AI-powered inventory management system with predictive analytics and real-time tracking. Optimized stock levels, reduced waste by 30%, and improved fulfillment accuracy.',
      impact: '30% waste reduction',
      icon: Target,
      technologies: ['Java', 'Spring Boot', 'MySQL', 'Angular', 'TensorFlow'],
      gradient: 'from-pink-500 to-rose-500',
      metrics: ['50K+ SKUs managed', '98% forecast accuracy', 'Real-time sync']
    },
    {
      title: 'Next-Gen CRM Platform',
      description: 'Comprehensive customer relationship management system with advanced analytics, automated lead scoring, and 360° customer insights. Increased conversion rates by 45%.',
      impact: '+45% conversions',
      icon: Shield,
      technologies: ['Python', 'Django', 'PostgreSQL', 'Vue.js', 'Redis'],
      gradient: 'from-emerald-500 to-teal-500',
      metrics: ['100K+ customers', '360° view', 'AI-powered insights']
    }
  ];

  return (
    <section id="projects" className="min-h-screen flex items-center justify-center px-6 py-20">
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
              Featured Projects
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Transforming business challenges into measurable success stories
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="group relative bg-card/50 backdrop-blur-sm border border-border rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-300 hover:-translate-y-2"
              >
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${project.gradient}`}></div>

                <div className="p-8">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${project.gradient} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                      <Icon className="text-white" size={32} />
                    </div>
                    <div className={`px-4 py-2 rounded-full bg-gradient-to-r ${project.gradient} text-white text-sm`}>
                      {project.impact}
                    </div>
                  </div>

                  <h3 className="text-2xl mb-3 group-hover:bg-gradient-to-r group-hover:from-purple-600 group-hover:to-pink-600 group-hover:bg-clip-text group-hover:text-transparent transition-all">
                    {project.title}
                  </h3>

                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="grid grid-cols-3 gap-2 mb-6">
                    {project.metrics.map((metric, metricIdx) => (
                      <div key={metricIdx} className="text-center p-2 bg-muted/50 rounded-lg">
                        <p className="text-xs text-muted-foreground">{metric}</p>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech, techIdx) => (
                      <span
                        key={techIdx}
                        className="px-3 py-1.5 bg-accent/50 text-accent-foreground rounded-lg text-sm border border-border/50"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    <a
                      href="#"
                      className="flex items-center gap-2 px-4 py-2 bg-foreground text-background rounded-lg hover:opacity-90 transition-opacity"
                    >
                      <span>View Project</span>
                      <ExternalLink size={16} />
                    </a>
                    <a
                      href="#"
                      className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg hover:bg-accent transition-colors"
                    >
                      <Github size={16} />
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
