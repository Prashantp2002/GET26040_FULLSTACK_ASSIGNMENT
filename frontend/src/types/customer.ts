export interface Customer {
  _id: string;
  fullName: string;
  dateOfBirth: string;
  mobile: string;
  email?: string;
  aadhaar: string;
  pan?: string;
  address: string;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}