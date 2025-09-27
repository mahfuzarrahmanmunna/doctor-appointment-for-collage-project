"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  CalendarCheck,
  Stethoscope,
  Video,
  HeartPulse,
  Syringe,
  UserRound,
  Truck,
  FlaskRound,
  FileText,
  Ambulance,
  Activity,
} from "lucide-react";

// Modal Component
const Modal = ({ isOpen, onClose, service }) => {
  if (!isOpen || !service) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4">
      <div className="bg-white dark:bg-gray-900 p-8 rounded-3xl max-w-lg w-full shadow-lg relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 dark:hover:text-white text-2xl"
          aria-label="Close modal"
        >
          &times;
        </button>
        <div
          className={`mb-6 flex items-center justify-center rounded-full w-20 h-20 mx-auto ${service.iconBg}`}
        >
          {service.icon}
        </div>
        <h3 className="text-3xl font-semibold text-center text-gray-900 dark:text-gray-100 mb-4">
          {service.title}
        </h3>
        <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed text-center">
          {service.desc}
        </p>
      </div>
    </div>
  );
};

// Main Page
const services = [
  {
    icon: <CalendarCheck className="h-12 w-12 text-green-600" />,
    title: "Easy Appointment",
    desc: "Book appointments with your preferred doctor in just a few clicks, with real-time availability and instant confirmation to fit your busy schedule.",
    iconBg: "bg-green-100 dark:bg-green-800",
  },
  {
    icon: <Stethoscope className="h-12 w-12 text-teal-600" />,
    title: "Specialist Doctors",
    desc: "Access a wide network of certified specialists across various medical fields ensuring expert care tailored to your health needs.",
    iconBg: "bg-teal-100 dark:bg-teal-800",
  },
  {
    icon: <Video className="h-12 w-12 text-purple-600" />,
    title: "Video Consultation",
    desc: "Consult with qualified doctors online from the comfort and safety of your home, with secure and confidential video sessions.",
    iconBg: "bg-purple-100 dark:bg-purple-800",
  },
  {
    icon: <HeartPulse className="h-12 w-12 text-red-600" />,
    title: "Health Checkups",
    desc: "Comprehensive and affordable health checkup packages designed to monitor your well-being and prevent illnesses proactively.",
    iconBg: "bg-red-100 dark:bg-red-800",
  },
  {
    icon: <Syringe className="h-12 w-12 text-yellow-600" />,
    title: "Vaccination",
    desc: "Easily schedule vaccinations for yourself and your family, with reminders and follow-ups to keep your health protected year-round.",
    iconBg: "bg-yellow-100 dark:bg-yellow-800",
  },
  {
    icon: <UserRound className="h-12 w-12 text-indigo-600" />,
    title: "24/7 Support",
    desc: "Our dedicated support team is available around the clock to answer your questions and assist you anytime, anywhere.",
    iconBg: "bg-indigo-100 dark:bg-indigo-800",
  },
  {
    icon: <Truck className="h-12 w-12 text-orange-600" />,
    title: "Medicine Delivery",
    desc: "Order prescribed medicines online and get them delivered safely to your doorstep quickly and reliably.",
    iconBg: "bg-orange-100 dark:bg-orange-800",
  },
  {
    icon: <FlaskRound className="h-12 w-12 text-cyan-600" />,
    title: "Lab Test Booking",
    desc: "Schedule diagnostic tests with home sample collection and get accurate reports digitally within 24-48 hours.",
    iconBg: "bg-cyan-100 dark:bg-cyan-800",
  },
  {
    icon: <FileText className="h-12 w-12 text-pink-600" />,
    title: "Digital Health Records",
    desc: "Securely store, manage, and access your complete health records anytime, ensuring seamless communication with your doctors.",
    iconBg: "bg-pink-100 dark:bg-pink-800",
  },
  {
    icon: <Ambulance className="h-12 w-12 text-red-700" />,
    title: "Emergency Care",
    desc: "Instant access to ambulance services and urgent medical care at your fingertips, helping you act fast in emergencies.",
    iconBg: "bg-red-200 dark:bg-red-900",
  },
  {
    icon: <Activity className="h-12 w-12 text-lime-600" />,
    title: "Wellness Programs",
    desc: "Personalized diet, fitness, and lifestyle plans crafted by experts to help you achieve your best health and wellness goals.",
    iconBg: "bg-lime-100 dark:bg-lime-800",
  },
];

export default function Page() {
  const [selectedService, setSelectedService] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleLearnMore = (service) => {
    setSelectedService(service);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedService(null);
  };

  return (
    <section className="min-h-screen py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-6 lg:px-20">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-extrabold text-center text-gray-900 dark:text-gray-100 mb-8"
        >
          Comprehensive Healthcare Services
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="max-w-4xl mx-auto text-center text-gray-700 dark:text-gray-300 mb-16 text-xl leading-relaxed"
        >
          We provide more than just doctor appointments — experience a complete range of healthcare solutions designed for your and your family’s well-being, anytime and anywhere.
        </motion.p>

        {/* Services Grid */}
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              whileHover={{
                scale: 1.03,
                boxShadow: "0 12px 20px rgba(0,0,0,0.12)",
              }}
              className="bg-white dark:bg-gray-800 rounded-3xl shadow-md cursor-pointer p-10 flex flex-col items-center text-center"
            >
              <div
                className={`mb-6 flex items-center justify-center rounded-full w-20 h-20 ${service.iconBg}`}
              >
                {service.icon}
              </div>
              <h3 className="text-3xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                {service.title}
              </h3>
              <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
                {service.desc}
              </p>
              <button
                onClick={() => handleLearnMore(service)}
                className="mt-8 px-8 py-3 bg-green-600 text-white font-semibold rounded-full hover:bg-green-700 transition"
                aria-label={`Learn more about ${service.title}`}
              >
                Learn More
              </button>
            </motion.div>
          ))}
        </div>

        {/* Why Choose Us Section */}
        <motion.div
          className="mt-24 bg-green-50 dark:bg-green-900 rounded-3xl p-14 max-w-5xl mx-auto text-center shadow-lg"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-4xl font-bold text-green-800 dark:text-green-300 mb-8">
            Why Choose Us?
          </h3>
          <p className="text-gray-700 dark:text-gray-300 text-xl max-w-4xl mx-auto leading-relaxed">
            Our healthcare platform is designed with your convenience and wellness in mind. From seamless online appointments, access to expert doctors, and round-the-clock support, to doorstep medicine delivery and comprehensive wellness plans — we cover it all to ensure your health journey is effortless and effective. We strive to combine technology and compassionate care to deliver a holistic health experience for you and your family.
          </p>
        </motion.div>
      </div>

      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        service={selectedService}
      />
    </section>
  );
}
