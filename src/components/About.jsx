import { motion } from 'framer-motion';
import { Users, Target, TrendingUp } from 'lucide-react';

const About = () => (
  <section className="py-20 bg-white">
    <div className="max-w-7xl mx-auto px-4">
      <h2 className="text-5xl font-bold text-center mb-12">About Hope Foundation</h2>

      <div className="grid md:grid-cols-3 gap-8">
        {[Users, Target, TrendingUp].map((Icon, i) => (
          <motion.div key={i} className="p-8 rounded-2xl bg-rose-50">
            <Icon className="w-12 h-12 text-rose-500 mb-4" />
            <p className="text-gray-600">Creating sustainable community impact.</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default About;
