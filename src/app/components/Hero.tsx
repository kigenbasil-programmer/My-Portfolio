import { motion } from 'motion/react';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';

export function Hero() {
  return (
    <section id="about" className="relative min-h-screen flex items-center justify-center px-6 pt-20 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 -left-4 w-96 h-96 bg-purple-500/10 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
        <div className="absolute top-0 -right-4 w-96 h-96 bg-blue-500/10 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-96 h-96 bg-pink-500/10 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      <div className="container mx-auto max-w-5xl">
        <div className="text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="relative w-40 h-40 mx-auto"
          >
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-600 via-blue-600 to-pink-600 animate-spin-slow"></div>
            <div className="absolute inset-1 rounded-full bg-background flex items-center justify-center">
              <span className="text-5xl bg-gradient-to-br from-purple-600 via-blue-600 to-pink-600 bg-clip-text text-transparent">BK</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="space-y-4"
          >
            <p className="text-lg text-muted-foreground tracking-wider uppercase">Hello, I'm</p>
            <h1 className="text-5xl md:text-7xl lg:text-8xl tracking-tight">
              <span className="bg-gradient-to-r from-purple-600 via-blue-600 to-pink-600 bg-clip-text text-transparent">
                Basil Kigen
              </span>
            </h1>
            <h2 className="text-2xl md:text-3xl lg:text-4xl text-muted-foreground">
              BBIT Professional & Tech Innovator
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
          >
            Transforming business challenges into elegant technical solutions. I bridge the gap between business strategy
            and technology implementation, delivering data-driven insights that drive measurable results.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center pt-8"
          >
            <button
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="group px-8 py-4 bg-gradient-to-r from-purple-600 via-blue-600 to-pink-600 text-white rounded-xl hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 hover:-translate-y-1"
            >
              <span className="flex items-center justify-center gap-2">
                View My Work
                <ArrowDown className="group-hover:translate-y-1 transition-transform" size={20} />
              </span>
            </button>
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 border-2 border-foreground/20 rounded-xl hover:border-foreground/40 hover:bg-accent transition-all duration-300 hover:-translate-y-1"
            >
              Get In Touch
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="flex gap-6 justify-center pt-8"
          >
            <a href="https://github.com/basilkigen" target="_blank" rel="noopener noreferrer" className="p-3 rounded-lg hover:bg-accent transition-colors group">
              <Github className="group-hover:scale-110 transition-transform" size={24} />
            </a>
            <a href="https://linkedin.com/in/basilkigen" target="_blank" rel="noopener noreferrer" className="p-3 rounded-lg hover:bg-accent transition-colors group">
              <Linkedin className="group-hover:scale-110 transition-transform" size={24} />
            </a>
            <a href="mailto:basil.kigen@example.com" className="p-3 rounded-lg hover:bg-accent transition-colors group">
              <Mail className="group-hover:scale-110 transition-transform" size={24} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
