import React from 'react';
import { motion } from 'framer-motion';
import { FaReact, FaNodeJs, FaServer, FaDatabase, FaTools, FaShieldAlt } from 'react-icons/fa';
import { SiMongodb, SiPostgresql, SiExpress, SiBootstrap, SiMui, SiFramer, SiRedux, SiCisco, SiRaspberrypi } from 'react-icons/si';
import './Skills.css';

const skillsData = [
    {
        category: "Frontend",
        icon: <FaReact />,
        items: [
            { name: "React", icon: <FaReact /> },
            { name: "Bootstrap", icon: <SiBootstrap /> },
            { name: "Material UI", icon: <SiMui /> },
            { name: "Framer Motion", icon: <SiFramer /> }
        ]
    },
    {
        category: "Backend",
        icon: <FaNodeJs />,
        items: [
            { name: "Node.js", icon: <FaNodeJs /> },
            { name: "Express.js", icon: <SiExpress /> },
            { name: "JWT Auth", icon: <FaShieldAlt /> }
        ]
    },
    {
        category: "Database",
        icon: <FaDatabase />,
        items: [
            { name: "MongoDB", icon: <SiMongodb /> },
            { name: "PostgreSQL", icon: <SiPostgresql /> }
        ]
    },
    {
        category: "Tools & Others",
        icon: <FaTools />,
        items: [
            { name: "Redux Toolkit", icon: <SiRedux /> },
            { name: "SendGrid", icon: null },
            { name: "Git/GitHub", icon: null }
        ]
    },
    {
        category: "Cybersecurity & Networking",
        icon: <FaShieldAlt />,
        items: [
            { name: "CCNA", icon: <SiCisco /> },
            { name: "MikroTik MTCNA", icon: null },
            { name: "IoT (ESP32/R-Pi)", icon: <SiRaspberrypi /> }
        ]
    }
];

const Skills = () => {
    return (
        <section className="skills" id="skills">
            <div className="skills-container">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    My Skills
                </motion.h2>
                <div className="skills-grid">
                    {skillsData.map((skill, index) => (
                        <motion.div
                            className="skill-category"
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <h3>{skill.category}</h3>
                            <div className="skill-list">
                                {skill.items.map((item, idx) => (
                                    <span className="skill-item" key={idx}>
                                        {item.name}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
