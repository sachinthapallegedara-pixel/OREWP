import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Property, Inquiry } from '../../types';
import { propertyService } from '../../services/propertyService';
import { inquiryService } from '../../services/inquiryService';
import PropertyForm, { PropertyFormData } from '../../components/forms/PropertyForm';
import PropertyCard from '../../components/property/PropertyCard';
import { Plus, Home, DollarSign, MessageSquare, Eye, CreditCard as Edit, Trash2, ArrowLeft } from 'lucide-react';

const SellerDashboard: React.FC = () => {
  const { user } = useAuth();
  const [properties, setProperties] = useState<Property[]>([]);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [activeTab, setActiveTab] = useState<'properties' | 'inquiries' | 'add-property' | 'edit-property'>('properties');
  const [loading, setLoading] = useState(true);
  const [editingProperty, setEditingProperty] = useState<Property | null>(null);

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
        propertyService.getSellerProperties(user.id),
        inquiryService.getSellerInquiries(user.id)
      ]);
      setProperties(propertiesData);
      setInquiries(inquiriesData);
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateProperty = async (data: PropertyFormData) => {
    if (!user) return;

    try {
      await propertyService.createProperty({
        ...data,
        sellerId: user.id,
        sellerName: user.name,
        status: 'pending'
      });
      
      setActiveTab('properties');
      loadData();
    } catch (error) {
      console.error('Error creating property:', error);
      alert('Failed to create property. Please try again.');
    }
  };

  const handleUpdateProperty = async (data: PropertyFormData) => {
    if (!editingProperty) return;

    try {
      await propertyService.updateProperty(editingProperty.id, data);
      setEditingProperty(null);
      setActiveTab('properties');
      loadData();
    } catch (error) {
      console.error('Error updating property:', error);
      alert('Failed to update property. Please try again.');
    }
  };

  const handleDeleteProperty = async (propertyId: string) => {
    if (!confirm('Are you sure you want to delete this property?')) return;

    try {
      await propertyService.deleteProperty(propertyId);
      loadData();
    } catch (error) {
      console.error('Error deleting property:', error);
      alert('Failed to delete property. Please try again.');
    }
  };

  const handleEditProperty = (property: Property) => {
    setEditingProperty(property);
    setActiveTab('edit-property');
  };

  const stats = {
    totalProperties: properties.length,
    approvedProperties: properties.filter(p => p.status === 'approved').length,
    pendingProperties: properties.filter(p => p.status === 'pending').length,
    totalValue: properties.reduce((sum, p) => sum + p.price, 0),
    totalInquiries: inquiries.length
  };

  if (loading) {
    return (
      <div className="animate-pulse space-y-6">
        <div className="h-8 bg-gray-300 rounded w-64"></div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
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
        <p className="text-gray-600">Manage your property listings and inquiries</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Properties</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalProperties}</p>
            </div>
            <Home className="h-8 w-8 text-blue-600" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Approved</p>
              <p className="text-2xl font-bold text-green-600">{stats.approvedProperties}</p>
            </div>
            <Eye className="h-8 w-8 text-green-600" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Value</p>
              <p className="text-2xl font-bold text-gray-900">
                ${stats.totalValue.toLocaleString()}
              </p>
            </div>
            <DollarSign className="h-8 w-8 text-blue-600" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Inquiries</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalInquiries}</p>
            </div>
            <MessageSquare className="h-8 w-8 text-blue-600" />
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex space-x-1 mb-6 bg-gray-100 p-1 rounded-lg">
        <button
          onClick={() => setActiveTab('properties')}
          className={`px-4 py-2 rounded-md font-medium transition-colors ${
            activeTab === 'properties' 
              ? 'bg-white text-blue-600 shadow-sm' 
              : 'text-gray-600 hover:text-blue-600'
          }`}
        >
          My Properties
        </button>
        <button
          onClick={() => setActiveTab('inquiries')}
          className={`px-4 py-2 rounded-md font-medium transition-colors ${
            activeTab === 'inquiries' 
              ? 'bg-white text-blue-600 shadow-sm' 
              : 'text-gray-600 hover:text-blue-600'
          }`}
        >
          Inquiries ({inquiries.length})
        </button>
        <button
          onClick={() => setActiveTab('add-property')}
          className={`px-4 py-2 rounded-md font-medium transition-colors ${
            activeTab === 'add-property' 
              ? 'bg-white text-blue-600 shadow-sm' 
              : 'text-gray-600 hover:text-blue-600'
          }`}
        >
          Add Property
        </button>
      </div>

      {/* Tab Content */}
      {(activeTab === 'add-property' || activeTab === 'edit-property') && (
        <div className="mb-6">
          <button
            onClick={() => {
              setActiveTab('properties');
              setEditingProperty(null);
            }}
            className="flex items-center text-blue-600 hover:text-blue-700 mb-4 transition-colors"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back to Properties
          </button>
        </div>
      )}

      {activeTab === 'properties' && (
        <div>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-gray-900">
              Your Properties ({properties.length})
            </h2>
            <button
              onClick={() => setActiveTab('add-property')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition-colors flex items-center"
            >
              <Plus className="h-5 w-5 mr-2" />
              Add Property
            </button>
          </div>

          {properties.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {properties.map((property) => (
                <div key={property.id} className="relative">
                  <PropertyCard property={property} />
                  <div className="absolute top-4 left-4 flex space-x-2">
                    <button
                      onClick={() => handleEditProperty(property)}
                      className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-full shadow-lg transition-colors"
                      title="Edit property"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteProperty(property.id)}
                      className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-full shadow-lg transition-colors"
                      title="Delete property"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-lg shadow-md">
              <Home className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                No properties yet
              </h3>
              <p className="text-gray-600 mb-4">
                Start by adding your first property listing.
              </p>
              <button
                onClick={() => setActiveTab('add-property')}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md transition-colors"
              >
                Add Your First Property
              </button>
            </div>
          )}
        </div>
      )}

      {activeTab === 'inquiries' && (
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-6">
            Property Inquiries ({inquiries.length})
          </h2>

          {inquiries.length > 0 ? (
            <div className="space-y-4">
              {inquiries.map((inquiry) => (
                <div key={inquiry.id} className="bg-white rounded-lg shadow-md p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        {inquiry.propertyTitle}
                      </h3>
                      <p className="text-sm text-gray-600">
                        From: {inquiry.buyerName} ({inquiry.buyerEmail})
                      </p>
                      <p className="text-sm text-gray-500">
                        {new Date(inquiry.timestamp).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </p>
                    </div>
                  </div>
                  <div className="bg-gray-50 rounded-md p-4">
                    <p className="text-gray-700">{inquiry.message}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-lg shadow-md">
              <MessageSquare className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                No inquiries yet
              </h3>
              <p className="text-gray-600">
                Inquiries from interested buyers will appear here.
              </p>
            </div>
          )}
        </div>
      )}

      {activeTab === 'add-property' && (
        <PropertyForm
          onSubmit={handleCreateProperty}
          onCancel={() => setActiveTab('properties')}
        />
      )}

      {activeTab === 'edit-property' && editingProperty && (
        <PropertyForm
          property={editingProperty}
          onSubmit={handleUpdateProperty}
          onCancel={() => {
            setEditingProperty(null);
            setActiveTab('properties');
          }}
        />
      )}
    </div>
  );
};

export default SellerDashboard;