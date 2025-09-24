import { UserData } from '../data/UserData';
import { Post } from '../model/post';

interface ApiResponse<T = any> {
    success: boolean;
    message: string;
    data?: T;
    total?: number;
    errors?: string[];
}

export class PostBusiness {
    private userData = new UserData();

    // EXERCÍCIO 3: POST /posts - Criar post com validações
    createPost = (postData: any): ApiResponse<Post> => {
        try {
            const { title, content, authorId } = postData;
            const errors: string[] = [];

            // Validação título (mínimo 3 caracteres)
            if (!title || typeof title !== 'string' || title.trim().length < 3) {
                errors.push('Título deve ter pelo menos 3 caracteres');
            }

            // Validação conteúdo (mínimo 10 caracteres)
            if (!content || typeof content !== 'string' || content.trim().length < 10) {
                errors.push('Conteúdo deve ter pelo menos 10 caracteres');
            }

            // Validação authorId (deve existir na lista de usuários)
            if (!authorId || typeof authorId !== 'number') {
                errors.push('ID do autor deve ser um número válido');
            } else {
                const author = this.userData.getUserById(authorId);
                if (!author) {
                    errors.push('Autor não encontrado');
                }
            }

            if (errors.length > 0) {
                return {
                    success: false,
                    message: 'Dados inválidos',
                    errors
                };
            }

            // Posts são criados como published: false
            const newPost = this.userData.createPost({
                title: title.trim(),
                content: content.trim(),
                authorId,
                createdAt: new Date(),
                published: false
            });

            return {
                success: true,
                message: 'Post criado com sucesso',
                data: newPost
            };
        } catch (error: any) {
            throw new Error(error.message);
        }
    };

    // EXERCÍCIO 5: PATCH /posts/:id - Atualizar post parcialmente
    updatePostPartial = (id: number, updates: any): ApiResponse<Post> => {
        try {
            const existingPost = this.userData.getPostById(id);
            if (!existingPost) {
                throw new Error('Post não encontrado');
            }

            const errors: string[] = [];
            const allowedFields = ['title', 'content', 'published'];
            const updateData: any = {};

            // Campos Permitidos: title, content, published
            // Não Permitir: id, authorId, createdAt
            Object.keys(updates).forEach(key => {
                if (allowedFields.includes(key)) {
                    updateData[key] = updates[key];
                } else if (['id', 'authorId', 'createdAt'].includes(key)) {
                    errors.push(`Campo ${key} não pode ser alterado`);
                }
            });

            // Validações condicionais
            if (updateData.title && (typeof updateData.title !== 'string' || updateData.title.trim().length < 3)) {
                errors.push('Título deve ter pelo menos 3 caracteres');
            }

            if (updateData.content && (typeof updateData.content !== 'string' || updateData.content.trim().length < 10)) {
                errors.push('Conteúdo deve ter pelo menos 10 caracteres');
            }

            if (updateData.published !== undefined && typeof updateData.published !== 'boolean') {
                errors.push('Campo published deve ser true ou false');
            }

            if (errors.length > 0) {
                return {
                    success: false,
                    message: 'Dados inválidos',
                    errors
                };
            }

            const updatedPost = this.userData.updatePost(id, updateData);

            return {
                success: true,
                message: 'Post atualizado parcialmente',
                data: updatedPost!
            };
        } catch (error: any) {
            throw new Error(error.message);
        }
    };

    // EXERCÍCIO 6: DELETE /posts/:id - Remover post com autorização
    deletePost = (id: number, userId?: number): ApiResponse => {
        try {
            const post = this.userData.getPostById(id);
            if (!post) {
                throw new Error('Post não encontrado');
            }

            if (!userId) {
                throw new Error('Header User-Id é obrigatório');
            }

            const user = this.userData.getUserById(userId);
            if (!user) {
                throw new Error('Usuário não encontrado');
            }

            // Apenas autor do post ou admins podem remover
            const isAuthor = post.authorId === userId;
            const isAdmin = user.role === 'admin';

            if (!isAuthor && !isAdmin) {
                throw new Error('Apenas o autor do post ou administradores podem removê-lo');
            }

            const deleted = this.userData.deletePost(id);
            
            if (!deleted) {
                throw new Error('Erro ao remover post');
            }

            return {
                success: true,
                message: `Post "${post.title}" removido com sucesso`
            };
        } catch (error: any) {
            throw new Error(error.message);
        }
    };
}