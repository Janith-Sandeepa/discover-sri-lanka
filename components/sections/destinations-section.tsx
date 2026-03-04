'use client';

import { useEffect, useState } from 'react';
import { supabase, type Destination } from '@/lib/supabase';
import { MapPin, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function DestinationsSection() {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchDestinations() {
      try {
        const { data, error } = await supabase
          .from('destinations')
          .select('*')
          .eq('featured', true)
          .order('created_at', { ascending: true });

        if (error) throw error;
        setDestinations(data || []);
      } catch (error) {
        console.error('Error fetching destinations:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchDestinations();
  }, []);

  if (loading) {
    return (
      <section id="destinations" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Loading destinations...</h2>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="destinations" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Must-Visit Destinations
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From ancient fortresses to pristine beaches, discover the most captivating
            places that make Sri Lanka truly unforgettable
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((destination) => (
            <Card
              key={destination.id}
              className="group overflow-hidden hover:shadow-2xl transition-all duration-500 border-0 bg-white"
            >
              <div className="relative h-72 overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url(${destination.image_url})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="px-4 py-1.5 bg-emerald-600 text-white text-sm font-semibold rounded-full capitalize">
                    {destination.category}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center text-white mb-2">
                    <MapPin className="h-4 w-4 mr-1" />
                    <span className="text-sm font-medium">{destination.location}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white">{destination.name}</h3>
                </div>
              </div>
              <CardContent className="p-6">
                <p className="text-gray-600 leading-relaxed mb-4">
                  {destination.short_description}
                </p>
                <Button
                  variant="ghost"
                  className="text-emerald-600 hover:text-emerald-700 p-0 h-auto font-semibold group/btn"
                >
                  Learn More
                  <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
