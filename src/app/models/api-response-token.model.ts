
export interface ApiResponseToken<T> {
  success: boolean;
  data: {
    accessToken: string;
    refreshToken: string;
    expiresAt: string;
  };
  message: string;
 }

