import React from 'react';
import { motion } from 'framer-motion';
import './About.css';

const About = () => {
    return (
        <section className="about" id="about">
            <div className="about-content">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    About Me
                </motion.h2>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <p>
                        I am Mohamad Saghir, a passionate Full-Stack Developer and computer science student at LIU.
                        I specialize in building modern, responsive web applications using the MERN stack (MongoDB, Express, React, Node.js).
                    </p>
                    <p>
                        Beyond coding, I have a deep interest in cybersecurity, networking, and IoT.
                        I enjoy working with MikroTik networks and building hardware projects with ESP32 and Raspberry Pi.
                        My goal is to combine robust software with secure infrastructure to create impactful solutions.
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
