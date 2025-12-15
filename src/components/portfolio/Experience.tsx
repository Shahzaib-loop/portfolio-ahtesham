import { motion } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';
import { useAppSelector } from '@/store/hooks';

export const Experience = () => {
  const { workExperience } = useAppSelector((state) => state.portfolio);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="experience" className="py-20 lg:py-32 bg-muted/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={containerVariants}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-accent/10 text-accent text-sm font-medium rounded-full mb-4">
              Career
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Work Experience
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              My professional journey building impactful software solutions across different industries.
            </p>
          </motion.div>

          {/* Timeline */}
          <motion.div variants={itemVariants} className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2" />

              {workExperience.map((experience, index) => (
                <motion.div
                  key={experience.id}
                  variants={itemVariants}
                  className={`relative mb-12 last:mb-0 md:w-1/2 ${
                    index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12 md:ml-auto'
                  }`}
                >
                  {/* Timeline Dot */}
                  <div
                    className={`absolute top-0 w-4 h-4 bg-accent rounded-full border-4 border-background ${
                      index % 2 === 0
                        ? 'left-0 md:left-auto md:-right-2 md:translate-x-1/2'
                        : 'left-0 md:-left-2 md:-translate-x-1/2'
                    }`}
                  />

                  {/* Content Card */}
                  <motion.div
                    className={`ml-8 md:ml-0 bg-card border border-border rounded-2xl p-6 hover:border-accent/30 transition-all duration-300 hover-lift ${
                      index % 2 === 0 ? 'md:mr-0' : 'md:ml-0'
                    }`}
                    whileHover={{ y: -3 }}
                  >
                    {/* Duration Badge */}
                    <div
                      className={`flex items-center gap-2 text-sm text-muted-foreground mb-3 ${
                        index % 2 === 0 ? 'md:justify-end' : ''
                      }`}
                    >
                      <Calendar className="w-4 h-4" />
                      <span className="font-mono">{experience.duration}</span>
                    </div>

                    {/* Role & Company */}
                    <div
                      className={`flex items-start gap-3 mb-3 ${
                        index % 2 === 0 ? 'md:flex-row-reverse' : ''
                      }`}
                    >
                      <div className="p-2 bg-accent/10 rounded-lg shrink-0">
                        <Briefcase className="w-5 h-5 text-accent" />
                      </div>
                      <div className={index % 2 === 0 ? 'md:text-right' : ''}>
                        <h3 className="text-xl font-semibold text-foreground">
                          {experience.role}
                        </h3>
                        <p className="text-accent font-medium">{experience.company}</p>
                      </div>
                    </div>

                    {/* Description */}
                    <p
                      className={`text-muted-foreground text-sm mb-4 ${
                        index % 2 === 0 ? 'md:text-right' : ''
                      }`}
                    >
                      {experience.description}
                    </p>

                    {/* Technologies */}
                    <div
                      className={`flex flex-wrap gap-2 ${
                        index % 2 === 0 ? 'md:justify-end' : ''
                      }`}
                    >
                      {experience.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-muted text-muted-foreground text-xs font-medium rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
