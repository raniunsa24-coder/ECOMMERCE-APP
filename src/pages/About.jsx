import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <div className="about-section" style={{ paddingTop: '100px' }}>
      <div className="about-container">
        <motion.div
          className="about-text"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2>✨ About NeonMart ✨</h2>
          <p>
            NeonMart is revolutionizing online shopping with cutting-edge technology, 
            premium quality products, and unmatched customer service.
          </p>
          <p>
            Founded in 2024, we've served over 50,000+ happy customers worldwide. 
            Our mission is to bring the best products at the best prices, 
            with lightning-fast shipping and 24/7 support.
          </p>
          
          <div className="stats">
            <motion.div 
              className="stat-item"
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <div className="stat-number">50K+</div>
              <div>Happy Customers</div>
            </motion.div>
            <motion.div 
              className="stat-item"
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <div className="stat-number">1000+</div>
              <div>Products</div>
            </motion.div>
            <motion.div 
              className="stat-item"
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <div className="stat-number">24/7</div>
              <div>Support</div>
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          className="about-image"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600" alt="Shopping" />
        </motion.div>
      </div>
    </div>
  );
};

export default About;
