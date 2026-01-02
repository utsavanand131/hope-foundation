import { motion } from 'framer-motion';
import { Heart, ArrowRight } from 'lucide-react';

const Hero = ({ setCurrentSection }) => (
  <section className="pt-24 min-h-screen flex items-center bg-gradient-to-br from-rose-50 to-orange-50">
    <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12">
      <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }}>
        <h1 className="text-6xl font-bold mb-6">
          Transforming Lives Through <span className="text-rose-500">Hope</span>
        </h1>
        <p className="text-xl mb-8 text-gray-600">
          Together, we can create lasting change.
        </p>
        <button
          onClick={() => setCurrentSection('Donate')}
          className="bg-rose-500 text-white px-8 py-4 rounded-full flex items-center gap-2"
        >
          Get Involved <ArrowRight />
        </button>
      </motion.div>

      <div className="flex items-center justify-center">
        <Heart className="w-40 h-40 text-rose-400" />
      </div>
    </div>
  </section>
);

export default Hero;
