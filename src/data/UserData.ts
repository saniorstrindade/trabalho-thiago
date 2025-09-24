import { User } from "../model/user";
import { Post } from "../model/post";

export const users: User[] = [
  { id: 1, name: "João", email: "joao@email.com", age: 30, role: "user" },
  { id: 2, name: "Maria", email: "maria@email.com", age: 25, role: "admin" }
];

export const posts: Post[] = [];

export class UserData {
    // Métodos para User
    buscarUsuarioPorEmail = (email: string): User | undefined => {
        return users.find(user => user.email === email);
    };

    getUserById = (id: number): User | undefined => {
        return users.find(user => user.id === id);
    };

    searchUsers = (filters: { minAge?: number; maxAge?: number }): User[] => {
        return users.filter(user => {
            if (filters.minAge && user.age < filters.minAge) return false;
            if (filters.maxAge && user.age > filters.maxAge) return false;
            return true;
        });
    };

    updateUser = (id: number, updates: Partial<User>): User | null => {
        const userIndex = users.findIndex(user => user.id === id);
        if (userIndex === -1) return null;

        users[userIndex] = { ...users[userIndex], ...updates, id };
        return users[userIndex];
    };

    deleteUser = (id: number): boolean => {
        const userIndex = users.findIndex(user => user.id === id);
        if (userIndex === -1) return false;
        
        users.splice(userIndex, 1);
        return true;
    };

    getUsersWithoutPosts = (): User[] => {
        return users.filter(user => {
            const userPosts = this.getPostsByAuthor(user.id);
            return userPosts.length === 0;
        });
    };

    // Métodos para Post
    createPost = (postData: Omit<Post, 'id'>): Post => {
        const newPost: Post = {
            id: posts.length > 0 ? Math.max(...posts.map(p => p.id)) + 1 : 1,
            ...postData
        };
        posts.push(newPost);
        return newPost;
    };

    getPostById = (id: number): Post | undefined => {
        return posts.find(post => post.id === id);
    };

    updatePost = (id: number, updates: Partial<Post>): Post | null => {
        const postIndex = posts.findIndex(post => post.id === id);
        if (postIndex === -1) return null;

        posts[postIndex] = { ...posts[postIndex], ...updates, id };
        return posts[postIndex];
    };

    deletePost = (id: number): boolean => {
        const postIndex = posts.findIndex(post => post.id === id);
        if (postIndex === -1) return false;
        
        posts.splice(postIndex, 1);
        return true;
    };

    getPostsByAuthor = (authorId: number): Post[] => {
        return posts.filter(post => post.authorId === authorId);
    };
}