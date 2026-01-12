import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function Navbar() {
  const { getCartCount } = useCart();
  const cartCount = getCartCount();

  return (
    <nav className="glass-effect shadow-lg sticky top-0 z-50 border-b border-white/20">
      <div className="container-custom">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-600 to-primary-800 rounded-lg flex items-center justify-center transform transition-transform group-hover:scale-110 group-hover:rotate-3">
              <span className="text-white font-bold text-xl">M</span>
            </div>
            <span className="text-2xl font-bold gradient-text">Magna Care</span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-neutral-700 hover:text-primary-600 transition-colors font-medium">
              Home
            </Link>
            <Link to="/products" className="text-neutral-700 hover:text-primary-600 transition-colors font-medium">
              Products
            </Link>
            <Link to="/book-consultation" className="text-neutral-700 hover:text-primary-600 transition-colors font-medium">
              Book Consultation
            </Link>
            <Link to="/contact" className="text-neutral-700 hover:text-primary-600 transition-colors font-medium">
              Contact
            </Link>
            <Link 
              to="/cart" 
              className="relative text-neutral-700 hover:text-primary-600 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-semibold">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>

          <div className="md:hidden flex items-center space-x-4">
            <Link to="/cart" className="relative text-neutral-700">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-semibold">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>

        <div className="md:hidden pb-4 flex flex-wrap gap-4">
          <Link to="/" className="text-neutral-700 hover:text-primary-600 transition-colors text-sm font-medium">
            Home
          </Link>
          <Link to="/products" className="text-neutral-700 hover:text-primary-600 transition-colors text-sm font-medium">
            Products
          </Link>
          <Link to="/book-consultation" className="text-neutral-700 hover:text-primary-600 transition-colors text-sm font-medium">
            Book Consultation
          </Link>
          <Link to="/contact" className="text-neutral-700 hover:text-primary-600 transition-colors text-sm font-medium">
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
