import { ShoppingCart, Coffee } from 'lucide-react';

interface HeaderProps {
  cartItemsCount: number;
  onCartClick: () => void;
}

const Header = ({ cartItemsCount, onCartClick }: HeaderProps) => {
  console.log('Header rendered with cart items count:', cartItemsCount);
  
  return (
    <header className="bg-amber-900 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Coffee className="h-8 w-8" />
            <h1 className="text-2xl font-bold">Café Delicioso</h1>
          </div>
          
          <nav className="hidden md:flex space-x-6">
            <a href="#" className="hover:text-amber-200 transition-colors">Inicio</a>
            <a href="#" className="hover:text-amber-200 transition-colors">Productos</a>
            <a href="#" className="hover:text-amber-200 transition-colors">Sobre Nosotros</a>
            <a href="#" className="hover:text-amber-200 transition-colors">Contacto</a>
          </nav>
          
          <button
            onClick={onCartClick}
            className="relative bg-amber-800 hover:bg-amber-700 px-4 py-2 rounded-lg transition-colors flex items-center space-x-2"
          >
            <ShoppingCart className="h-5 w-5" />
            <span>Carrito</span>
            {cartItemsCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center">
                {cartItemsCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;