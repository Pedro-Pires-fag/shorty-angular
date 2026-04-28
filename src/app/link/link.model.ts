export interface Link {
  id: string;
  originalUrl: string;
  shortCode: string;
  title: string;
  clicks: number;
  isActive: boolean;
  expiresAt?: string;
  createdAt: string;
}