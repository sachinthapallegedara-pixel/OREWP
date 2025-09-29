import { Inquiry } from '../types';

// Mock inquiries database
let mockInquiries: Inquiry[] = [
  {
    id: 'inquiry-1',
    buyerId: 'buyer-1',
    buyerName: 'Jane Buyer',
    buyerEmail: 'jane@example.com',
    propertyId: 'prop-1',
    propertyTitle: 'Premium Agricultural Land',
    message: 'I am interested in this property. Could you provide more details about the soil quality?',
    timestamp: '2024-01-26T10:30:00Z'
  }
];

export const inquiryService = {
  async createInquiry(inquiryData: Omit<Inquiry, 'id' | 'timestamp'>): Promise<Inquiry> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const newInquiry: Inquiry = {
      ...inquiryData,
      id: `inquiry-${Date.now()}`,
      timestamp: new Date().toISOString()
    };
    
    mockInquiries.push(newInquiry);
    return newInquiry;
  },

  async getSellerInquiries(sellerId: string): Promise<Inquiry[]> {
    await new Promise(resolve => setTimeout(resolve, 200));
    // This would typically join with properties table to get seller's properties
    // For mock, we'll return all inquiries for demo purposes
    return mockInquiries;
  },

  async getBuyerInquiries(buyerId: string): Promise<Inquiry[]> {
    await new Promise(resolve => setTimeout(resolve, 200));
    return mockInquiries.filter(i => i.buyerId === buyerId);
  }
};