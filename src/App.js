import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// ============================================
// PRODUCTS WITH GUARANTEED WORKING IMAGES (Unsplash)
// ============================================
const products = [
  // Golf Shirts / Polos
   { id: 1, name: 'Heritage Performance Polo', price: 98, category: 'Shirts', image: 'https://oddritualgolf.com/cdn/shop/files/DSC01498.jpg?v=1748344827', description: 'Premium performance polo with moisture-wicking fabric' },
   { id: 2, name: 'Links Stripe Polo', price: 108, category: 'Shirts', image: 'https://oddritualgolf.com/cdn/shop/files/T_BLK_MNG_B.jpg?v=1769258644', description: 'Classic stripe design with modern fit' },
  { id: 3, name: 'Seamless Knit Polo', price: 128, category: 'Shirts', image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=800&fit=crop', description: 'Seamless construction for ultimate comfort' },
  
  // Outerwear / Jackets
  { id: 4, name: 'Performance Quarter Zip', price: 148, category: 'Jackets', image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&h=800&fit=crop', description: 'Technical quarter zip for optimal performance' },
  { id: 5, name: 'Thermal Full Zip Jacket', price: 185, category: 'Jackets', image: 'https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=600&h=800&fit=crop', description: 'Warm thermal jacket for cold mornings' },
  { id: 6, name: 'Waterproof Rain Jacket', price: 198, category: 'Jackets', image: 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=600&h=800&fit=crop', description: 'Lightweight waterproof protection' },
  
  // Hoodies & Sweatshirts
  { id: 7, name: 'Ritual Heavyweight Hoodie', price: 128, category: 'Hoodies', image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&h=800&fit=crop', description: 'Heavyweight hoodie with embroidered branding' },
   { id: 8, name: 'Soft french terry crewneck sweater', price: 98, category: 'Hoodies', image: 'https://www.footjoy.ca/dw/image/v2/AAZW_PRD/on/demandware.static/-/Sites-footjoy-master/default/dw5fd02b68/FJ_25295_03.png?sw=650&sh=650&sm=fit&sfrm=png', description: 'Soft french terry crewneck sweater' },
  // { id: 9, name: 'Half-Zip Pullover', price: 118, category: 'Hoodies', image: 'https://images.unsplash.com/photo-1584865288642-420a9d9ad9e2?w=600&h=800&fit=crop', description: 'Versatile half-zip for layering' },
  
  // Pants / Bottoms
   { id: 10, name: 'Performance Joggers', price: 118, category: 'Pants', image: 'https://cdn.shopify.com/s/files/1/0651/5911/files/Druids_Luxe_Golf_Joggers_black.webp?v=1699016373', description: 'Technical joggers for all-day comfort' },
  { id: 11, name: 'Links Tailored Trouser', price: 158, category: 'Pants', image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&h=800&fit=crop', description: 'Performance trousers for the modern golfer' },
  { id: 12, name: 'Stretch Golf Short', price: 88, category: 'Pants', image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=600&h=800&fit=crop', description: '4-way stretch shorts for maximum mobility' },
  
  // Headwear / Caps
  { id: 13, name: 'Structured Course Cap', price: 42, category: 'Caps', image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=600&h=800&fit=crop', description: 'Structured cap with embroidered logo' },
  { id: 14, name: 'Classic Dad Hat', price: 38, category: 'Caps', image: 'https://oddritualgolf.com/cdn/shop/files/02_6d16d743-448b-456c-8bdc-776979eac2a9.jpg?v=1748444399', description: 'Unstructured washed cotton cap' },
  { id: 15, name: 'Performance Visor', price: 35, category: 'Caps', image: 'https://images.unsplash.com/photo-1534215754734-18e55d13e346?w=600&h=800&fit=crop', description: 'Lightweight visor for sunny days' },
  { id: 16, name: 'Ritual Beanie', price: 38, category: 'Caps', image: 'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=600&h=800&fit=crop', description: 'Warm knit beanie for cold rounds' },
  
  // Accessories
   { id: 17, name: 'Sunday Carry Bag', price: 225, category: 'Accessories', image: 'https://vesselgolf.com/cdn/shop/files/SundayCarryLS2.png?v=1773336223&width=2048' },
   { id: 18, name: 'Premium Leather Headcover Set', price: 65, category: 'Accessories', image: 'https://m.media-amazon.com/images/I/71sG5l45QWL._AC_UF894,1000_QL80_.jpg', description: 'Premium leather headcovers for driver and woods' },
  { id: 19, name: 'Divot Tool with Ball Marker', price: 38, category: 'Accessories', image: 'https://artofleftfield.com/cdn/shop/files/PXL_20221223_20570193828229.jpg?v=1689133944&width=1946', description: 'Handcrafted divot tool with magnetic ball marker' },
  //  { id: 20, name: 'Premium Microfiber Towel', price: 28, category: 'Accessories', image: 'htthttps://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2jhKlNEYKQskQk8ylxlAOKUNmiPuAof6zIg&sps://images.unsplash.com/photo-1586899028174-e7098604235b?w=600&h=800&fit=crop', description: 'Large microfiber golf towel with clip' },
 ];

// ============================================
// CART HOOK
// ============================================
function useCart() {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('oddritual_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [toast, setToast] = useState(null);

  useEffect(() => {
    localStorage.setItem('oddritual_cart', JSON.stringify(cart));
  }, [cart]);

  const showToast = (message) => {
    setToast({ message });
    setTimeout(() => setToast(null), 3000);
  };

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item => 
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
      showToast(`Added another ${product.name} to your bag`);
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
      showToast(`${product.name} added to your bag`);
    }
  };

  const removeFromCart = (id) => {
    const item = cart.find(i => i.id === id);
    setCart(cart.filter(item => item.id !== id));
    if (item) showToast(`${item.name} removed from bag`);
  };

  const updateQuantity = (id, quantity) => {
    if (quantity <= 0) {
      removeFromCart(id);
    } else {
      setCart(cart.map(item => item.id === id ? { ...item, quantity } : item));
    }
  };

  const clearCart = () => {
    setCart([]);
    localStorage.removeItem('oddritual_cart');
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return { cart, addToCart, removeFromCart, updateQuantity, clearCart, cartCount, cartTotal, toast };
}

// ============================================
// STYLES
// ============================================
const styles = {
  toast: { position: 'fixed', bottom: '30px', right: '30px', padding: '15px 25px', background: 'black', color: 'white', zIndex: 2000, fontSize: '0.8rem', letterSpacing: '1px', borderRadius: '0', boxShadow: '0 5px 20px rgba(0,0,0,0.2)' },
  navbar: { position: 'fixed', top: 0, width: '100%', background: 'transparent', zIndex: 1000, transition: 'all 0.5s ease', padding: '20px 0' },
  navbarScrolled: { background: 'white', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', padding: '10px 0' },
  navContainer: { maxWidth: '1400px', margin: '0 auto', padding: '0 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  logo: { fontSize: '1rem', letterSpacing: '3px', textDecoration: 'none', color: 'white', fontWeight: '400', transition: 'color 0.3s' },
  logoScrolled: { color: 'black' },
  navLinks: { display: 'flex', gap: '40px' },
  navLink: { textDecoration: 'none', color: 'white', fontSize: '0.7rem', letterSpacing: '2px', transition: 'color 0.3s' },
  navLinkScrolled: { color: 'black' },
  menuButton: { display: 'none', background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer', color: 'white' },
  menuButtonScrolled: { color: 'black' },
  mobileMenu: { display: 'flex', flexDirection: 'column', padding: '20px 40px', gap: '15px', background: 'white', borderTop: '1px solid #eee' },
  mobileLink: { textDecoration: 'none', color: 'black', fontSize: '0.9rem', letterSpacing: '1px' },
  hero: { height: '100vh', position: 'relative', overflow: 'hidden', backgroundImage: 'url(https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=1600&h=900&fit=crop)', backgroundSize: 'cover', backgroundPosition: 'center' },
  heroOverlay: { height: '100%', background: 'rgba(0,0,0,0.35)', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' },
  heroTitle: { fontSize: '4rem', fontWeight: '300', letterSpacing: '8px', color: 'white', marginBottom: '20px' },
  heroSubtitle: { fontSize: '1rem', letterSpacing: '4px', color: 'white', marginBottom: '40px' },
  heroButton: { padding: '12px 30px', border: '1px solid white', color: 'white', textDecoration: 'none', fontSize: '0.8rem', letterSpacing: '2px', transition: 'all 0.3s' },
  section: { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', background: 'white' },
  sectionAlt: { background: '#fafaf8' },
  container: { maxWidth: '1200px', margin: '0 auto', padding: '0 20px' },
  sectionNumber: { fontSize: '6rem', fontWeight: '200', color: '#ddd', display: 'block', marginBottom: '20px' },
  sectionTitle: { fontSize: '2.5rem', fontWeight: '300', letterSpacing: '2px', marginBottom: '30px' },
  sectionButton: { display: 'inline-block', padding: '12px 30px', border: '1px solid black', color: 'black', textDecoration: 'none', fontSize: '0.8rem', letterSpacing: '2px', background: 'transparent', transition: 'all 0.3s', cursor: 'pointer' },
  categoryFilter: { display: 'flex', justifyContent: 'center', gap: '20px', marginBottom: '50px', flexWrap: 'wrap' },
  categoryBtn: { padding: '8px 24px', background: 'transparent', border: '1px solid #ddd', fontSize: '0.7rem', letterSpacing: '1px', cursor: 'pointer', transition: 'all 0.3s' },
  categoryBtnActive: { background: 'black', color: 'white', borderColor: 'black' },
  philosophy: { padding: '100px 0' },
  philosophyText: { fontSize: '1.3rem', lineHeight: '1.8', textAlign: 'center', maxWidth: '800px', margin: '0 auto 60px', color: '#333' },
  locations: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px', textAlign: 'center' },
  locationItem: { padding: '20px', transition: 'transform 0.3s', cursor: 'pointer' },
  locationTitle: { fontSize: '1.2rem', fontWeight: '400', marginBottom: '10px' },
  locationDesc: { color: '#666' },
  givingBack: { padding: '100px 0', background: 'black', color: 'white', textAlign: 'center' },
  givingNumber: { fontSize: '4rem', fontWeight: '200', color: '#333', display: 'block', marginBottom: '20px' },
  givingTitle: { fontSize: '2.5rem', fontWeight: '300', letterSpacing: '2px', marginBottom: '30px' },
  givingText: { maxWidth: '800px', margin: '0 auto', lineHeight: '1.8', color: '#aaa' },
  partners: { padding: '100px 0', background: '#fafaf8' },
  partnersTitle: { fontSize: '2rem', fontWeight: '300', letterSpacing: '2px', textAlign: 'center', marginBottom: '60px' },
  partnersGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '40px' },
  partnerCard: { background: 'white', padding: '30px', textAlign: 'center', transition: 'all 0.3s', cursor: 'pointer' },
  partnerName: { fontSize: '1.1rem', marginBottom: '15px' },
  partnerDesc: { color: '#666', lineHeight: '1.6' },
  footer: { padding: '80px 0', background: 'black', color: 'white', textAlign: 'center' },
  footerText: { fontSize: '1.5rem', letterSpacing: '4px', marginBottom: '15px' },
  footerSubtext: { fontSize: '0.8rem', letterSpacing: '2px', color: '#666', marginBottom: '30px' },
  footerCopy: { fontSize: '0.7rem', letterSpacing: '1px', color: '#444' },
  shopPage: { paddingTop: '100px', paddingBottom: '80px', minHeight: '100vh' },
  shopTitle: { fontSize: '2rem', fontWeight: '300', letterSpacing: '3px', textAlign: 'center', marginBottom: '30px' },
  productCount: { textAlign: 'center', color: '#666', fontSize: '0.8rem', marginBottom: '50px' },
  productGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' },
  productCard: { textAlign: 'center', transition: 'all 0.3s', cursor: 'pointer', background: 'white' },
  productImage: { width: '100%', height: '380px', objectFit: 'cover', background: '#f5f5f5' },
  productCategory: { fontSize: '0.6rem', letterSpacing: '1px', color: '#999', marginTop: '15px' },
  productName: { marginTop: '8px', fontSize: '0.9rem', fontWeight: '400', letterSpacing: '1px' },
  productPrice: { marginTop: '5px', fontSize: '0.9rem', color: '#666' },
  addButton: { marginTop: '15px', padding: '10px 30px', background: 'black', color: 'white', border: 'none', fontSize: '0.7rem', letterSpacing: '1px', cursor: 'pointer', transition: 'all 0.3s' },
  cartPage: { paddingTop: '120px', paddingBottom: '80px', minHeight: '100vh' },
  cartTitle: { fontSize: '2rem', fontWeight: '300', letterSpacing: '3px', marginBottom: '40px' },
  cartGrid: { display: 'grid', gridTemplateColumns: '1fr 350px', gap: '60px' },
  cartItems: { borderTop: '1px solid #eee' },
  cartItem: { display: 'grid', gridTemplateColumns: '100px 1fr auto', gap: '20px', padding: '20px 0', borderBottom: '1px solid #eee', alignItems: 'center' },
  cartImage: { width: '80px', height: '80px', objectFit: 'cover' },
  quantityControl: { display: 'flex', gap: '10px', alignItems: 'center', marginTop: '10px' },
  quantityBtn: { padding: '5px 12px', border: '1px solid #ddd', background: 'white', cursor: 'pointer', transition: 'all 0.2s' },
  removeBtn: { background: 'none', border: 'none', color: '#999', cursor: 'pointer', marginLeft: '10px', transition: 'color 0.2s' },
  cartItemTotal: { fontWeight: 'bold' },
  cartSummary: { padding: '25px', background: '#fafaf8' },
  summaryRow: { display: 'flex', justifyContent: 'space-between', padding: '12px 0' },
  summaryTotal: { fontWeight: 'bold', fontSize: '1.2rem', borderTop: '1px solid #ddd', marginTop: '10px', paddingTop: '15px' },
  checkoutButton: { width: '100%', padding: '15px', background: 'black', color: 'white', border: 'none', cursor: 'pointer', marginTop: '20px', transition: 'opacity 0.3s' },
  paymentPage: { paddingTop: '120px', paddingBottom: '80px', minHeight: '100vh' },
  paymentTitle: { fontSize: '2rem', fontWeight: '300', letterSpacing: '3px', textAlign: 'center', marginBottom: '40px' },
  paymentGrid: { display: 'grid', gridTemplateColumns: '1fr 350px', gap: '60px' },
  paymentForm: { display: 'flex', flexDirection: 'column', gap: '15px' },
  paymentInput: { padding: '12px', border: '1px solid #ddd', fontSize: '1rem', transition: 'border 0.2s' },
  paymentRow: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' },
  halfInput: { padding: '12px', border: '1px solid #ddd', fontSize: '1rem', transition: 'border 0.2s' },
  payButton: { padding: '15px', background: 'black', color: 'white', border: 'none', cursor: 'pointer', marginTop: '20px', transition: 'opacity 0.3s' },
  orderSummary: { padding: '25px', background: '#fafaf8' },
  orderItem: { display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid #eee' },
  orderTotal: { display: 'flex', justifyContent: 'space-between', padding: '15px 0', fontWeight: 'bold', fontSize: '1.2rem', borderTop: '2px solid #ddd', marginTop: '10px' },
  confirmation: { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#fafaf8' },
  confirmationCard: { textAlign: 'center', background: 'white', padding: '60px', maxWidth: '500px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' },
  checkmark: { fontSize: '4rem', color: '#00ff88', display: 'block', marginBottom: '20px' },
  confirmationBtn: { display: 'inline-block', marginTop: '30px', padding: '12px 30px', background: 'black', color: 'white', textDecoration: 'none', transition: 'opacity 0.3s' },
  emptyCart: { minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '20px' },
  aboutPage: { paddingTop: '150px', paddingBottom: '100px', minHeight: '100vh' },
  aboutTitle: { fontSize: '3rem', fontWeight: '300', letterSpacing: '3px', textAlign: 'center', marginBottom: '40px' },
  aboutText: { fontSize: '1.2rem', lineHeight: '1.8', textAlign: 'center', maxWidth: '800px', margin: '0 auto 30px', color: '#444' },
};

// ============================================
// HOME PAGE
// ============================================
function Home() {
  const fadeUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };
  
  const scaleIn = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } }
  };
  
  const slideInLeft = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } }
  };
  
  const slideInRight = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } }
  };

  return (
    <div>
      <div style={styles.hero}>
        <div style={styles.heroOverlay}>
          <motion.h1 
            style={styles.heroTitle}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >ODD RITUAL</motion.h1>
          <motion.p 
            style={styles.heroSubtitle}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >A Modern Expression of Heritage</motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <Link to="/shop" style={styles.heroButton}>SHOP ALL</Link>
          </motion.div>
        </div>
      </div>

      <motion.div 
        style={styles.section}
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div style={styles.container}>
          <motion.span 
            style={styles.sectionNumber}
            variants={scaleIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >01</motion.span>
          <motion.h2 
            style={styles.sectionTitle}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >Explore our First Collection</motion.h2>
          <motion.div
            variants={scaleIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link to="/shop" style={styles.sectionButton}>Shop Now →</Link>
          </motion.div>
        </div>
      </motion.div>

      <motion.div 
        style={{ ...styles.section, ...styles.sectionAlt }}
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div style={styles.container}>
          <motion.span 
            style={styles.sectionNumber}
            variants={scaleIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >02</motion.span>
          <motion.h2 
            style={styles.sectionTitle}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >A modern expression of heritage</motion.h2>
          <motion.div
            variants={scaleIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link to="/about" style={styles.sectionButton}>About us →</Link>
          </motion.div>
        </div>
      </motion.div>

      <motion.div 
        style={styles.section}
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div style={styles.container}>
          <motion.span 
            style={styles.sectionNumber}
            variants={scaleIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >03</motion.span>
          <motion.h2 
            style={styles.sectionTitle}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >Follow us on Instagram</motion.h2>
          <motion.div
            variants={scaleIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style={styles.sectionButton}>@ODDRITUAL →</a>
          </motion.div>
        </div>
      </motion.div>

      <motion.div 
        style={{ ...styles.philosophy, ...styles.sectionAlt }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div style={styles.container}>
          <motion.p 
            style={styles.philosophyText}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            Born from a shared love of the game, rooted in a vision of authenticity and creativity expressed through what we wear. 
            For us, it's about the good times, on and off the course, self-expression, and an appreciation for the cultural overlaps 
            we get to experience along the way.
          </motion.p>
          <div style={styles.locations}>
            <motion.div 
              style={styles.locationItem}
              variants={slideInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
            >
              <h3 style={styles.locationTitle}>Designed and made locally</h3>
              <p style={styles.locationDesc}>Cape Town</p>
            </motion.div>
            <motion.div 
              style={styles.locationItem}
              variants={slideInRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
            >
              <h3 style={styles.locationTitle}>Our country is rich in culture, diversity, and heritage</h3>
              <p style={styles.locationDesc}>South Africa</p>
            </motion.div>
          </div>
        </div>
      </motion.div>

      <motion.div 
        style={styles.givingBack}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div style={styles.container}>
          <motion.span 
            style={styles.givingNumber}
            variants={scaleIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >01</motion.span>
          <motion.h2 
            style={styles.givingTitle}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >Giving back</motion.h2>
          <motion.p 
            style={styles.givingText}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            We never set out to be just a golf brand. Odd Ritual is as much about culture as it is about the game — 
            and part of that is showing up for the communities we belong to.
          </motion.p>
        </div>
      </motion.div>

      <div style={styles.partners}>
        <div style={styles.container}>
          <motion.h2 
            style={styles.partnersTitle}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >Our greater community</motion.h2>
          <div style={styles.partnersGrid}>
            {[
              { name: "Fairways to africa", desc: "Bespoke golf travel. We believe in quality above all else." },
              { name: "StartWell Foundation", desc: "Making a measurable difference in the fight against malnutrition." },
              { name: "242", desc: "Coffee & connections. A moment to take in. To connect. To be present." },
              { name: "running late club", desc: "A community where Everyday Athletes can find a place to belong." }
            ].map((partner, idx) => (
              <motion.div 
                key={idx} 
                style={styles.partnerCard}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -10, boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}
              >
                <h3 style={styles.partnerName}>{partner.name}</h3>
                <p style={styles.partnerDesc}>{partner.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================
// SHOP PAGE
// ============================================
function Shop({ addToCart }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', 'Shirts', 'Jackets', 'Hoodies', 'Pants', 'Caps', 'Accessories'];
  const filteredProducts = activeCategory === 'All' ? products : products.filter(p => p.category === activeCategory);

  const productVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.05, duration: 0.5 }
    })
  };

  return (
    <motion.div 
      style={styles.shopPage}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div style={styles.container}>
        <motion.h1 
          style={styles.shopTitle}
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >The Ritual Collection</motion.h1>
        <motion.p 
          style={styles.productCount}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >{filteredProducts.length} products</motion.p>
        
        <motion.div 
          style={styles.categoryFilter}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {categories.map(cat => (
            <motion.button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{ ...styles.categoryBtn, ...(activeCategory === cat ? styles.categoryBtnActive : {}) }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {cat}
            </motion.button>
          ))}
        </motion.div>
        
        <div style={styles.productGrid}>
          {filteredProducts.map((product, idx) => (
            <motion.div 
              key={product.id}
              style={styles.productCard}
              custom={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={productVariants}
              whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
            >
              <motion.img 
                src={product.image} 
                alt={product.name} 
                style={styles.productImage}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.4 }}
              />
              <p style={styles.productCategory}>{product.category}</p>
              <h3 style={styles.productName}>{product.name}</h3>
              <p style={styles.productPrice}>${product.price}</p>
              <motion.button 
                onClick={() => addToCart(product)} 
                style={styles.addButton}
                whileHover={{ scale: 1.05, backgroundColor: '#333' }}
                whileTap={{ scale: 0.95 }}
              >
                Add to Cart
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// ============================================
// CART PAGE
// ============================================
function Cart({ cart, updateQuantity, removeFromCart, cartTotal }) {
  const navigate = useNavigate();

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: (i) => ({ opacity: 1, x: 0, transition: { delay: i * 0.05, duration: 0.3 } }),
    exit: { opacity: 0, x: 50, transition: { duration: 0.2 } }
  };

  if (cart.length === 0) {
    return (
      <motion.div 
        style={styles.emptyCart}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <h2>Your bag is empty</h2>
        <Link to="/shop" style={styles.sectionButton}>Continue Shopping</Link>
      </motion.div>
    );
  }

  return (
    <motion.div 
      style={styles.cartPage}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div style={styles.container}>
        <h1 style={styles.cartTitle}>Your Bag ({cart.length} items)</h1>
        <div style={styles.cartGrid}>
          <div style={styles.cartItems}>
            <AnimatePresence>
              {cart.map((item, idx) => (
                <motion.div 
                  key={item.id}
                  custom={idx}
                  variants={itemVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  style={styles.cartItem}
                >
                  <img src={item.image} alt={item.name} style={styles.cartImage} />
                  <div>
                    <h3>{item.name}</h3>
                    <p>${item.price}</p>
                    <div style={styles.quantityControl}>
                      <motion.button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)} 
                        style={styles.quantityBtn}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >-</motion.button>
                      <span>{item.quantity}</span>
                      <motion.button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)} 
                        style={styles.quantityBtn}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >+</motion.button>
                      <motion.button 
                        onClick={() => removeFromCart(item.id)} 
                        style={styles.removeBtn}
                        whileHover={{ color: 'black' }}
                      >Remove</motion.button>
                    </div>
                  </div>
                  <div style={styles.cartItemTotal}>${(item.price * item.quantity).toFixed(2)}</div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          <motion.div 
            style={styles.cartSummary}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h3>Order Summary</h3>
            <div style={styles.summaryRow}><span>Subtotal</span><span>${cartTotal.toFixed(2)}</span></div>
            <div style={styles.summaryRow}><span>Shipping</span><span>Calculated at checkout</span></div>
            <div style={styles.summaryTotal}><span>Total</span><span>${cartTotal.toFixed(2)}</span></div>
            <motion.button 
              onClick={() => navigate('/payment')} 
              style={styles.checkoutButton}
              whileHover={{ opacity: 0.8 }}
              whileTap={{ scale: 0.98 }}
            >Proceed to Checkout</motion.button>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

// ============================================
// PAYMENT PAGE
// ============================================
function Payment({ cart, cartTotal, clearCart }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '', address: '', city: '', postalCode: '', cardNumber: '', expiry: '', cvv: '' });
  const [isProcessing, setIsProcessing] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (cart.length === 0) { alert('Your cart is empty'); return; }
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setShowConfirmation(true);
      clearCart();
    }, 2000);
  };

  if (showConfirmation) {
    return (
      <motion.div 
        style={styles.confirmation}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div 
          style={styles.confirmationCard}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <span style={styles.checkmark}>✓</span>
          <h2>Order Confirmed!</h2>
          <p>Thank you for your purchase, {formData.name || 'Valued Customer'}.</p>
          <p>Your Odd Ritual order has been received and will be processed shortly.</p>
          <p style={{ color: '#666', marginTop: '20px' }}>A confirmation email has been sent to {formData.email || 'your email'}</p>
          <Link to="/" style={styles.confirmationBtn}>Return to Home</Link>
        </motion.div>
      </motion.div>
    );
  }

  if (cart.length === 0) {
    return (
      <motion.div 
        style={styles.emptyCart}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <h2>Your cart is empty</h2>
        <Link to="/shop" style={styles.sectionButton}>Continue Shopping</Link>
      </motion.div>
    );
  }

  return (
    <motion.div 
      style={styles.paymentPage}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div style={styles.container}>
        <h1 style={styles.paymentTitle}>Checkout</h1>
        <div style={styles.paymentGrid}>
          <motion.form 
            onSubmit={handleSubmit} 
            style={styles.paymentForm}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h3>Shipping Information</h3>
            <input type="text" name="name" placeholder="Full Name" required onChange={handleChange} style={styles.paymentInput} />
            <input type="email" name="email" placeholder="Email" required onChange={handleChange} style={styles.paymentInput} />
            <input type="text" name="address" placeholder="Address" required onChange={handleChange} style={styles.paymentInput} />
            <div style={styles.paymentRow}>
              <input type="text" name="city" placeholder="City" required onChange={handleChange} style={styles.halfInput} />
              <input type="text" name="postalCode" placeholder="Postal Code" required onChange={handleChange} style={styles.halfInput} />
            </div>
            <h3>Payment Information</h3>
            <input type="text" name="cardNumber" placeholder="Card Number" required onChange={handleChange} style={styles.paymentInput} />
            <div style={styles.paymentRow}>
              <input type="text" name="expiry" placeholder="MM/YY" required onChange={handleChange} style={styles.halfInput} />
              <input type="text" name="cvv" placeholder="CVV" required onChange={handleChange} style={styles.halfInput} />
            </div>
            <motion.button 
              type="submit" 
              disabled={isProcessing} 
              style={styles.payButton}
              whileHover={{ opacity: 0.8 }}
              whileTap={{ scale: 0.98 }}
            >
              {isProcessing ? 'Processing...' : `Pay $${cartTotal.toFixed(2)}`}
            </motion.button>
          </motion.form>
          
          <motion.div 
            style={styles.orderSummary}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h3>Order Summary</h3>
            {cart.map(item => (
              <div key={item.id} style={styles.orderItem}>
                <span>{item.name} x{item.quantity}</span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
            <div style={styles.orderTotal}><span>Total</span><span>${cartTotal.toFixed(2)}</span></div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

// ============================================
// ABOUT PAGE
// ============================================
function About() {
  const fadeUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <motion.div 
      style={styles.aboutPage}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div style={styles.container}>
        <motion.h1 
          style={styles.aboutTitle}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >A Modern Expression of Heritage</motion.h1>
        <motion.p 
          style={styles.aboutText}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          Born from a shared love of the game, rooted in a vision of authenticity and creativity expressed through what we wear. 
          For us, it's about the good times, on and off the course, self-expression, and an appreciation for the cultural overlaps 
          we get to experience along the way.
        </motion.p>
        <motion.p 
          style={styles.aboutText}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          Our country is rich in culture, diversity, and heritage — producing locally is how we carry home with us, wherever we go. 
          Made for us. By us.
        </motion.p>
      </div>
    </motion.div>
  );
}

// ============================================
// NAVIGATION
// ============================================
function Navigation({ cartCount }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav 
      style={{ ...styles.navbar, ...(scrolled ? styles.navbarScrolled : {}) }}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div style={styles.navContainer}>
        <Link to="/" style={{ ...styles.logo, ...(scrolled ? styles.logoScrolled : {}) }}>ODD RITUAL</Link>
        <div style={styles.navLinks}>
          <Link to="/" style={{ ...styles.navLink, ...(scrolled ? styles.navLinkScrolled : {}) }}>HOME</Link>
          <Link to="/shop" style={{ ...styles.navLink, ...(scrolled ? styles.navLinkScrolled : {}) }}>SHOP ALL</Link>
          <Link to="/about" style={{ ...styles.navLink, ...(scrolled ? styles.navLinkScrolled : {}) }}>THE RITUAL</Link>
          <Link to="/cart" style={{ ...styles.navLink, ...(scrolled ? styles.navLinkScrolled : {}) }}>BAG ({cartCount})</Link>
        </div>
        <motion.button 
          onClick={() => setIsMenuOpen(!isMenuOpen)} 
          style={{ ...styles.menuButton, ...(scrolled ? styles.menuButtonScrolled : {}) }}
          whileTap={{ scale: 0.95 }}
        >☰</motion.button>
      </div>
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            style={styles.mobileMenu}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <Link to="/" style={styles.mobileLink} onClick={() => setIsMenuOpen(false)}>HOME</Link>
            <Link to="/shop" style={styles.mobileLink} onClick={() => setIsMenuOpen(false)}>SHOP ALL</Link>
            <Link to="/about" style={styles.mobileLink} onClick={() => setIsMenuOpen(false)}>THE RITUAL</Link>
            <Link to="/cart" style={styles.mobileLink} onClick={() => setIsMenuOpen(false)}>BAG ({cartCount})</Link>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

// ============================================
// FOOTER
// ============================================
function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <p style={styles.footerText}>Odd ritual golf club</p>
        <p style={styles.footerSubtext}>a modern expression of heritage</p>
        <p style={styles.footerCopy}>ORGC©2025</p>
      </div>
    </footer>
  );
}

// ============================================
// TOAST
// ============================================
function Toast({ toast }) {
  if (!toast) return null;
  return (
    <motion.div 
      style={styles.toast}
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 100 }}
    >
      {toast.message}
    </motion.div>
  );
}

// ============================================
// MAIN APP
// ============================================
function App() {
  const { cart, addToCart, removeFromCart, updateQuantity, clearCart, cartCount, cartTotal, toast } = useCart();

  return (
    <Router>
      <Navigation cartCount={cartCount} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop addToCart={addToCart} />} />
        <Route path="/cart" element={<Cart cart={cart} updateQuantity={updateQuantity} removeFromCart={removeFromCart} cartTotal={cartTotal} />} />
        <Route path="/payment" element={<Payment cart={cart} cartTotal={cartTotal} clearCart={clearCart} />} />
        <Route path="/about" element={<About />} />
      </Routes>
      <Footer />
      <Toast toast={toast} />
    </Router>
  );
}

export default App;