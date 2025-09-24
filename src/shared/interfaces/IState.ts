export interface AuthState {
  auth: {
      status: string;
      user: string; 
      access_token: string; 
      errorMessage: string | null;
  };
}

export interface IDarkTheme {
  darkTheme:{
    darkTheme:boolean
  },
}

