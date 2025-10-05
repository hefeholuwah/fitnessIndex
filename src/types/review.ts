export type Review = {
  id: string;
  studioId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
};

export type ReviewFormData = {
  rating: number;
  comment: string;
};