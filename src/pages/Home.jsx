import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-6xl font-light tracking-tight"
            >
              A Modern Expression of Heritage
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 text-gray-600 leading-relaxed max-w-xl mx-auto"
            >
              Golf apparel for those who respect the game's traditions 
              but aren't bound by them. Clean lines. Quiet quality. 
              Unmistakable character.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-10"
            >
              <Link to="/shop" className="btn-primary inline-flex items-center gap-2">
                Shop Collection <ArrowRight size={16} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Philosophy Sections */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                title: "Community",
                desc: "Golf reveals character, and we're here for the people who bring the right kind. Our number one Rule is 'be lekker'.",
                icon: "🤝"
              },
              {
                title: "Creativity",
                desc: "We see creativity as a signature — giving golfers a visual language to look the way they play: intentional, original.",
                icon: "🎨"
              },
              {
                title: "Craft",
                desc: "We sweat the small stuff: fabric that holds its shape, seams that don't unravel, cuts that move with you.",
                icon: "✋"
              }
            ].map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-light tracking-wide mb-3">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;