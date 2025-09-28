'use client';

import { useState } from 'react';
import ReservationForm from '@/components/ReservationForm';
import OrderingSystem from '@/components/OrderingSystem';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { MapPin, Phone, Clock, Star, Menu as MenuIcon, X, Calendar, ShoppingBag } from 'lucide-react';

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showReservationForm, setShowReservationForm] = useState(false);
  const [showOrderingSystem, setShowOrderingSystem] = useState(false);

  const featuredDishes = [
    {
      name: "Pad Thai",
      description: "Classic stir-fried noodles with shrimp, tofu, and bean sprouts",
      price: "$16",
      image: "https://images.pexels.com/photos/4518843/pexels-photo-4518843.jpeg?auto=compress&cs=tinysrgb&w=500"
    },
    {
      name: "Green Curry",
      description: "Aromatic coconut curry with fresh basil and vegetables",
      price: "$18",
      image: "https://images.pexels.com/photos/2115175/pexels-photo-2115175.jpeg?auto=compress&cs=tinysrgb&w=500"
    },
    {
      name: "Tom Yum Soup", 
      description: "Spicy and sour soup with lemongrass and lime leaves",
      price: "$14",
      image: "https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg?auto=compress&cs=tinysrgb&w=500"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-950 to-emerald-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-emerald-950/95 backdrop-blur-sm border-b border-amber-500/20 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-amber-400">Bangkok Garden</h1>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <a href="#home" className="text-amber-100 hover:text-amber-400 transition-colors duration-300">Home</a>
                <a href="#menu" className="text-amber-100 hover:text-amber-400 transition-colors duration-300">Menu</a>
                <a href="#about" className="text-amber-100 hover:text-amber-400 transition-colors duration-300">About</a>
                <a href="#contact" className="text-amber-100 hover:text-amber-400 transition-colors duration-300">Contact</a>
                <Dialog open={showReservationForm} onOpenChange={setShowReservationForm}>
                  <DialogTrigger asChild>
                    <Button className="bg-amber-500 hover:bg-amber-600 text-emerald-950 font-semibold">
                      <Calendar className="w-4 h-4 mr-2" />
                      Reserve Table
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                    <ReservationForm />
                  </DialogContent>
                </Dialog>
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-amber-100 hover:text-amber-400 transition-colors duration-300"
              >
                {isMenuOpen ? <X size={24} /> : <MenuIcon size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-emerald-950/98">
              <a href="#home" className="block px-3 py-2 text-amber-100 hover:text-amber-400 transition-colors duration-300">Home</a>
              <a href="#menu" className="block px-3 py-2 text-amber-100 hover:text-amber-400 transition-colors duration-300">Menu</a>
              <a href="#about" className="block px-3 py-2 text-amber-100 hover:text-amber-400 transition-colors duration-300">About</a>
              <a href="#contact" className="block px-3 py-2 text-amber-100 hover:text-amber-400 transition-colors duration-300">Contact</a>
              <div className="px-3 py-2">
                <Dialog open={showReservationForm} onOpenChange={setShowReservationForm}>
                  <DialogTrigger asChild>
                    <Button className="w-full bg-amber-500 hover:bg-amber-600 text-emerald-950 font-semibold">
                      <Calendar className="w-4 h-4 mr-2" />
                      Reserve Table
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                    <ReservationForm />
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-16 min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/90 to-yellow-900/80"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=1600)'
          }}
        ></div>
        
        <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-amber-400 mb-6 animate-fade-in-up">
            Bangkok Garden
          </h1>
          <p className="text-xl md:text-2xl text-amber-100 mb-8 leading-relaxed">
            Authentic Thai Cuisine in the Heart of the City
          </p>
          <p className="text-lg text-amber-200/90 mb-12 max-w-2xl mx-auto">
            Experience the vibrant flavors of Thailand with our traditional recipes passed down through generations
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Dialog open={showOrderingSystem} onOpenChange={setShowOrderingSystem}>
              <DialogTrigger asChild>
                <Button size="lg" className="bg-amber-500 hover:bg-amber-600 text-emerald-950 font-semibold text-lg px-8 py-3 transition-all duration-300 transform hover:scale-105">
                  <ShoppingBag className="w-5 h-5 mr-2" />
                  Order Online
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-7xl max-h-[90vh] overflow-y-auto">
                <OrderingSystem />
              </DialogContent>
            </Dialog>
            
            <Dialog open={showReservationForm} onOpenChange={setShowReservationForm}>
              <DialogTrigger asChild>
                <Button size="lg" variant="outline" className="border-amber-400 text-amber-400 hover:bg-amber-400 hover:text-emerald-950 font-semibold text-lg px-8 py-3 transition-all duration-300">
                  <Calendar className="w-5 h-5 mr-2" />
                  Make Reservation
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                <ReservationForm />
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </section>

      {/* Featured Dishes */}
      <section id="menu" className="py-20 bg-gradient-to-b from-amber-50 to-amber-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-emerald-950 mb-4">
              Signature Dishes
            </h2>
            <p className="text-xl text-amber-800 max-w-2xl mx-auto">
              Discover our most beloved Thai specialties, crafted with authentic ingredients and traditional techniques
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredDishes.map((dish, index) => (
              <Card key={index} className="bg-white shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border-0 overflow-hidden">
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={dish.image} 
                    alt={dish.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-2xl font-bold text-emerald-950">{dish.name}</h3>
                    <span className="text-2xl font-bold text-amber-600">{dish.price}</span>
                  </div>
                  <p className="text-amber-800 mb-4 leading-relaxed">{dish.description}</p>
                  <div className="flex items-center mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                    <span className="ml-2 text-sm text-amber-700">(4.9)</span>
                  </div>
                  <Button className="w-full bg-emerald-800 hover:bg-emerald-900 text-white transition-colors duration-300">
                    Add to Cart
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gradient-to-r from-emerald-900 to-emerald-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-amber-400 mb-6">
                Our Story
              </h2>
              <p className="text-xl text-amber-100 mb-6 leading-relaxed">
                For over 20 years, Bangkok Garden has been serving authentic Thai cuisine to food lovers seeking genuine flavors and traditional recipes.
              </p>
              <p className="text-lg text-amber-200/90 mb-8 leading-relaxed">
                Our master chefs, trained in Bangkok, bring you the true taste of Thailand using only the freshest ingredients and time-honored cooking methods. Every dish tells a story of our rich cultural heritage.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-amber-400 mb-2">20+</div>
                  <div className="text-amber-200">Years of Excellence</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-amber-400 mb-2">50+</div>
                  <div className="text-amber-200">Authentic Dishes</div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-square rounded-lg overflow-hidden shadow-2xl">
                <img 
                  src="https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Thai cooking"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-amber-500 text-emerald-950 p-6 rounded-lg shadow-xl">
                <div className="text-2xl font-bold mb-1">Authentic</div>
                <div className="text-sm">Thai Experience</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Location & Hours */}
      <section id="contact" className="py-20 bg-gradient-to-b from-amber-100 to-amber-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-emerald-950 mb-4">
              Visit Us Today
            </h2>
            <p className="text-xl text-amber-800">
              Experience authentic Thai flavors in our welcoming atmosphere
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Location */}
            <Card className="bg-white shadow-lg hover:shadow-xl transition-shadow duration-300 border-0">
              <CardContent className="p-8 text-center">
                <div className="bg-emerald-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                  <MapPin className="w-8 h-8 text-emerald-800" />
                </div>
                <h3 className="text-2xl font-bold text-emerald-950 mb-4">Location</h3>
                <p className="text-amber-800 leading-relaxed">
                  123 Thai Street<br />
                  Downtown District<br />
                  City, State 12345
                </p>
              </CardContent>
            </Card>

            {/* Phone */}
            <Card className="bg-white shadow-lg hover:shadow-xl transition-shadow duration-300 border-0">
              <CardContent className="p-8 text-center">
                <div className="bg-amber-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                  <Phone className="w-8 h-8 text-amber-700" />
                </div>
                <h3 className="text-2xl font-bold text-emerald-950 mb-4">Call Us</h3>
                <p className="text-amber-800 leading-relaxed">
                  Reservations:<br />
                  <span className="font-semibold">(555) 123-THAI</span><br />
                  <span className="font-semibold">(555) 123-8424</span>
                </p>
              </CardContent>
            </Card>

            {/* Hours */}
            <Card className="bg-white shadow-lg hover:shadow-xl transition-shadow duration-300 border-0">
              <CardContent className="p-8 text-center">
                <div className="bg-emerald-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                  <Clock className="w-8 h-8 text-emerald-800" />
                </div>
                <h3 className="text-2xl font-bold text-emerald-950 mb-4">Hours</h3>
                <div className="text-amber-800 leading-relaxed">
                  <div className="mb-2">
                    <span className="font-semibold">Mon - Thu:</span> 11am - 9pm
                  </div>
                  <div className="mb-2">
                    <span className="font-semibold">Fri - Sat:</span> 11am - 10pm
                  </div>
                  <div>
                    <span className="font-semibold">Sunday:</span> 12pm - 9pm
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-emerald-950 via-emerald-900 to-amber-900">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-amber-400 mb-6">
            Ready for an Amazing Thai Experience?
          </h2>
          <p className="text-xl text-amber-100 mb-12 leading-relaxed">
            Join us for lunch or dinner and discover why we're the city's favorite Thai restaurant
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Dialog open={showReservationForm} onOpenChange={setShowReservationForm}>
              <DialogTrigger asChild>
                <Button size="lg" className="bg-amber-500 hover:bg-amber-600 text-emerald-950 font-bold text-lg px-12 py-4 transition-all duration-300 transform hover:scale-105 shadow-lg">
                  <Calendar className="w-5 h-5 mr-2" />
                  Make a Reservation
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                <ReservationForm />
              </DialogContent>
            </Dialog>
            
            <Dialog open={showOrderingSystem} onOpenChange={setShowOrderingSystem}>
              <DialogTrigger asChild>
                <Button size="lg" variant="outline" className="border-2 border-amber-400 text-amber-400 hover:bg-amber-400 hover:text-emerald-950 font-bold text-lg px-12 py-4 transition-all duration-300">
                  <ShoppingBag className="w-5 h-5 mr-2" />
                  Order Online
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-7xl max-h-[90vh] overflow-y-auto">
                <OrderingSystem />
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-emerald-950 border-t border-amber-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <h3 className="text-2xl font-bold text-amber-400 mb-4">Bangkok Garden</h3>
              <p className="text-amber-200/90 leading-relaxed mb-4">
                Bringing you the authentic taste of Thailand with traditional recipes, fresh ingredients, and warm hospitality.
              </p>
              <div className="flex space-x-4">
                <div className="bg-amber-500/20 rounded-full p-2">
                  <Star className="w-5 h-5 text-amber-400" />
                </div>
                <div className="bg-amber-500/20 rounded-full p-2">
                  <MapPin className="w-5 h-5 text-amber-400" />
                </div>
                <div className="bg-amber-500/20 rounded-full p-2">
                  <Phone className="w-5 h-5 text-amber-400" />
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold text-amber-400 mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><a href="#home" className="text-amber-200 hover:text-amber-400 transition-colors duration-300">Home</a></li>
                <li><a href="#menu" className="text-amber-200 hover:text-amber-400 transition-colors duration-300">Menu</a></li>
                <li><a href="#about" className="text-amber-200 hover:text-amber-400 transition-colors duration-300">About</a></li>
                <li><a href="#contact" className="text-amber-200 hover:text-amber-400 transition-colors duration-300">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold text-amber-400 mb-4">Contact Info</h4>
              <div className="space-y-2 text-amber-200">
                <p>123 Thai Street</p>
                <p>City, State 12345</p>
                <p>(555) 123-THAI</p>
                <p>info@bangkokgarden.com</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-amber-500/20 mt-12 pt-8 text-center">
            <p className="text-amber-200/80">
              © 2025 Bangkok Garden. All rights reserved. | Authentic Thai Cuisine Since 2005
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}