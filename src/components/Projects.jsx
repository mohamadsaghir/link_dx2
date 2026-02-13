import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaCode } from 'react-icons/fa';
import './Projects.css';

const projectsData = [
    {
        title: "Shop Management Dashboard",
        tech: "MERN Stack (MongoDB, Express, React, Node)",
        description: "A comprehensive dashboard for shop management featuring user authentication, product management (inventory, pricing, profit margins), debt tracking, and PDF invoice generation.",
        github: "https://github.com/mohamadsaghir",
        demo: "#"
    },
    {
        title: "Sit Databases",
        tech: "Electron + MongoDB",
        description: "Desktop application packaged with electron-builder for managing local databases. Offers a seamless native experience for database operations.",
        github: "https://github.com/mohamadsaghir",
        demo: "#"
    },
    {
        title: "Ethical Hacking Device",
        tech: "Raspberry Pi + Python",
        description: "A learning project utilizing Raspberry Pi for ethical hacking simulations. Demonstrates network security concepts and penetration testing basics.",
        github: "https://github.com/mohamadsaghir",
        demo: "#"
    }
];

const Projects = () => {
    return (
        <section className="projects" id="projects">
            <div className="projects-content">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    Featured Projects
                </motion.h2>
                <div className="projects-grid">
                    {projectsData.map((project, index) => (
                        <motion.div
                            className="project-card"
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                        >
                            <div className="project-image">
                                <FaCode />
                            </div>
                            <div className="project-info">
                                <h3>{project.title}</h3>
                                <p className="project-tech">{project.tech}</p>
                                <p className="project-desc">{project.description}</p>
                                <div className="project-links">
                                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ padding: '8px 20px', fontSize: '0.9rem' }}>GitHub</a>
                                    {/* <a href={project.demo} className="btn btn-outline" style={{padding: '8px 20px', fontSize: '0.9rem'}}>Demo</a> */}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
