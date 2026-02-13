import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero" id="hero">
            <div className="hero-content">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    Hi, I'm <span className="highlight">Mohamad Saghir</span>
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    Full-Stack Developer | MERN Stack | Cybersecurity & Networking Enthusiast
                </motion.p>
                <motion.div
                    className="hero-cta"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                >
                    {/* <Link to="projects" smooth={true} duration={500}>
                        <button className="btn btn-primary">View My Work</button>
                    </Link> */}
                    <Link to="contact" smooth={true} duration={500}>
                        <button className="btn btn-outline">Contact Me</button>
                    </Link>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
