import type { User } from '../types';
import { auth, provider } from './firebaseService';
import { signInWithPopup } from 'firebase/auth';

const USERS_KEY = 'refranero_users';
const CURRENT_USER_KEY = 'refranero_currentUser';

// Helper to get all users from localStorage
const getUsers = (): User[] => {
    try {
        const usersJson = localStorage.getItem(USERS_KEY);
        return usersJson ? JSON.parse(usersJson) : [];
    } catch (e) {
        return [];
    }
};

// Helper to save all users to localStorage
const saveUsers = (users: User[]) => {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

export const register = (username: string, email: string, password: string, passion: string): User => {
    const users = getUsers();

    if (users.some(user => user.email === email)) {
        throw new Error('El correo electrónico ya está en uso.');
    }
    if (users.some(user => user.username.toLowerCase() === username.toLowerCase())) {
        throw new Error('El nombre de usuario ya está en uso.');
    }

    const newUser: User = {
        id: Date.now().toString(),
        username,
        email,
        passion,
    };

    users.push(newUser);
    saveUsers(users);

    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(newUser));

    return newUser;
};


export const login = (email: string, password: string): User => {
    const users = getUsers();
    const user = users.find(u => u.email === email);

    if (!user) {
        throw new Error('Credenciales inválidas.');
    }

    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    return user;
};

export const signInWithGoogle = async (): Promise<User> => {
    try {
        const result = await signInWithPopup(auth, provider);
        const firebaseUser = result.user;
        
        const allUsers = getUsers();
        let existingUser = allUsers.find(u => u.email === firebaseUser.email);

        if (existingUser) {
            localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(existingUser));
            return existingUser;
        } else {
            const newUser: User = {
                id: firebaseUser.uid,
                username: firebaseUser.displayName || 'Usuario Anónimo',
                email: firebaseUser.email!,
                passion: 'Explorador/a'
            };
            allUsers.push(newUser);
            saveUsers(allUsers);
            localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(newUser));
            return newUser;
        }

    } catch (error: any) {
        if (error.code === 'auth/popup-closed-by-user') {
             throw new Error('El proceso de inicio de sesión fue cancelado.');
        }
        console.error("Google Sign-In Error:", error);
        throw new Error("No se pudo iniciar sesión con Google. Inténtalo de nuevo.");
    }
};

export const logout = (): void => {
    localStorage.removeItem(CURRENT_USER_KEY);
};

export const getCurrentUser = (): User | null => {
    try {
        const userJson = localStorage.getItem(CURRENT_USER_KEY);
        return userJson ? JSON.parse(userJson) : null;
    } catch (e) {
        return null;
    }
};