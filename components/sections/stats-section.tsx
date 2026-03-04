'use client';

import { Users, MapPin, Award, Star } from 'lucide-react';

export default function StatsSection() {
  const stats = [
    {
      icon: MapPin,
      value: '8',
      label: 'UNESCO World Heritage Sites',
      color: 'text-emerald-600',
    },
    {
      icon: Users,
      value: '2M+',
      label: 'Happy Travelers Annually',
      color: 'text-blue-600',
    },
    {
      icon: Award,
      value: '15+',
      label: 'National Parks & Reserves',
      color: 'text-amber-600',
    },
    {
      icon: Star,
      value: '4.9',
      label: 'Average Customer Rating',
      color: 'text-rose-600',
    },
  ];

  return (
    <section id="stats" className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100"
            >
              <div className="flex justify-center mb-4">
                <div className={`p-4 rounded-full bg-gray-50 ${stat.color}`}>
                  <stat.icon className="h-8 w-8" />
                </div>
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-2">{stat.value}</div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
