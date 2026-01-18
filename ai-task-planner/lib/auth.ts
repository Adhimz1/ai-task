import { User, LoginCredentials, RegisterData, Session } from '@/types/auth';

const STORAGE_KEYS = {
    USERS: 'taskplanner_users',
    CURRENT_USER: 'taskplanner_current_user',
    TASKS_PREFIX: 'taskplanner_tasks_',
};

// Initialize default admin account
export const initializeDefaultAdmin = (): void => {
    const users = getUsers();
    const adminExists = users.some(u => u.email === 'admin@taskplanner.com');

    if (!adminExists) {
        const defaultAdmin: User = {
            id: 'admin_001',
            name: 'Administrator',
            email: 'admin@taskplanner.com',
            password: 'admin123', // In production, this should be hashed
            role: 'admin',
            createdAt: new Date().toISOString(),
        };
        users.push(defaultAdmin);
        saveUsers(users);
    }
};

// Get all users from localStorage
const getUsers = (): User[] => {
    if (typeof window === 'undefined') return [];
    const usersJson = localStorage.getItem(STORAGE_KEYS.USERS);
    return usersJson ? JSON.parse(usersJson) : [];
};

// Save users to localStorage
const saveUsers = (users: User[]): void => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
};

// Login function
export const login = (credentials: LoginCredentials): { success: boolean; user?: Session; error?: string } => {
    const users = getUsers();
    const user = users.find(
        u => u.email === credentials.email && u.password === credentials.password
    );

    if (!user) {
        return { success: false, error: 'Email atau password salah' };
    }

    const session: Session = {
        userId: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
    };

    if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(session));
    }

    return { success: true, user: session };
};

// Register function
export const register = (data: RegisterData): { success: boolean; error?: string } => {
    const users = getUsers();

    // Check if email already exists
    if (users.some(u => u.email === data.email)) {
        return { success: false, error: 'Email sudah terdaftar' };
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        return { success: false, error: 'Format email tidak valid' };
    }

    // Validate password length
    if (data.password.length < 6) {
        return { success: false, error: 'Password minimal 6 karakter' };
    }

    const newUser: User = {
        id: `user_${Date.now()}`,
        name: data.name,
        email: data.email,
        password: data.password, // In production, hash this
        role: 'user',
        createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    saveUsers(users);

    return { success: true };
};

// Logout function
export const logout = (): void => {
    if (typeof window !== 'undefined') {
        localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    }
};

// Get current user session
export const getCurrentUser = (): Session | null => {
    if (typeof window === 'undefined') return null;
    const sessionJson = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    return sessionJson ? JSON.parse(sessionJson) : null;
};

// Check if user is authenticated
export const isAuthenticated = (): boolean => {
    return getCurrentUser() !== null;
};

// Check if current user is admin
export const isAdmin = (): boolean => {
    const user = getCurrentUser();
    return user?.role === 'admin';
};

// Get all users (admin only)
export const getAllUsers = (): User[] => {
    if (!isAdmin()) return [];
    return getUsers();
};

// Get all tasks from all users (admin only)
export const getAllTasks = (): any[] => {
    if (!isAdmin() || typeof window === 'undefined') return [];

    const allTasks: any[] = [];
    const users = getUsers();

    users.forEach(user => {
        const tasksKey = `${STORAGE_KEYS.TASKS_PREFIX}${user.id}`;
        const tasksJson = localStorage.getItem(tasksKey);
        if (tasksJson) {
            const tasks = JSON.parse(tasksJson);
            tasks.forEach((task: any) => {
                allTasks.push({
                    ...task,
                    userId: user.id,
                    userName: user.name,
                    userEmail: user.email,
                });
            });
        }
    });

    return allTasks;
};

// Get statistics (admin only)
export const getStatistics = () => {
    if (!isAdmin()) return null;

    const users = getUsers();
    const allTasks = getAllTasks();
    const completedTasks = allTasks.filter(t => t.isDone).length;

    return {
        totalUsers: users.length,
        totalTasks: allTasks.length,
        completedTasks,
        pendingTasks: allTasks.length - completedTasks,
        completionRate: allTasks.length > 0 ? Math.round((completedTasks / allTasks.length) * 100) : 0,
    };
};

// Get user's tasks
export const getUserTasks = (userId: string): any[] => {
    if (typeof window === 'undefined') return [];
    const tasksKey = `${STORAGE_KEYS.TASKS_PREFIX}${userId}`;
    const tasksJson = localStorage.getItem(tasksKey);
    return tasksJson ? JSON.parse(tasksJson) : [];
};

// Save user's tasks
export const saveUserTasks = (userId: string, tasks: any[]): void => {
    if (typeof window === 'undefined') return;
    const tasksKey = `${STORAGE_KEYS.TASKS_PREFIX}${userId}`;
    localStorage.setItem(tasksKey, JSON.stringify(tasks));
};
