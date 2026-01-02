import { motion } from 'framer-motion';
const Mission = ({ setCurrentSection }) => {
  return (
    <section className="py-20 bg-gradient-to-br from-rose-500 to-orange-500 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-8">Our Mission</h2>
          <p className="text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed mb-12">
            To empower underserved communities through comprehensive programs in education, healthcare, and sustainable development, creating pathways to opportunity and dignity for all.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setCurrentSection('Donate')}
            className="bg-white text-rose-500 px-10 py-4 rounded-full font-bold text-lg hover:shadow-2xl transition-all"
          >
            Join Our Mission
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
export default Mission;