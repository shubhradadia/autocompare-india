import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, TrendingUp, BarChart3, Shield, Zap, Award, Users, Clock, Smartphone, ArrowRight } from 'lucide-react';
import apiClient from '../utils/apiClient';
import CarCard from '../components/CarCard';

const Home = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = async () => {
    try {
      const response = await apiClient.get('/cars');
      setCars(response.data.data.slice(0, 8));
    } catch (error) {
      console.error('Error fetching cars:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    if (searchTerm.trim()) {
      try {
        const response = await apiClient.get(`/cars?search=${searchTerm}`);
        setCars(response.data.data.slice(0, 8));
      } catch (error) {
        console.error('Error searching:', error);
      }
    } else {
      fetchCars();
    }
  };

  return (
    <div className="w-full">
      {/* Hero Section - Animated */}
      <section className="relative bg-gradient-to-r from-secondary via-blue-900 to-primary text-white py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
          <div className="absolute -bottom-8 right-10 w-72 h-72 bg-secondary rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-2000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
              Find Your Perfect Car
            </h1>
            <p className="text-xl md:text-2xl text-gray-100 mb-8 max-w-3xl mx-auto">
              Compare specifications, features, and prices of thousands of cars. Make smarter car buying decisions with AutoCompare!
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-12">
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Search by car name or brand... (e.g., Swift, Nexon)"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                className="flex-1 px-6 py-4 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button
                onClick={handleSearch}
                className="px-8 py-4 bg-primary hover:bg-orange-600 text-white font-bold rounded-lg transition-colors flex items-center gap-2"
              >
                <Search size={20} />
                <span className="hidden sm:inline">Search</span>
              </button>
            </div>
            <p className="text-sm text-gray-200 mt-3 text-center">
              ✨ Over 50 cars to compare • Instant comparison • Zero-cost service
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/cars"
              className="px-8 py-3 bg-white text-secondary font-bold rounded-lg hover:bg-gray-100 transition-colors text-center"
            >
              Browse All Cars
            </Link>
            <a
              href="#features"
              className="px-8 py-3 border-2 border-white text-white font-bold rounded-lg hover:bg-white hover:text-secondary transition-colors text-center"
            >
              Learn More ↓
            </a>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="bg-gradient-to-r from-gray-50 to-blue-50 py-12 border-b-4 border-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">50+</div>
              <p className="text-gray-700 font-semibold">Cars Listed</p>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-secondary mb-2">100K+</div>
              <p className="text-gray-700 font-semibold">Comparisons Made</p>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-success mb-2">25K+</div>
              <p className="text-gray-700 font-semibold">Happy Users</p>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-warning mb-2">24/7</div>
              <p className="text-gray-700 font-semibold">Available</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-secondary mb-4">
              Why Choose AutoCompare?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We make car shopping simple, transparent, and enjoyable
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="card p-8 hover:shadow-2xl transition-all transform hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-orange-500 rounded-full flex items-center justify-center mb-4 text-white">
                <BarChart3 size={32} />
              </div>
              <h3 className="text-2xl font-bold text-secondary mb-3">
                Side-by-Side Comparison
              </h3>
              <p className="text-gray-600 mb-4">
                Compare up to 5 cars at once. See specs, features, and pricing side-by-side to make the best decision.
              </p>
              <div className="flex items-center text-primary font-semibold">
                Compare Now <ArrowRight size={20} className="ml-2" />
              </div>
            </div>

            {/* Feature 2 */}
            <div className="card p-8 hover:shadow-2xl transition-all transform hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-br from-secondary to-blue-900 rounded-full flex items-center justify-center mb-4 text-white">
                <TrendingUp size={32} />
              </div>
              <h3 className="text-2xl font-bold text-secondary mb-3">
                AI-Powered Recommendations
              </h3>
              <p className="text-gray-600 mb-4">
                Get smart suggestions based on your preferences. Our AI analyzes price, features, and mileage for you.
              </p>
              <div className="flex items-center text-primary font-semibold">
                Get Suggestions <ArrowRight size={20} className="ml-2" />
              </div>
            </div>

            {/* Feature 3 */}
            <div className="card p-8 hover:shadow-2xl transition-all transform hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-br from-success to-green-600 rounded-full flex items-center justify-center mb-4 text-white">
                <Shield size={32} />
              </div>
              <h3 className="text-2xl font-bold text-secondary mb-3">
                100% Verified Data
              </h3>
              <p className="text-gray-600 mb-4">
                All car specs and prices are verified and updated regularly. Transparent, honest, and accurate.
              </p>
              <div className="flex items-center text-primary font-semibold">
                Trust Us <ArrowRight size={20} className="ml-2" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-black text-center text-secondary mb-16">
            How It Works
          </h2>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: Search, num: '1', title: 'Search', desc: 'Browse 50+ cars' },
              { icon: BarChart3, num: '2', title: 'Compare', desc: 'Compare features' },
              { icon: Award, num: '3', title: 'Analyze', desc: 'Get insights' },
              { icon: Zap, num: '4', title: 'Decide', desc: 'Make your choice' }
            ].map((step, idx) => (
              <div key={idx} className="relative">
                <div className="flex flex-col items-center">
                  <div className="w-20 h-20 bg-primary text-white rounded-full flex items-center justify-center mb-4 font-bold text-2xl">
                    {step.num}
                  </div>
                  <step.icon size={32} className="text-secondary mb-4" />
                  <h3 className="text-xl font-bold text-secondary mb-2 text-center">{step.title}</h3>
                  <p className="text-gray-600 text-center text-sm">{step.desc}</p>
                </div>
                {idx < 3 && (
                  <div className="hidden md:block absolute top-10 -right-4 text-primary text-3xl font-bold">
                    →
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Cars */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-4xl md:text-5xl font-black text-secondary mb-2">
                Featured Cars
              </h2>
              <p className="text-gray-600 text-lg">
                Popular cars that buyers love ❤️
              </p>
            </div>
            <Link
              to="/cars"
              className="hidden md:flex items-center gap-2 text-primary hover:text-orange-600 font-bold transition-colors"
            >
              View All Cars <ArrowRight size={24} />
            </Link>
          </div>

          {loading ? (
            <div className="text-center py-20">
              <div className="inline-block">
                <Zap size={48} className="text-primary animate-spin mb-4 mx-auto" />
                <p className="text-lg text-gray-600">Loading amazing cars...</p>
              </div>
            </div>
          ) : cars.length > 0 ? (
            <>
              <div className="grid-responsive">
                {cars.map((car) => (
                  <CarCard
                    key={car._id}
                    car={car}
                    onSelect={() => window.location.href = `/cars/${car._id}`}
                  />
                ))}
              </div>

              <div className="text-center mt-12 md:hidden">
                <Link
                  to="/cars"
                  className="inline-flex items-center gap-2 btn-primary"
                >
                  View All Cars <ArrowRight size={20} />
                </Link>
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-lg text-gray-600">No cars available at the moment</p>
            </div>
          )}
        </div>
      </section>

      {/* User Benefits */}
      <section className="py-20 bg-gradient-to-r from-secondary to-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-black text-center mb-16">
            What Users Love About Us
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Clock,
                title: 'Save Time',
                desc: 'No more visiting multiple websites. Find and compare cars in minutes.'
              },
              {
                icon: Smartphone,
                title: 'Mobile Friendly',
                desc: 'Compare cars on the go. Works perfectly on all devices.'
              },
              {
                icon: Users,
                title: 'Real Users',
                desc: 'Read insights from real users who have bought these cars.'
              }
            ].map((benefit, idx) => (
              <div key={idx} className="bg-white bg-opacity-10 backdrop-blur p-8 rounded-lg border border-white border-opacity-20">
                <benefit.icon size={40} className="mb-4 text-primary" />
                <h3 className="text-2xl font-bold mb-3">{benefit.title}</h3>
                <p className="text-gray-100">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-black text-center text-secondary mb-16">
            What Our Users Say
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Rajesh Kumar',
                car: 'Bought a Swift',
                text: 'AutoCompare helped me compare 5 hatchbacks and find the perfect car. Best decision ever!',
                rating: 5
              },
              {
                name: 'Priya Sharma',
                car: 'Bought a Nexon SUV',
                text: 'The comparison feature saved me ₹2 lakhs! I found the best deal thanks to AutoCompare.',
                rating: 5
              },
              {
                name: 'Amit Patel',
                car: 'Bought a Honda City',
                text: 'Clear, transparent, and honest information. This app is a game-changer for car buyers!',
                rating: 5
              }
            ].map((testimonial, idx) => (
              <div key={idx} className="card p-8">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-warning text-lg">★</span>
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">"{testimonial.text}"</p>
                <div>
                  <p className="font-bold text-secondary">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.car}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-black text-center text-secondary mb-16">
            Frequently Asked Questions
          </h2>

          <div className="space-y-6">
            {[
              {
                q: 'Is AutoCompare completely free?',
                a: 'Yes! AutoCompare is 100% free. We don\'t charge for comparisons, registrations, or any service.'
              },
              {
                q: 'How accurate is the car data?',
                a: 'All car specifications and prices are verified and updated regularly from official sources.'
              },
              {
                q: 'Can I compare more than 3 cars?',
                a: 'Yes! You can compare up to 5 cars at once to make a comprehensive decision.'
              },
              {
                q: 'Do you sell cars?',
                a: 'No, we are a comparison platform. We help you make informed decisions. Purchase happens directly with dealers.'
              }
            ].map((faq, idx) => (
              <div key={idx} className="border-b-2 border-gray-200 pb-6">
                <h3 className="text-xl font-bold text-secondary mb-2">{faq.q}</h3>
                <p className="text-gray-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-gradient-to-r from-primary to-orange-500 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            Ready to Find Your Perfect Car?
          </h2>
          <p className="text-xl text-gray-100 mb-8">
            Join thousands of happy buyers who made smarter car purchasing decisions with AutoCompare
          </p>
          <Link
            to="/cars"
            className="inline-block px-10 py-4 bg-white text-primary font-bold rounded-lg hover:bg-gray-100 transition-colors text-lg"
          >
            Start Comparing Now →
          </Link>
        </div>
      </section>

      {/* Footer Note */}
      <section className="bg-secondary text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-200">
            AutoCompare • Making Car Shopping Simple • © 2024 All Rights Reserved
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;

