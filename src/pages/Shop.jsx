import { useState } from 'react';
import { motion } from 'framer-motion';

const products = [
  { id: 1, name: 'Heritage Polo', price: 98, category: 'Apparel', image: 'https://placehold.co/600x800/e2e2e2/333333?text=Heritage+Polo' },
  { id: 2, name: 'Link Performance Quarter Zip', price: 148, category: 'Apparel', image: 'https://placehold.co/600x800/e2e2e2/333333?text=Quarter+Zip' },
  { id: 3, name: 'Ritual Hoodie', price: 128, category: 'Apparel', image: 'https://placehold.co/600x800/e2e2e2/333333?text=Ritual+Hoodie' },
  { id: 4, name: 'Course Cap', price: 42, category: 'Headwear', image: 'https://placehold.co/600x800/e2e2e2/333333?text=Course+Cap' },
  { id: 5, name: 'Links Trouser', price: 158, category: 'Apparel', image: 'https://placehold.co/600x800/e2e2e2/333333?text=Links+Trouser' },
  { id: 6, name: 'Sunday Bag', price: 225, category: 'Gear', image: 'https://placehold.co/600x800/e2e2e2/333333?text=Sunday+Bag' },
];

const Shop = ({ addToCart }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', 'Apparel', 'Headwear', 'Gear'];

  const filteredProducts = activeCategory === 'All' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <div className="pt-28 pb-20">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-light tracking-tight">Shop All</h1>
          <p className="text-gray-500 mt-2 text-sm">Garments made with intention. Always.</p>
        </div>

        <div className="flex justify-center gap-2 mb-12 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 text-sm uppercase tracking-wider transition-all duration-300 ${
                activeCategory === cat 
                  ? 'bg-black text-white' 
                  : 'bg-transparent text-gray-600 hover:text-black'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {filteredProducts.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="bg-gray-100 aspect-[3/4] overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="mt-4 text-center">
                <h3 className="text-sm font-medium tracking-wide">{product.name}</h3>
                <p className="text-gray-500 text-sm mt-1">${product.price}</p>
                <button 
                  onClick={() => addToCart({ ...product, image: product.image, price: product.price, name: product.name })}
                  className="mt-3 text-xs uppercase tracking-wider text-gray-400 hover:text-black transition"
                >
                  {/* Add to Bag */}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Shop;