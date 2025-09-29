import { Property, PropertyFilters, User } from '../types';

// Mock properties database
let mockProperties: Property[] = [
  {
    id: 'prop-1',
    title: 'Premium Agricultural Land',
    description: 'Fertile agricultural land perfect for farming with excellent water access and irrigation systems.',
    price: 150000,
    size: 25.5,
    location: {
      address: '123 Farm Road, Valley County, CA',
      coordinates: { lat: 37.7749, lng: -122.4194 }
    },
    images: [
      'https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/2132180/pexels-photo-2132180.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    sellerId: 'seller-1',
    sellerName: 'John Seller',
    status: 'approved',
    createdAt: '2024-01-15T10:00:00Z'
  },
  {
    id: 'prop-2',
    title: 'Residential Development Land',
    description: 'Prime residential land ready for development with city approvals and utilities available.',
    price: 300000,
    size: 15.2,
    location: {
      address: '456 Development Ave, Suburbia, CA',
      coordinates: { lat: 37.7849, lng: -122.4094 }
    },
    images: [
      'https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1370704/pexels-photo-1370704.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    sellerId: 'seller-1',
    sellerName: 'John Seller',
    status: 'approved',
    createdAt: '2024-01-20T14:30:00Z'
  },
  {
    id: 'prop-3',
    title: 'Mountain View Acreage',
    description: 'Beautiful mountain view property with natural springs and mature trees.',
    price: 450000,
    size: 40.8,
    location: {
      address: '789 Mountain View Dr, Highland, CA',
      coordinates: { lat: 37.7949, lng: -122.3994 }
    },
    images: [
      'https://images.pexels.com/photos/440731/pexels-photo-440731.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    sellerId: 'seller-1',
    sellerName: 'John Seller',
    status: 'pending',
    createdAt: '2024-01-25T09:15:00Z'
  }
];

export const propertyService = {
  async getProperties(filters?: PropertyFilters): Promise<Property[]> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    let filtered = mockProperties.filter(p => p.status === 'approved');
    
    if (filters) {
      if (filters.priceMin) filtered = filtered.filter(p => p.price >= filters.priceMin!);
      if (filters.priceMax) filtered = filtered.filter(p => p.price <= filters.priceMax!);
      if (filters.sizeMin) filtered = filtered.filter(p => p.size >= filters.sizeMin!);
      if (filters.sizeMax) filtered = filtered.filter(p => p.size <= filters.sizeMax!);
      if (filters.location) {
        filtered = filtered.filter(p => 
          p.location.address.toLowerCase().includes(filters.location!.toLowerCase())
        );
      }
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        filtered = filtered.filter(p => 
          p.title.toLowerCase().includes(searchLower) ||
          p.description.toLowerCase().includes(searchLower)
        );
      }
    }
    
    return filtered;
  },

  async getProperty(id: string): Promise<Property | null> {
    await new Promise(resolve => setTimeout(resolve, 200));
    return mockProperties.find(p => p.id === id) || null;
  },

  async createProperty(propertyData: Omit<Property, 'id' | 'createdAt'>): Promise<Property> {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const newProperty: Property = {
      ...propertyData,
      id: `prop-${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    
    mockProperties.push(newProperty);
    return newProperty;
  },

  async updateProperty(id: string, updates: Partial<Property>): Promise<Property | null> {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const index = mockProperties.findIndex(p => p.id === id);
    if (index === -1) return null;
    
    mockProperties[index] = { ...mockProperties[index], ...updates };
    return mockProperties[index];
  },

  async deleteProperty(id: string): Promise<boolean> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const index = mockProperties.findIndex(p => p.id === id);
    if (index === -1) return false;
    
    mockProperties.splice(index, 1);
    return true;
  },

  async getSellerProperties(sellerId: string): Promise<Property[]> {
    await new Promise(resolve => setTimeout(resolve, 200));
    return mockProperties.filter(p => p.sellerId === sellerId);
  },

  async getAllProperties(): Promise<Property[]> {
    await new Promise(resolve => setTimeout(resolve, 200));
    return mockProperties;
  },

  async approveProperty(id: string, status: 'approved' | 'rejected'): Promise<Property | null> {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const index = mockProperties.findIndex(p => p.id === id);
    if (index === -1) return null;
    
    mockProperties[index].status = status;
    return mockProperties[index];
  }
};