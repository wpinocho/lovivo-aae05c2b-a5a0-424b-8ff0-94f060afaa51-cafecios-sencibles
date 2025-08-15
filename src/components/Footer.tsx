import { Coffee, MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
  console.log('Footer component rendered');
  
  return (
    <footer className="bg-amber-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Coffee className="h-6 w-6" />
              <h3 className="text-xl font-bold">Café Delicioso</h3>
            </div>
            <p className="text-amber-200">
              Ofrecemos los mejores cafés del mundo con la calidad y sabor que mereces.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-amber-200 hover:text-white transition-colors">Inicio</a></li>
              <li><a href="#" className="text-amber-200 hover:text-white transition-colors">Productos</a></li>
              <li><a href="#" className="text-amber-200 hover:text-white transition-colors">Sobre Nosotros</a></li>
              <li><a href="#" className="text-amber-200 hover:text-white transition-colors">Contacto</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Categorías</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-amber-200 hover:text-white transition-colors">Espresso</a></li>
              <li><a href="#" className="text-amber-200 hover:text-white transition-colors">Americano</a></li>
              <li><a href="#" className="text-amber-200 hover:text-white transition-colors">Cappuccino</a></li>
              <li><a href="#" className="text-amber-200 hover:text-white transition-colors">Origen Único</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Contacto</h4>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span className="text-amber-200">Calle del Café 123</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span className="text-amber-200">+1 234 567 890</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span className="text-amber-200">info@cafedelicioso.com</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-amber-800 mt-8 pt-8 text-center">
          <p className="text-amber-200">
            © 2024 Café Delicioso. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;