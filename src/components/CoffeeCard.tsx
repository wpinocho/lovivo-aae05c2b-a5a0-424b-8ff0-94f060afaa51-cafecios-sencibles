import { Coffee } from '../types/coffee';
import { ShoppingCart, Star } from 'lucide-react';

interface CoffeeCardProps {
  coffee: Coffee;
  onAddToCart: (coffee: Coffee) => void;
}

const CoffeeCard = ({ coffee, onAddToCart }: CoffeeCardProps) => {
  console.log('Rendering coffee card for:', coffee.name);
  
  const handleAddToCart = () => {
    console.log('Add to cart clicked for:', coffee.name);
    onAddToCart(coffee);
  };

  const getRoastColor = (roastLevel: string) => {
    switch (roastLevel) {
      case 'Light': return 'bg-amber-200 text-amber-800';
      case 'Medium': return 'bg-amber-400 text-amber-900';
      case 'Dark': return 'bg-amber-800 text-white';
      default: return 'bg-gray-200 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="relative">
        <img
          src={coffee.image}
          alt={coffee.name}
          className="w-full h-48 object-cover"
        />
        <div className={`absolute top-2 right-2 px-2 py-1 rounded-full text-xs font-semibold ${getRoastColor(coffee.roastLevel)}`}>
          {coffee.roastLevel}
        </div>
      </div>
      
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-lg font-semibold text-gray-800">{coffee.name}</h3>
          <div className="flex items-center">
            <Star className="h-4 w-4 text-yellow-400 fill-current" />
            <span className="text-sm text-gray-600 ml-1">4.5</span>
          </div>
        </div>
        
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{coffee.description}</p>
        
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm text-gray-500">Origen: {coffee.origin}</span>
          <span className="text-sm bg-gray-100 px-2 py-1 rounded">{coffee.category}</span>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-amber-900">${coffee.price}</span>
          <button
            onClick={handleAddToCart}
            className="bg-amber-900 hover:bg-amber-800 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
          >
            <ShoppingCart className="h-4 w-4" />
            <span>Agregar</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default CoffeeCard;