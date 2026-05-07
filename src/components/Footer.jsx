import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-gray-100 mt-20">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h3 className="text-sm uppercase tracking-wider mb-4">Community</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Our number one Rule is 'be lekker'. Fix a pitch mark that's not yours, 
              back your mate when they're spiraling. Golf reveals character, and we're here 
              for the people who bring the right kind.
            </p>
          </div>
          
          <div>
            <h3 className="text-sm uppercase tracking-wider mb-4">Creativity</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Golf has never been a one-size-fits-all kind of game. We see creativity as 
              a signature — giving golfers a visual language to look the way they play: 
              intentional, original, and uniquely their own.
            </p>
          </div>
          
          <div>
            <h3 className="text-sm uppercase tracking-wider mb-4">Craft</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              We sweat the small stuff: fabric that holds its shape, seams that don't unravel, 
              cuts that move with you. Every stitch, every fit, every finish is considered.
            </p>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-gray-100 text-center text-xs text-gray-500">
          <p>ODD RITUAL GOLF CLUB — a modern expression of heritage</p>
          <p className="mt-2">© 2025 Odd Ritual. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;