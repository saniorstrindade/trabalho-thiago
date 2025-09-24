import { UserData } from "../data/UserData";
import { User } from "../model/user";

interface ApiResponse<T = any> {
    success: boolean;
    message: string;
    data?: T;
    total?: number;
    errors?: string[];
}

export class UserBusiness {
    userData = new UserData();

    verify = (email: string) => {
        try {
            if (!email) {
                throw new Error("Campos faltantes");
            }

            const user = this.userData.buscarUsuarioPorEmail(email);
            if (!user) {
                throw new Error("Usuario inexistente");
            }

            return user;
        } catch (error: any) {
            throw new Error(error);
        }
    };

    // EXERCÍCIO 1: GET /users/:id - Buscar usuário por ID
    getUserById = (id: number): ApiResponse<User> => {
        try {
            if (!id || isNaN(id)) {
                throw new Error('ID deve ser um número válido');
            }

            const user = this.userData.getUserById(id);
            
            if (!user) {
                throw new Error('Usuário não encontrado');
            }

            return {
                success: true,
                message: 'Usuário encontrado com sucesso',
                data: user
            };
        } catch (error: any) {
            throw new Error(error.message);
        }
    };

    // EXERCÍCIO 2: GET /users/age-range - Filtrar por faixa etária
    getUsersByAgeRange = (min?: string, max?: string): ApiResponse<User[]> => {
        try {
            const errors: string[] = [];

            if (!min && !max) {
                errors.push('Pelo menos min ou max deve ser fornecido');
            }

            let minAge: number | undefined;
            let maxAge: number | undefined;

            if (min) {
                minAge = parseInt(min);
                if (isNaN(minAge) || minAge < 0) {
                    errors.push('Idade mínima deve ser um número válido maior que 0');
                }
            }

            if (max) {
                maxAge = parseInt(max);
                if (isNaN(maxAge) || maxAge < 0) {
                    errors.push('Idade máxima deve ser um número válido maior que 0');
                }
            }

            if (minAge && maxAge && minAge > maxAge) {
                errors.push('Idade mínima não pode ser maior que a máxima');
            }

            if (errors.length > 0) {
                return {
                    success: false,
                    message: 'Parâmetros inválidos',
                    errors
                };
            }

            const users = this.userData.searchUsers({ minAge, maxAge });

            return {
                success: true,
                message: `${users.length} usuários encontrados na faixa etária`,
                data: users,
                total: users.length
            };
        } catch (error: any) {
            throw new Error(error.message);
        }
    };

    // EXERCÍCIO 4: PUT /users/:id - Atualização completa
    updateUserComplete = (id: number, userData: any): ApiResponse<User> => {
        try {
            const { name, email, role, age } = userData;
            const errors: string[] = [];

            const existingUser = this.userData.getUserById(id);
            if (!existingUser) {
                throw new Error('Usuário não encontrado');
            }

            // PUT requer TODOS os campos
            if (!name || !email || !role || age === undefined) {
                errors.push('PUT requer todos os campos: name, email, role, age');
            }

            if (name && (typeof name !== 'string' || name.trim().length < 2)) {
                errors.push('Nome deve ter pelo menos 2 caracteres');
            }

            if (email && (typeof email !== 'string' || !email.includes('@'))) {
                errors.push('Email deve ser válido');
            }

            if (role && !['user', 'admin'].includes(role)) {
                errors.push('Role deve ser "user" ou "admin"');
            }

            if (age !== undefined && (typeof age !== 'number' || age < 1 || age > 120)) {
                errors.push('Idade deve ser um número entre 1 e 120');
            }

            if (errors.length > 0) {
                return {
                    success: false,
                    message: 'Dados inválidos',
                    errors
                };
            }

            const updatedUser = this.userData.updateUser(id, { name, email, role, age });

            return {
                success: true,
                message: 'Usuário atualizado completamente',
                data: updatedUser!
            };
        } catch (error: any) {
            throw new Error(error.message);
        }
    };

    // EXERCÍCIO 7: DELETE /users/cleanup-inactive - Limpar usuários inativos
    cleanupInactiveUsers = (confirm?: string): ApiResponse => {
        try {
            if (confirm !== 'true') {
                return {
                    success: false,
                    message: 'Parâmetro confirm=true é obrigatório para esta operação'
                };
            }

            const usersWithoutPosts = this.userData.getUsersWithoutPosts();
            const usersToRemove = usersWithoutPosts.filter(user => user.role !== 'admin');
            
            if (usersToRemove.length === 0) {
                return {
                    success: true,
                    message: 'Nenhum usuário inativo encontrado para remoção',
                    data: []
                };
            }

            const removedUsers: User[] = [];
            usersToRemove.forEach(user => {
                const deleted = this.userData.deleteUser(user.id);
                if (deleted) {
                    removedUsers.push(user);
                }
            });

            return {
                success: true,
                message: `${removedUsers.length} usuários inativos removidos`,
                data: removedUsers,
                total: removedUsers.length
            };
        } catch (error: any) {
            throw new Error(error.message);
        }
    };
}
