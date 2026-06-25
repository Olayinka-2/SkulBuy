
export type UserRole = 
  | 'Student'
  | 'Seller'
  | 'ServiceProvider'
  | 'Landlord'
  | 'Moderator'
  | 'CampusAmbassador'
  | 'Administrator'
  | 'SuperAdministrator';

export interface UserProfile {
  id: string;
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  university: string;
  faculty: string;
  department: string;
  level: string; // e.g. "100 Level", "400 Level"
  studentId: string;
  phoneNumber: string;
  profilePhoto: string;
  verificationStatus: 'Unverified' | 'Pending' | 'Verified';
  trustScore: number; // 0-100 scale
  creditBalance: number; // in SkulCredits
  points: number; // for badges and leaderboards
  badgeLevel: 'Bronze' | 'Silver' | 'Gold' | 'Diamond' | 'Elite';
  streak: number; // consecutive active days
  lastLogin: string;
}

export type ListingCondition = 'New' | 'Like New' | 'Excellent' | 'Good' | 'Fair';

export type ListingCategory =
  | 'Electronics'
  | 'Phones'
  | 'Laptops'
  | 'Fashion'
  | 'Books'
  | 'Furniture'
  | 'Appliances'
  | 'Vehicles'
  | 'Graduation Sales'
  | 'Miscellaneous';

export interface Listing {
  id: string;
  title: string;
  description: string;
  price: number;
  condition: ListingCondition;
  category: ListingCategory;
  location: string;
  university: string;
  images: string[];
  contactPhone: string;
  sellerId: string;
  sellerName: string;
  sellerTrustScore: number;
  status: 'Available' | 'Sold' | 'Pending';
  postedDate: string;
  views: number;
  favorites: number;
  isNegotiable: boolean;
  isFeatured: boolean;
  isSponsored: boolean;
}

export type PropertyType = 'Hostel' | 'Apartment' | 'Self-Contain' | 'Shared Apartment' | 'Lodge';

export interface Property {
  id: string;
  title: string;
  description: string;
  type: PropertyType;
  price: number; // Net monthly or annual price, e.g., in Naira (₦)
  location: string;
  university: string;
  distanceFromCampus: string; // e.g. "5 mins walk", "1.2 km"
  securityLevel: 'Standard' | 'High' | 'Armed Guard';
  waterSupply: boolean;
  electricity: 'Constant' | 'Intermittent' | 'Generator Backed';
  wifi: boolean;
  parking: boolean;
  images: string[];
  landlordId: string;
  landlordName: string;
  landlordVerified: boolean;
  reviewsCount: number;
  rating: number; // out of 5 stars
  status: 'Inquire' | 'Occupied' | 'Booking Requested';
}

export interface RoommateProfile {
  id: string;
  userId: string;
  name: string;
  gender: 'Male' | 'Female';
  age: number;
  university: string;
  department: string;
  budget: number; // Maximum budget
  personality: 'Introverted' | 'Extroverted' | 'Ambiverted';
  lifestyle: string; // e.g., "Night Owl", "Early Bird"
  studyHabits: 'Quiet study' | 'Group study' | 'Flexible';
  sleepHabits: 'Early sleeper' | 'Late sleeping';
  smokingPreference: 'No smoking' | 'Smoking acceptable';
  noisePreference: 'Quiet standard' | 'Music friendly' | 'Flexible';
  cleanlinessRating: number; // 1-5 scale
  compatibilityScore?: number; // Calculated dynamically on context
  avatar: string;
  bio: string;
}

export type ServiceCategory =
  | 'Graphics Design'
  | 'Programming'
  | 'Writing'
  | 'Photography'
  | 'Videography'
  | 'Tutoring'
  | 'Laundry'
  | 'Delivery'
  | 'Cleaning';

export interface StudentService {
  id: string;
  providerId: string;
  providerName: string;
  providerBadge: string;
  title: string;
  description: string;
  category: ServiceCategory;
  portfolio: string[]; // Portfolio images
  pricing: string; // e.g. "₦5,000/hr" or "₦15,000 flat"
  availability: 'Available' | 'Part-time' | 'Busy';
  location: string;
  verified: boolean;
  rating: number;
  reviewsCount: number;
}

export type TaskCategory = 'Delivery' | 'Marketing' | 'Campus Ambassador' | 'Survey' | 'Research' | 'Event Assistance' | 'Data Entry' | 'Errands';

export interface SkulTask {
  id: string;
  title: string;
  description: string;
  category: TaskCategory;
  reward: number; // In SkulCredits or Points
  postedById: string;
  postedByName: string;
  appliesCount: number;
  status: 'Open' | 'Assigned' | 'Verifying' | 'Completed';
  assigneeId?: string;
  assigneeName?: string;
  university: string;
  createdAt: string;
}

export interface CommunityPost {
  id: string;
  university: string;
  category: 'General' | 'Academics' | 'Housing' | 'Deals' | 'Events' | 'Rent' | 'Lost & Found';
  authorId: string;
  authorName: string;
  authorRole: UserRole;
  content: string;
  likes: number;
  likedBy: string[]; // user IDs
  comments: Comment[];
  poll?: {
    question: string;
    options: { optionText: string; votes: number }[];
    votedUsers: { userId: string; optionIndex: number }[];
  };
  bookmarked: boolean;
  createdAt: string;
}

export interface Comment {
  id: string;
  authorId: string;
  authorName: string;
  content: string;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  receiverId: string;
  content: string;
  timestamp: string;
  type: 'text' | 'image' | 'file';
  imageUri?: string;
}

export interface Conversation {
  id: string;
  participantId: string;
  participantName: string;
  lastMessage: string;
  unreadCount: number;
  timestamp: string;
}

export interface SkulNotification {
  id: string;
  title: string;
  description: string;
  type: 'message' | 'offer' | 'task' | 'credit' | 'community' | 'subscription' | 'verification';
  timestamp: string;
  read: boolean;
}

export interface CreditTransaction {
  id: string;
  amount: number;
  type: 'Earn' | 'Redeem' | 'Transfer' | 'Boost';
  description: string;
  date: string;
  status: 'Success' | 'Pending' | 'Declined';
}

export interface SkulBoxSubscription {
  plan: 'Basic' | 'Premium' | 'Elite';
  status: 'Active' | 'Paused' | 'Inactive';
  price: number; // e.g. ₦3,500/month
  deliveryDate: string; // Next scheduled package delivery
  ordersCount: number;
  trackerStep: number; // 0: Prepared, 1: Shipped, 2: At Hub, 3: Delivered
  savingsAccumulated: number; // In Naira
  monthlyProgress: number; // Percentage progress based on contribution
}

export interface AdminReport {
  id: string;
  targetId: string;
  targetType: 'listing' | 'post' | 'user';
  targetTitle: string;
  reporterName: string;
  reason: string;
  status: 'Pending' | 'Reviewed' | 'Dismissed';
  date: string;
}

export interface AdminLog {
  id: string;
  user: string;
  action: string;
  details: string;
  timestamp: string;
}