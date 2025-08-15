import { Coffee } from 'lucide-react';

const Hero = () => {
  console.log('Hero component rendered');
  
  return (
    <section className="bg-gradient-to-r from-amber-900 to-amber-700 text-white py-16">
      <div className="container mx-auto px-4 text-center">
        <div className="flex justify-center mb-6">
          <Coffee className="h-16 w-16" />
        </div>
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Café Delicioso
        </h1>
        <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
          Descubre los mejores granos de café del mundo, tostados a la perfección para tu disfrute
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-white text-amber-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            Ver Productos
          </button>
          <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-amber-900 transition-colors">
            Nuestra Historia
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;