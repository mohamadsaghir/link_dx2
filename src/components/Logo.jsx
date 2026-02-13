import React from 'react';
import { motion } from 'framer-motion';
// import logo from '../assets/logo.png'; // Uncomment when file is added

const Logo = () => {
    return (
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            {/* Placeholder for when user adds the image. Using SVG as fallback or overlay if needed. 
            For now, simpler to just use the image if it exists. 
            I'll structure it to use the image path. */}
            {/* <img src={logo} alt="SIT Logo" style={{ width: '50px', height: 'auto' }} /> */}

            {/* Keeping SVG for now until user adds file, but ready to swap. 
          Actually, I will ask user to name it 'logo.png' and I will reference it directly. */}

            {/* Fallback SVG if image fails to load (not yet added) */}
            <svg width="40" height="40" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <motion.path
                    d="M50 10C30 10 15 25 15 45C15 65 30 80 50 80C70 80 85 65 85 45C85 25 70 10 50 10Z"
                    stroke="var(--primary-color)"
                    strokeWidth="4"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.5, ease: "easeInOut" }}
                />
                <motion.path
                    d="M55 25 L45 50 L60 50 L40 75"
                    stroke="#FFD700"
                    strokeWidth="4"
                    fill="none"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1, duration: 0.5 }}
                />
                <motion.path
                    d="M25 45 C 25 35, 35 25, 50 25 C 65 25, 75 35, 75 45"
                    stroke="var(--primary-color)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.5, ease: "easeInOut", delay: 0.2 }}
                />
            </svg>
            <motion.span
                style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--text-color)' }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
            >
                SIT <span style={{ color: 'var(--primary-color)' }}>Store</span>
            </motion.span>
        </div>
    );
};

export default Logo;
