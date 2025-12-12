export interface IUser {
  id: string;
  username: string;
  email: string;
  isActive: boolean;
  role: string;
}

export interface UserMutation {
  username: string;
  email: string;
  isActive: boolean;
  role: string;
}