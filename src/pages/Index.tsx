import { useState } from 'react';
import { useCart } from '../hooks/useCart';
import { coffees } from '../data/coffees';
import Header from '../components/Header';
import Hero from '../components/Hero';
import ProductGrid from '../components/ProductGrid';
import Cart from '../components/Cart';
import Footer from '../components/Footer';
import { useToast } from '../hooks/use-toast';

const Index = () => {
  console.log('Index page rendered');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { toast } = useToast();
  
  const {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    getTotalPrice,
    getTotalItems,
    clearCart
  } = useCart();

  const handleAddToCart = (coffee: any) => {
    console.log('Adding coffee to cart:', coffee.name);
    addToCart(coffee);
    toast({
      title: "¡Agregado al carrito!",
      description: `${coffee.name} ha sido agregado a tu carrito.`,
    });
  };

  const handleCartClick = () => {
    console.log('Cart button clicked');
    setIsCartOpen(true);
  };

  const handleCloseCart = () => {
    console.log('Closing cart');
    setIsCartOpen(false);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header 
        cartItemsCount={getTotalItems()} 
        onCartClick={handleCartClick}
      />
      
      <Hero />
      
      <ProductGrid 
        coffees={coffees}
        onAddToCart={handleAddToCart}
      />
      
      <Footer />
      
      <Cart
        isOpen={isCartOpen}
        onClose={handleCloseCart}
        cartItems={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
        totalPrice={getTotalPrice()}
        onClearCart={clearCart}
      />
    </div>
  );
};

export default Index;