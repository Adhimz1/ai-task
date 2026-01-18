export interface User {
    id: string;
    name: string;
    email: string;
    password: string;
    role: 'user' | 'admin';
    createdAt: string;
}

export interface Task {
    id: number;
    userId: string;
    title: string;
    description: string;
    isDone: boolean;
    createdAt: Date;
}

export interface Session {
    userId: string;
    email: string;
    name: string;
    role: 'user' | 'admin';
}

export interface LoginCredentials {
    email: string;
    password: string;
}

export interface RegisterData {
    name: string;
    email: string;
    password: string;
}

export interface AuthContextType {
    currentUser: Session | null;
    login: (credentials: LoginCredentials) => Promise<boolean>;
    register: (data: RegisterData) => Promise<boolean>;
    logout: () => void;
    isAuthenticated: boolean;
    isAdmin: boolean;
}
