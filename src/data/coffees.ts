import { Coffee } from '../types/coffee';

export const coffees: Coffee[] = [
  {
    id: 1,
    name: "Espresso Clásico",
    description: "Un espresso intenso y aromático con notas de chocolate y nuez",
    price: 12.99,
    image: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=400&h=300&fit=crop",
    category: "Espresso",
    roastLevel: "Dark",
    origin: "Colombia"
  },
  {
    id: 2,
    name: "Café Americano",
    description: "Café suave y equilibrado, perfecto para cualquier momento del día",
    price: 9.99,
    image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=400&h=300&fit=crop",
    category: "Americano",
    roastLevel: "Medium",
    origin: "Brasil"
  },
  {
    id: 3,
    name: "Cappuccino Premium",
    description: "Espresso con leche vaporizada y espuma cremosa",
    price: 15.99,
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&h=300&fit=crop",
    category: "Cappuccino",
    roastLevel: "Medium",
    origin: "Italia"
  },
  {
    id: 4,
    name: "Café de Origen Etíope",
    description: "Café de origen único con notas florales y cítricas",
    price: 18.99,
    image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=400&h=300&fit=crop",
    category: "Origen Único",
    roastLevel: "Light",
    origin: "Etiopía"
  },
  {
    id: 5,
    name: "Latte Vainilla",
    description: "Espresso con leche y un toque de vainilla natural",
    price: 16.99,
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=300&fit=crop",
    category: "Latte",
    roastLevel: "Medium",
    origin: "Guatemala"
  },
  {
    id: 6,
    name: "Café Descafeinado",
    description: "Todo el sabor del café sin la cafeína",
    price: 11.99,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=300&fit=crop",
    category: "Descafeinado",
    roastLevel: "Medium",
    origin: "México"
  }
];