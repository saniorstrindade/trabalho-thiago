import { Request, Response } from 'express';
import { PostBusiness } from '../business/PostBusiness';

export class PostController {
    private postBusiness = new PostBusiness();

    // EXERCÍCIO 3: POST /posts - Controller para criar post
    createPost = async (req: Request, res: Response) => {
        try {
            console.log('EXERCÍCIO 3 - POST /posts - Dados recebidos:', req.body);
            
            const result = this.postBusiness.createPost(req.body);
            
            if (!result.success) {
                res.status(400).json(result);
            } else {
                res.status(201).json(result);
            }
        } catch (error: any) {
            console.error('Erro ao criar post:', error.message);
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    };

    // EXERCÍCIO 5: PATCH /posts/:id - Controller para atualizar post
    updatePostPartial = async (req: Request, res: Response) => {
        try {
            const postId = parseInt(req.params.id);
            console.log(`EXERCÍCIO 5 - PATCH /posts/${postId} - Dados recebidos:`, req.body);
            
            const result = this.postBusiness.updatePostPartial(postId, req.body);
            
            if (!result.success) {
                res.status(400).json(result);
            } else {
                res.status(200).json(result);
            }
        } catch (error: any) {
            console.error('Erro ao atualizar post:', error.message);
            if (error.message === 'Post não encontrado') {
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

    // EXERCÍCIO 6: DELETE /posts/:id - Controller para deletar post
    deletePost = async (req: Request, res: Response) => {
        try {
            const postId = parseInt(req.params.id);
            const userId = parseInt(req.headers['user-id'] as string);
            console.log(`EXERCÍCIO 6 - DELETE /posts/${postId} - User ID:`, userId);
            
            const result = this.postBusiness.deletePost(postId, userId);
            res.status(200).json(result);
        } catch (error: any) {
            console.error('Erro ao remover post:', error.message);
            if (error.message === 'Post não encontrado') {
                res.status(404).json({ success: false, message: error.message });
            } else if (error.message.includes('Header User-Id')) {
                res.status(400).json({ success: false, message: error.message });
            } else if (error.message.includes('Apenas o autor')) {
                res.status(403).json({ success: false, message: error.message });
            } else {
                res.status(500).json({ success: false, message: error.message });
            }
        }
    };
}