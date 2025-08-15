import { Coffee } from '../types/coffee';
import CoffeeCard from './CoffeeCard';

interface ProductGridProps {
  coffees: Coffee[];
  onAddToCart: (coffee: Coffee) => void;
}

const ProductGrid = ({ coffees, onAddToCart }: ProductGridProps) => {
  console.log('ProductGrid rendered with', coffees.length, 'coffees');
  
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Nuestros Cafés
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Selección premium de cafés de origen único y mezclas especiales, 
            cuidadosamente tostados para ofrecerte la mejor experiencia
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {coffees.map((coffee) => (
            <CoffeeCard
              key={coffee.id}
              coffee={coffee}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;