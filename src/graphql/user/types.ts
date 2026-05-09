export interface User {
  id: number;
  name: string;
  email: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateUserInput {
  name: string;
  email: string;
  password: string;
}

export interface UpdateUserInput {
  name?: string;
  email?: string;
  password?: string;
}

// Response shapes
export interface GetUsersQuery {
  users: User[];
}

export interface GetUserQuery {
  user: User | null;
}

export interface CreateUserMutation {
  createUser: User;
}

export interface DeleteUserMutation {
  deleteUser: User | null;
}

export interface UpdateUserMutation {
  updateUser: User | null;
}
