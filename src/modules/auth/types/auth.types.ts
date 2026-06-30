export interface AuthPayload {
  email: string;
  password: string;
}

export interface CurrentUser {
  _id: string;
  email: string;
  isEmailVerified: boolean;
  displayName?: string;
  bio?: string;
  avatarUrl?: string;
  phone?: string;
  /**
   * Not yet returned by the backend `/auth/me` endpoint — the User model
   * doesn't have a `role` field yet. AdminRoute treats a missing role as
   * "not an admin" (fails closed) until the Backend team adds this field.
   */
  role?: 'user' | 'admin';
  createdAt: string;
  updatedAt: string;
}
