import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Property, Inquiry } from '../../types';
import { propertyService } from '../../services/propertyService';
import { inquiryService } from '../../services/inquiryService';
import PropertyCard from '../../components/property/PropertyCard';
import { Heart, MessageSquare, Search, Home } from 'lucide-react';

const BuyerDashboard: React.FC = () => {
  const { user } = useAuth();
  const [recentProperties, setRecentProperties] = useState<Property[]>([]);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [favorites] = useState<Property[]>([]); // In real app, this would be fetched from API
  const [activeTab, setActiveTab] = useState<'recent' | 'inquiries' | 'favorites'>('recent');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadData();
    }
  }, [user]);

  const loadData = async () => {
    if (!user) return;
    
    setLoading(true);
    try {
      const [propertiesData, inquiriesData] = await Promise.all([
        propertyService.getProperties(),
        inquiryService.getBuyerInquiries(user.id)
      ]);
      
      // Get the 6 most recent properties
      setRecentProperties(propertiesData.slice(0, 6));
      setInquiries(inquiriesData);
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const stats = {
    totalInquiries: inquiries.length,
    favoriteCount: favorites.length,
    recentViewed: recentProperties.length
  };

  if (loading) {
    return (
      <div className="animate-pulse space-y-6">
        <div className="h-8 bg-gray-300 rounded w-64"></div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-24 bg-gray-300 rounded"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome back, {user?.name}!
        </h1>
        <p className="text-gray-600">Discover your perfect property</p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <Link 
          to="/"
          className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-semibold mb-2">Browse Properties</h3>
              <p className="opacity-90">Explore all available land listings</p>
            </div>
            <Search className="h-8 w-8" />
          </div>
        </Link>

        <div className="bg-gradient-to-r from-green-600 to-green-800 text-white p-6 rounded-lg shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-semibold mb-2">Get Recommendations</h3>
              <p className="opacity-90">Find properties matching your criteria</p>
            </div>
            <Heart className="h-8 w-8" />
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Your Inquiries</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalInquiries}</p>
            </div>
            <MessageSquare className="h-8 w-8 text-blue-600" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Saved Favorites</p>
              <p className="text-2xl font-bold text-gray-900">{stats.favoriteCount}</p>
            </div>
            <Heart className="h-8 w-8 text-red-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Available Properties</p>
              <p className="text-2xl font-bold text-gray-900">{recentProperties.length}</p>
            </div>
            <Home className="h-8 w-8 text-green-600" />
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex space-x-1 mb-6 bg-gray-100 p-1 rounded-lg">
        <button
          onClick={() => setActiveTab('recent')}
          className={`px-4 py-2 rounded-md font-medium transition-colors ${
            activeTab === 'recent' 
              ? 'bg-white text-blue-600 shadow-sm' 
              : 'text-gray-600 hover:text-blue-600'
          }`}
        >
          Recent Properties
        </button>
        <button
          onClick={() => setActiveTab('inquiries')}
          className={`px-4 py-2 rounded-md font-medium transition-colors ${
            activeTab === 'inquiries' 
              ? 'bg-white text-blue-600 shadow-sm' 
              : 'text-gray-600 hover:text-blue-600'
          }`}
        >
          My Inquiries ({inquiries.length})
        </button>
        <button
          onClick={() => setActiveTab('favorites')}
          className={`px-4 py-2 rounded-md font-medium transition-colors ${
            activeTab === 'favorites' 
              ? 'bg-white text-blue-600 shadow-sm' 
              : 'text-gray-600 hover:text-blue-600'
          }`}
        >
          Favorites ({favorites.length})
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 'recent' && (
        <div>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-gray-900">
              Recent Properties
            </h2>
            <Link 
              to="/"
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              View All Properties →
            </Link>
          </div>

          {recentProperties.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-lg shadow-md">
              <Home className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                No properties available
              </h3>
              <p className="text-gray-600 mb-4">
                Check back later for new listings.
              </p>
            </div>
          )}
        </div>
      )}

      {activeTab === 'inquiries' && (
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-6">
            Your Inquiries ({inquiries.length})
          </h2>

          {inquiries.length > 0 ? (
            <div className="space-y-4">
              {inquiries.map((inquiry) => (
                <div key={inquiry.id} className="bg-white rounded-lg shadow-md p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        <Link 
                          to={`/property/${inquiry.propertyId}`}
                          className="hover:text-blue-600 transition-colors"
                        >
                          {inquiry.propertyTitle}
                        </Link>
                      </h3>
                      <p className="text-sm text-gray-500">
                        Sent on {new Date(inquiry.timestamp).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </p>
                    </div>
                    <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium">
                      Pending Response
                    </span>
                  </div>
                  <div className="bg-gray-50 rounded-md p-4">
                    <p className="text-gray-700 text-sm font-medium mb-2">Your Message:</p>
                    <p className="text-gray-600">{inquiry.message}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-lg shadow-md">
              <MessageSquare className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                No inquiries sent yet
              </h3>
              <p className="text-gray-600 mb-4">
                Start browsing properties and send inquiries to sellers.
              </p>
              <Link
                to="/"
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md transition-colors"
              >
                Browse Properties
              </Link>
            </div>
          )}
        </div>
      )}

      {activeTab === 'favorites' && (
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-6">
            Your Favorite Properties ({favorites.length})
          </h2>

          {favorites.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {favorites.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-lg shadow-md">
              <Heart className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                No favorites yet
              </h3>
              <p className="text-gray-600 mb-4">
                Save properties you're interested in to easily find them later.
              </p>
              <Link
                to="/"
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md transition-colors"
              >
                Browse Properties
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default BuyerDashboard;