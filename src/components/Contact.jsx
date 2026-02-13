import React from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import './Contact.css';

const Contact = () => {
    return (
        <section className="contact" id="contact">
            <div className="contact-content">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    Get In Touch
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    Have a project in mind or want to discuss a new opportunity? Feel free to reach out!
                </motion.p>

                <div className="contact-links">
                    <motion.a
                        href="mailto:contact@example.com" // Placeholder, user didn't provide email
                        className="contact-item"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                    >
                        <FaEnvelope className="contact-icon" />
                        <span>email@example.com</span>
                    </motion.a>

                    <motion.a
                        href="https://www.linkedin.com/in/mohamad-saghir/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-item"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                    >
                        <FaLinkedin className="contact-icon" />
                        <span>LinkedIn Profile</span>
                    </motion.a>

                    <motion.a
                        href="https://wa.me/96103845568"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-item"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                    >
                        <FaWhatsapp className="contact-icon" />
                        <span>+961 03 845 568</span>
                    </motion.a>
                </div>
            </div>
        </section>
    );
};

export default Contact;
