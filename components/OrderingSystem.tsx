'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ShoppingCart, Plus, Minus, Star, Leaf, Flame } from 'lucide-react';

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  spiceLevel: number;
  isVegetarian: boolean;
  isPopular: boolean;
  rating: number;
}

interface CartItem extends MenuItem {
  quantity: number;
}

const menuItems: MenuItem[] = [
  {
    id: '1',
    name: 'Pad Thai',
    description: 'Classic stir-fried noodles with shrimp, tofu, bean sprouts, and tamarind sauce',
    price: 16,
    image: 'https://images.pexels.com/photos/4518843/pexels-photo-4518843.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'noodles',
    spiceLevel: 1,
    isVegetarian: false,
    isPopular: true,
    rating: 4.9
  },
  {
    id: '2',
    name: 'Green Curry',
    description: 'Aromatic coconut curry with fresh basil, Thai eggplant, and your choice of protein',
    price: 18,
    image: 'https://images.pexels.com/photos/2115175/pexels-photo-2115175.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'curries',
    spiceLevel: 3,
    isVegetarian: true,
    isPopular: true,
    rating: 4.8
  },
  {
    id: '3',
    name: 'Tom Yum Soup',
    description: 'Spicy and sour soup with lemongrass, lime leaves, mushrooms, and prawns',
    price: 14,
    image: 'https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'soups',
    spiceLevel: 2,
    isVegetarian: false,
    isPopular: false,
    rating: 4.7
  },
  {
    id: '4',
    name: 'Massaman Curry',
    description: 'Rich and mild curry with potatoes, peanuts, and tender beef',
    price: 20,
    image: 'https://images.pexels.com/photos/4518843/pexels-photo-4518843.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'curries',
    spiceLevel: 1,
    isVegetarian: false,
    isPopular: true,
    rating: 4.9
  },
  {
    id: '5',
    name: 'Vegetable Spring Rolls',
    description: 'Crispy rolls filled with fresh vegetables, served with sweet and sour sauce',
    price: 8,
    image: 'https://images.pexels.com/photos/2115175/pexels-photo-2115175.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'appetizers',
    spiceLevel: 0,
    isVegetarian: true,
    isPopular: false,
    rating: 4.5
  },
  {
    id: '6',
    name: 'Mango Sticky Rice',
    description: 'Traditional Thai dessert with sweet coconut sticky rice and fresh mango',
    price: 9,
    image: 'https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'desserts',
    spiceLevel: 0,
    isVegetarian: true,
    isPopular: true,
    rating: 4.8
  }
];

