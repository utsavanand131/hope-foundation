import { motion } from 'framer-motion';

// Import donor logos (WebP)
import whoLogo from '../assets/logos/who.webp';
import unicefLogo from '../assets/logos/unicef.webp';
import tataLogo from '../assets/logos/tata-trusts.webp';

import infosysLogo from '../assets/logos/infosys.webp';
import gatesLogo from '../assets/logos/gates.webp';

const Donors = () => {
  const donors = [
    { name: 'World Health Organization', logo: whoLogo },
    { name: 'UNICEF', logo: unicefLogo },
    { name: 'Tata Trusts', logo: tataLogo },
    { name: 'Infosys Foundation', logo: infosysLogo },
    { name: 'Bill & Melinda Gates Foundation', logo: gatesLogo },
  ];

  return (
    <section className="py-20 bg-white overflow-hidden">
      {/* Section Heading */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Donors
          </h2>
          <p className="text-xl text-gray-600">
            Trusted by leading organizations worldwide
          </p>
        </motion.div>
      </div>

      {/* Moving Marquee */}
      <div className="relative">
        <div className="flex overflow-hidden">
          <motion.div
            className="flex gap-16 pr-16"
            animate={{ x: [0, -1200] }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: 'loop',
                duration: 25,
                ease: 'linear',
              },
            }}
          >
            {[...donors, ...donors].map((donor, index) => (
              <div
                key={index}
                className="flex-shrink-0 min-w-[280px] bg-gradient-to-br from-rose-50 to-orange-50 rounded-2xl px-12 py-8 shadow-lg"
              >
                <div className="flex flex-col items-center justify-center text-center">
                  <img
                    src={donor.logo}
                    alt={donor.name}
                    className="h-16 w-auto mb-4 object-contain grayscale hover:grayscale-0 transition duration-300"
                  />
                  <h3 className="text-lg font-semibold text-gray-900">
                    {donor.name}
                  </h3>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Donors;
