import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { IndianRupee, CreditCard, ArrowRight } from 'lucide-react';
const Donate = ({ setCurrentSection }) => {
  const [selectedAmount, setSelectedAmount] = useState(null);
  const [customAmount, setCustomAmount] = useState('');

  const predefinedAmounts = [500, 1000, 2500, 5000, 10000, 25000];

  return (
    <section className="pt-24 pb-20 bg-gradient-to-br from-rose-50 via-white to-orange-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <button
            onClick={() => setCurrentSection('Home')}
            className="text-rose-500 hover:text-rose-600 font-medium mb-4 flex items-center gap-2 mx-auto"
          >
            <ArrowRight className="w-5 h-5 rotate-180" />
            Back to Home
          </button>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Make a Donation
          </h1>
          <p className="text-xl text-gray-600">
            Your contribution can change lives. Every rupee counts.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-3xl shadow-2xl p-8 md:p-12"
        >
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Select Amount (INR)</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {predefinedAmounts.map((amount) => (
                <motion.button
                  key={amount}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setSelectedAmount(amount);
                    setCustomAmount('');
                  }}
                  className={`${
                    selectedAmount === amount
                      ? 'bg-rose-500 text-white'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  } py-4 px-6 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-1`}
                >
                  <IndianRupee className="w-5 h-5" />
                  {amount.toLocaleString()}
                </motion.button>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <label className="block text-lg font-bold text-gray-900 mb-3">
              Or Enter Custom Amount
            </label>
            <div className="relative">
              <IndianRupee className="absolute left-4 top-1/2 transform -translate-y-1/2 w-6 h-6 text-gray-400" />
              <input
                type="number"
                value={customAmount}
                onChange={(e) => {
                  setCustomAmount(e.target.value);
                  setSelectedAmount(null);
                }}
                placeholder="Enter amount"
                className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-gray-200 focus:border-rose-500 focus:outline-none text-lg"
              />
            </div>
          </div>

          <div className="mb-8 p-6 bg-gradient-to-br from-rose-50 to-orange-50 rounded-xl">
            <h3 className="text-lg font-bold text-gray-900 mb-3">Your Impact</h3>
            <div className="space-y-2 text-gray-700">
              <p className="flex items-start gap-2">
                <span className="text-rose-500 font-bold">₹500</span> 
                <span>provides educational materials for 5 children</span>
              </p>
              <p className="flex items-start gap-2">
                <span className="text-rose-500 font-bold">₹2,500</span> 
                <span>funds a health checkup camp for 50 people</span>
              </p>
              <p className="flex items-start gap-2">
                <span className="text-rose-500 font-bold">₹10,000</span> 
                <span>supports skill training for 10 youth</span>
              </p>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Donation Details</h3>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Full Name"
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-rose-500 focus:outline-none"
              />
              <input
                type="email"
                placeholder="Email Address"
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-rose-500 focus:outline-none"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-rose-500 focus:outline-none"
              />
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-gradient-to-r from-rose-500 to-orange-500 text-white py-4 rounded-xl font-bold text-xl hover:shadow-xl transition-all flex items-center justify-center gap-2"
          >
            <CreditCard className="w-6 h-6" />
            Proceed to Payment
          </motion.button>

          <p className="text-center text-sm text-gray-500 mt-6">
            Your donation is tax deductible under Section 80G of the Income Tax Act
          </p>
        </motion.div>
      </div>
    </section>
  );
};
export default Donate;
