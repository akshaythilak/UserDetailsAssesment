import type { User } from "../types/user.types";
import { apiClient } from "./client";

export const UsersService = {
  getUsers: (): Promise<User[]> => {
    return apiClient<User[]>("/users");
  },

  getUserById: (id: number): Promise<User> => {
    return apiClient<User>(`/users/${id}`);
  },
};