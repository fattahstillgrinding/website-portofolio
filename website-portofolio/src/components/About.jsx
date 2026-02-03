// components/About.jsx
import { motion } from 'framer-motion';
import { Award, Briefcase, Users } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: <Briefcase />, value: '3+', label: 'Years Experience' },
    { icon: <Award />, value: '50+', label: 'Projects Completed' },
    { icon: <Users />, value: '30+', label: 'Happy Clients' },
  ];

  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image/Illustration */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative w-full h-96">
              <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary rounded-3xl" />
              <div className="absolute -bottom-6 -right-6 w-full h-full border-4 border-gray-200 rounded-3xl" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-white text-center p-8">
                  <div className="text-6xl mb-4">👨‍💻</div>
                  <p className="text-2xl font-bold">Passionate Developer</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              About <span className="text-primary">Me</span>
            </h2>
            
            <p className="text-gray-600 text-lg mb-8">
              I'm a passionate Frontend Developer with 3+ years of experience 
              creating beautiful and functional web applications. I specialize 
              in React.js and modern JavaScript ecosystems.
            </p>
            
            <p className="text-gray-600 text-lg mb-8">
              My approach combines technical expertise with creative problem-solving 
              to deliver exceptional user experiences. I believe in writing clean, 
              maintainable code and staying up-to-date with the latest web technologies.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="text-center p-4 bg-gray-50 rounded-xl"
                >
                  <div className="text-primary mb-2 flex justify-center">
                    {stat.icon}
                  </div>
                  <div className="text-2xl font-bold mb-1">{stat.value}</div>
                  <div className="text-gray-600 text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-shadow"
            >
              Let's Work Together
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;