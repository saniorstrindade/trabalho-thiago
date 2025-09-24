import { Request, Response } from "express";
import { UserBusiness } from "../business/UserBusiness";

export class UserController {
    private userBusiness = new UserBusiness();

    // EXERCÍCIO 1: GET /users/:id - Controller buscar por ID
    getUserById = async (req: Request, res: Response) => {
        try {
            const userId = parseInt(req.params.id);
            console.log(`EXERCÍCIO 1 - GET /users/${userId} - Buscando usuário por ID`);
            
            const result = this.userBusiness.getUserById(userId);
            res.status(200).json(result);
        } catch (error: any) {
            console.error('Erro ao buscar usuário:', error.message);
            if (error.message === 'Usuário não encontrado') {
                res.status(404).json({
                    success: false,
                    message: error.message
                });
            } else {
                res.status(400).json({
                    success: false,
                    message: error.message
                });
            }
        }
    };

    // EXERCÍCIO 2: GET /users/age-range - Controller filtrar por idade
    getUsersByAgeRange = async (req: Request, res: Response) => {
        try {
            const { min, max } = req.query;
            console.log('EXERCÍCIO 2 - GET /users/age-range - Filtros:', { min, max });
            
            const result = this.userBusiness.getUsersByAgeRange(min as string, max as string);
            
            if (!result.success) {
                res.status(400).json(result);
            } else {
                res.status(200).json(result);
            }
        } catch (error: any) {
            console.error('Erro na busca por idade:', error.message);
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    };

    // EXERCÍCIO 4: PUT /users/:id - Controller atualização completa
    updateUser = async (req: Request, res: Response) => {
        try {
            const userId = parseInt(req.params.id);
            console.log(`EXERCÍCIO 4 - PUT /users/${userId} - Dados recebidos:`, req.body);
            
            const result = this.userBusiness.updateUserComplete(userId, req.body);
            
            if (!result.success) {
                res.status(400).json(result);
            } else {
                res.status(200).json(result);
            }
        } catch (error: any) {
            console.error('Erro ao atualizar usuário:', error.message);
            if (error.message === 'Usuário não encontrado') {
                res.status(404).json({
                    success: false,
                    message: error.message
                });
            } else {
                res.status(500).json({
                    success: false,
                    message: error.message
                });
            }
        }
    };

    // EXERCÍCIO 7: DELETE /users/cleanup-inactive - Controller limpar inativos
    cleanupInactiveUsers = async (req: Request, res: Response) => {
        try {
            const { confirm } = req.query;
            console.log('EXERCÍCIO 7 - DELETE /users/cleanup-inactive - Confirm:', confirm);
            
            const result = this.userBusiness.cleanupInactiveUsers(confirm as string);
            
            if (!result.success) {
                res.status(400).json(result);
            } else {
                res.status(200).json(result);
            }
        } catch (error: any) {
            console.error('Erro ao limpar usuários inativos:', error.message);
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    };
}