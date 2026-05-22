
export type SignupFormData = {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  acceptTerms: boolean;
};


export interface Signup {
    fullName: string;
    email: string;
    password: string;
}

export interface Login {
    email: string;
    password: string;
}