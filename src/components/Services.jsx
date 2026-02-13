import React from 'react';
import { motion } from 'framer-motion';
import { FaLaptopMedical, FaCode, FaCreditCard } from 'react-icons/fa';
import './Services.css';

const servicesData = [
    {
        title: "Computer Maintenance",
        description: "Expert diagnosis and repair for hardware and software issues. System optimization and upgrades.",
        icon: <FaLaptopMedical />
    },
    {
        title: "Web & Software Development",
        description: "Custom websites and applications tailored to your needs using modern technologies (MERN, Electron).",
        icon: <FaCode />
    },
    {
        title: "Digital Services",
        description: "Account recharging for streaming services like Shahid, Netflix, and more.",
        icon: <FaCreditCard />
    }
];

const Services = () => {
    return (
        <section className="services" id="services">
            <div className="services-content">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    My Services
                </motion.h2>
                <div className="services-grid">
                    {servicesData.map((service, index) => (
                        <motion.div
                            className="service-card"
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                        >
                            <div className="service-icon">{service.icon}</div>
                            <h3>{service.title}</h3>
                            <p>{service.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