export default function OrderingSystem() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Items' },
    { id: 'appetizers', name: 'Appetizers' },
    { id: 'soups', name: 'Soups' },
    { id: 'curries', name: 'Curries' },
    { id: 'noodles', name: 'Noodles' },
    { id: 'desserts', name: 'Desserts' }
  ];

  const filteredItems = activeCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existingItem = prev.find(cartItem => cartItem.id === item.id);
      if (existingItem) {
        return prev.map(cartItem =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId: string) => {
    setCart(prev => {
      const existingItem = prev.find(cartItem => cartItem.id === itemId);
      if (existingItem && existingItem.quantity > 1) {
        return prev.map(cartItem =>
          cartItem.id === itemId
            ? { ...cartItem, quantity: cartItem.quantity - 1 }
            : cartItem
        );
      }
      return prev.filter(cartItem => cartItem.id !== itemId);
    });
  };

  const getCartItemQuantity = (itemId: string) => {
    const item = cart.find(cartItem => cartItem.id === itemId);
    return item ? item.quantity : 0;
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const handleCheckout = async () => {
    // Future integration points:
    // 1. Payment processing (Stripe, Square, PayPal)
    // 2. Order management system integration
    // 3. Kitchen display system
    // 4. SMS/Email order confirmations
    // 5. Delivery tracking integration
    // 6. Google Maps for delivery routing
    
    console.log('Order data:', cart);
    console.log('Total:', getTotalPrice());
    
    // Simulate order processing
    alert(`Order total: $${getTotalPrice().toFixed(2)}\nItems: ${getTotalItems()}\n\nThis will integrate with payment systems and order management!`);
  };

  const renderSpiceLevel = (level: number) => {
    return (
      <div className="flex items-center gap-1">
        {[...Array(3)].map((_, i) => (
          <Flame
            key={i}
            className={`w-3 h-3 ${
              i < level ? 'text-red-500 fill-red-500' : 'text-gray-300'
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-emerald-950 mb-4">
          Order Online
        </h2>
        <p className="text-xl text-amber-800 max-w-2xl mx-auto">
          Enjoy our authentic Thai dishes from the comfort of your home
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Menu Items */}
        <div className="lg:col-span-3">
          <Tabs value={activeCategory} onValueChange={setActiveCategory} className="w-full">
            <TabsList className="grid w-full grid-cols-3 lg:grid-cols-6 mb-8">
              {categories.map(category => (
                <TabsTrigger
                  key={category.id}
                  value={category.id}
                  className="text-sm data-[state=active]:bg-emerald-800 data-[state=active]:text-white"
                >
                  {category.name}
                </TabsTrigger>
              ))}
            </TabsList>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredItems.map(item => (
                <Card key={item.id} className="bg-white shadow-lg hover:shadow-xl transition-all duration-300 border-0 overflow-hidden">
                  <div className="aspect-video overflow-hidden relative">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                    />
                    {item.isPopular && (
                      <Badge className="absolute top-2 left-2 bg-amber-500 text-emerald-950">
                        Popular
                      </Badge>
                    )}
                    {item.isVegetarian && (
                      <Badge className="absolute top-2 right-2 bg-green-500 text-white">
                        <Leaf className="w-3 h-3 mr-1" />
                        Vegetarian
                      </Badge>
                    )}
                  </div>
                  
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-bold text-emerald-950">{item.name}</h3>
                      <span className="text-xl font-bold text-amber-600">${item.price}</span>
                    </div>
                    
                    <p className="text-amber-800 mb-4 text-sm leading-relaxed">{item.description}</p>
                    
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                          ))}
                          <span className="ml-1 text-xs text-amber-700">({item.rating})</span>
                        </div>
                        {renderSpiceLevel(item.spiceLevel)}
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      {getCartItemQuantity(item.id) > 0 ? (
                        <div className="flex items-center gap-3">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => removeFromCart(item.id)}
                            className="h-8 w-8 p-0 border-emerald-800 text-emerald-800 hover:bg-emerald-800 hover:text-white"
                          >
                            <Minus className="w-4 h-4" />
                          </Button>
                          <span className="font-semibold text-emerald-950 min-w-[20px] text-center">
                            {getCartItemQuantity(item.id)}
                          </span>
                          <Button
                            size="sm"
                            onClick={() => addToCart(item)}
                            className="h-8 w-8 p-0 bg-emerald-800 hover:bg-emerald-900 text-white"
                          >
                            <Plus className="w-4 h-4" />
                          </Button>
                        </div>
                      ) : (
                        <Button
                          onClick={() => addToCart(item)}
                          className="bg-emerald-800 hover:bg-emerald-900 text-white"
                        >
                          Add to Cart
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </Tabs>
        </div>

        {/* Cart Sidebar */}
        <div className="lg:col-span-1">
          <Card className="bg-white shadow-lg border-0 sticky top-4">
            <CardHeader className="bg-gradient-to-r from-emerald-800 to-emerald-900 text-white">
              <CardTitle className="flex items-center gap-2">
                <ShoppingCart className="w-5 h-5" />
                Your Order ({getTotalItems()})
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              {cart.length === 0 ? (
                <p className="text-amber-800 text-center py-8">Your cart is empty</p>
              ) : (
                <>
                  <div className="space-y-4 mb-6">
                    {cart.map(item => (
                      <div key={item.id} className="flex justify-between items-center">
                        <div className="flex-1">
                          <h4 className="font-semibold text-emerald-950 text-sm">{item.name}</h4>
                          <p className="text-xs text-amber-700">
                            ${item.price} × {item.quantity}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => removeFromCart(item.id)}
                            className="h-6 w-6 p-0 border-emerald-800 text-emerald-800 hover:bg-emerald-800 hover:text-white"
                          >
                            <Minus className="w-3 h-3" />
                          </Button>
                          <Button
                            size="sm"
                            onClick={() => addToCart(item)}
                            className="h-6 w-6 p-0 bg-emerald-800 hover:bg-emerald-900 text-white"
                          >
                            <Plus className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="border-t border-amber-200 pt-4 mb-6">
                    <div className="flex justify-between items-center text-lg font-bold text-emerald-950">
                      <span>Total:</span>
                      <span>${getTotalPrice().toFixed(2)}</span>
                    </div>
                  </div>
                  
                  <Button
                    onClick={handleCheckout}
                    className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-emerald-950 font-bold transition-all duration-300"
                  >
                    Proceed to Checkout
                  </Button>
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}