
import { Post } from '../types';

/**
 * JPVano Feed Intelligence (v1.1)
 * 
 * Melhora a relevância do feed baseado em:
 * 1. Postagens Recentes (Recência)
 * 2. Popularidade (Likes/Comments)
 * 3. Status do Usuário (Verificados)
 */

export const rankPosts = (posts: Post[], userPreferences: any): Post[] => {
  return [...posts].sort((a, b) => {
    // 1. Priorizar Patrocinados
    if (a.isPromoted && !b.isPromoted) return -1;
    if (!a.isPromoted && b.isPromoted) return 1;

    // 2. Cálculo de Score de Engajamento
    const scoreA = (a.likesCount * 1) + (a.comments.length * 3);
    const scoreB = (b.likesCount * 1) + (b.comments.length * 3);

    // 3. Verificação (Pequeno boost)
    const verifiedBoostA = a.isVerifiedUser ? 10 : 0;
    const verifiedBoostB = b.isVerifiedUser ? 10 : 0;

    const finalA = scoreA + verifiedBoostA;
    const finalB = scoreB + verifiedBoostB;
    
    // Se o score for muito próximo, a ordem cronológica do mock ganha
    return finalB - finalA;
  });
};

export const getAIGeneratedCaptionIdeas = async (prompt: string): Promise<string[]> => {
  return [
    `Explorando o novo JPVano! ✨ #jpvano #social`,
    `Momento especial capturado. 📸`,
    `Vivendo cada segundo intensamente. 🚀`
  ];
};
