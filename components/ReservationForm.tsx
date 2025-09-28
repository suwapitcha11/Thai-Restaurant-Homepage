'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Calendar, Clock, Users, Phone, Mail } from 'lucide-react';

interface ReservationData {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  specialRequests: string;
}

export default function ReservationForm() {
  const [formData, setFormData] = useState<ReservationData>({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '',
    specialRequests: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field: keyof ReservationData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Future integration points:
      // 1. Google Calendar API for availability checking
      // 2. Email service (SendGrid, Mailgun) for confirmation emails
      // 3. SMS service (Twilio) for reservation reminders
      // 4. Restaurant management system integration
      
      console.log('Reservation data:', formData);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Success handling - future integration with:
      // - Email confirmation system
      // - Google Calendar event creation
      // - Restaurant POS system
      alert('Reservation request submitted! We will confirm via email and phone.');
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        guests: '',
        specialRequests: ''
      });
      
    } catch (error) {
      console.error('Reservation error:', error);
      alert('Sorry, there was an error processing your reservation. Please try again or call us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="bg-white shadow-2xl border-0 max-w-2xl mx-auto">
      <CardHeader className="bg-gradient-to-r from-emerald-800 to-emerald-900 text-white rounded-t-lg">
        <CardTitle className="text-2xl font-bold text-center flex items-center justify-center gap-2">
          <Calendar className="w-6 h-6" />
          Reserve Your Table
        </CardTitle>
      </CardHeader>
      <CardContent className="p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-emerald-900 font-semibold">Full Name *</Label>
              <Input
                id="name"
                type="text"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                className="border-amber-200 focus:border-emerald-500 focus:ring-emerald-500"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email" className="text-emerald-900 font-semibold flex items-center gap-1">
                <Mail className="w-4 h-4" />
                Email *
              </Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                className="border-amber-200 focus:border-emerald-500 focus:ring-emerald-500"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="phone" className="text-emerald-900 font-semibold flex items-center gap-1">
                <Phone className="w-4 h-4" />
                Phone Number *
              </Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                className="border-amber-200 focus:border-emerald-500 focus:ring-emerald-500"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="guests" className="text-emerald-900 font-semibold flex items-center gap-1">
                <Users className="w-4 h-4" />
                Number of Guests *
              </Label>
              <Select value={formData.guests} onValueChange={(value) => handleInputChange('guests', value)}>
                <SelectTrigger className="border-amber-200 focus:border-emerald-500 focus:ring-emerald-500">
                  <SelectValue placeholder="Select guests" />
                </SelectTrigger>
                <SelectContent>
                  {[1,2,3,4,5,6,7,8].map(num => (
                    <SelectItem key={num} value={num.toString()}>
                      {num} {num === 1 ? 'Guest' : 'Guests'}
                    </SelectItem>
                  ))}
                  <SelectItem value="9+">9+ Guests (Call for large parties)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="date" className="text-emerald-900 font-semibold">Preferred Date *</Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) => handleInputChange('date', e.target.value)}
                className="border-amber-200 focus:border-emerald-500 focus:ring-emerald-500"
                min={new Date().toISOString().split('T')[0]}
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="time" className="text-emerald-900 font-semibold flex items-center gap-1">
                <Clock className="w-4 h-4" />
                Preferred Time *
              </Label>
              <Select value={formData.time} onValueChange={(value) => handleInputChange('time', value)}>
                <SelectTrigger className="border-amber-200 focus:border-emerald-500 focus:ring-emerald-500">
                  <SelectValue placeholder="Select time" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="11:00">11:00 AM</SelectItem>
                  <SelectItem value="11:30">11:30 AM</SelectItem>
                  <SelectItem value="12:00">12:00 PM</SelectItem>
                  <SelectItem value="12:30">12:30 PM</SelectItem>
                  <SelectItem value="13:00">1:00 PM</SelectItem>
                  <SelectItem value="13:30">1:30 PM</SelectItem>
                  <SelectItem value="14:00">2:00 PM</SelectItem>
                  <SelectItem value="17:00">5:00 PM</SelectItem>
                  <SelectItem value="17:30">5:30 PM</SelectItem>
                  <SelectItem value="18:00">6:00 PM</SelectItem>
                  <SelectItem value="18:30">6:30 PM</SelectItem>
                  <SelectItem value="19:00">7:00 PM</SelectItem>
                  <SelectItem value="19:30">7:30 PM</SelectItem>
                  <SelectItem value="20:00">8:00 PM</SelectItem>
                  <SelectItem value="20:30">8:30 PM</SelectItem>
                  <SelectItem value="21:00">9:00 PM</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="requests" className="text-emerald-900 font-semibold">Special Requests</Label>
            <Textarea
              id="requests"
              value={formData.specialRequests}
              onChange={(e) => handleInputChange('specialRequests', e.target.value)}
              placeholder="Dietary restrictions, special occasions, seating preferences..."
              className="border-amber-200 focus:border-emerald-500 focus:ring-emerald-500 min-h-[100px]"
            />
          </div>

          <Button 
            type="submit" 
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-emerald-950 font-bold text-lg py-3 transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            {isSubmitting ? 'Processing...' : 'Submit Reservation Request'}
          </Button>
          
          <p className="text-sm text-amber-700 text-center">
            * Required fields. We'll confirm your reservation within 2 hours via email and phone.
          </p>
        </form>
      </CardContent>
    </Card>
  );
}