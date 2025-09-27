"use client";

import React from "react";
import { Smile, Clock, UserCheck } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const CounDwon = () => {
  return (
    <section className="w-full mb-16  dark:from-gray-900 dark:to-gray-800 py-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center lg:items-stretch justify-between gap-6">
          {/* Left text / CTA */}
          <div className="flex-1 bg-white dark:bg-gray-900 shadow-md rounded-2xl p-6 lg:p-8">
            <h3 className="text-xl md:text-2xl font-semibold text-gray-900 dark:text-gray-100">
              We're here for you
            </h3>
            <p className="mt-2 text-sm md:text-base text-gray-600 dark:text-gray-300">
              Compassionate care, trusted specialists and 24/7 support — your health is our priority.
            </p>

            <div className="mt-4">
              <Button
                onClick={() => window.location.assign("/contact-us")}
                className="bg-green-600 hover:bg-green-700 text-white"
              >
                Contact Us
              </Button>
            </div>
          </div>

          {/* Stats/cards */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="flex flex-col items-center justify-center gap-3 bg-white dark:bg-gray-900 p-5 rounded-2xl shadow-md text-center"
            >
              <div className="p-3 rounded-full bg-green-100 text-green-600">
                <Smile className="w-6 h-6" />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">12k+</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">Happy Patients</div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12 }}
              className="flex flex-col items-center justify-center gap-3 bg-white dark:bg-gray-900 p-5 rounded-2xl shadow-md text-center"
            >
              <div className="p-3 rounded-full bg-green-100 text-green-600">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">24/7</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">Always Open</div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18 }}
              className="flex flex-col items-center justify-center gap-3 bg-white dark:bg-gray-900 p-5 rounded-2xl shadow-md text-center"
            >
              <div className="p-3 rounded-full bg-green-100 text-green-600">
                <UserCheck className="w-6 h-6" />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">150+</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">Trusted Doctors</div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CounDwon;
