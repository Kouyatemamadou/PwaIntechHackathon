import { MOCK_INSTRUCTIONS } from '../utils/mockInstructions';
import storageService from './storageService';
import authService from './authService';

class InstructionService {
  constructor() {
    const saved = storageService.get('instructions');
    this.instructions = saved || [...MOCK_INSTRUCTIONS];
    this.saveToStorage();
  }

  saveToStorage() {
    storageService.set('instructions', this.instructions);
  }

  // Récupérer toutes les instructions
  async getAllInstructions() {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    // Marquer les instructions expirées
    const now = new Date();
    this.instructions.forEach(inst => {
      if (inst.expiresAt && new Date(inst.expiresAt) < now && inst.status === 'active') {
        inst.status = 'expired';
      }
    });
    
    this.saveToStorage();
    return [...this.instructions];
  }

  // ✅ CORRECTION : Instructions actives seulement
  async getActiveInstructions(userRole = 'agent') {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const now = new Date();
    const filtered = this.instructions.filter(inst => {
      const isActive = inst.status === 'active';
      const notExpired = !inst.expiresAt || new Date(inst.expiresAt) > now;
      
      // ✅ FIX : Vérifier si 'all' est dans targetRoles OU si le rôle spécifique est inclus
      const forRole = inst.targetRoles.includes('all') || 
                      inst.targetRoles.includes(userRole);
      
      return isActive && notExpired && forRole;
    });
    
    console.log('🔍 Instructions actives:', filtered.length, 'pour rôle:', userRole); // ✅ Debug
    
    return filtered;
  }

  // Instructions non lues par l'utilisateur
  async getUnreadInstructions(userId, userRole = 'agent') {
    await new Promise(resolve => setTimeout(resolve, 200));
    
    const activeInstructions = await this.getActiveInstructions(userRole);
    return activeInstructions.filter(inst => !inst.readBy.includes(userId));
  }

  // Compter les instructions non lues
  async getUnreadCount(userId, userRole = 'agent') {
    const unread = await this.getUnreadInstructions(userId, userRole);
    return unread.length;
  }

  // Marquer comme lu
  async markAsRead(instructionId, userId) {
    await new Promise(resolve => setTimeout(resolve, 200));
    
    const instruction = this.instructions.find(i => i.id === instructionId);
    if (instruction && !instruction.readBy.includes(userId)) {
      instruction.readBy.push(userId);
      this.saveToStorage();
    }
    
    return instruction;
  }

  // ✅ AMÉLIORATION : Créer une instruction (superviseur)
  async createInstruction(data) {
    await new Promise(resolve => setTimeout(resolve, 400));
    
    const currentUser = authService.getCurrentUser();
    
    const newInstruction = {
      id: `inst-${Date.now()}`,
      title: data.title,
      content: data.content,
      type: data.type,
      targetRoles: data.targetRoles || ['all'], // ✅ Défaut à 'all'
      priority: data.priority || 'normal',
      status: 'active',
      createdBy: currentUser?.id || data.createdBy,
      createdByName: currentUser?.name || 'Administrateur',
      createdAt: new Date().toISOString(),
      readBy: currentUser?.id ? [currentUser.id] : [],
      siteId: currentUser?.siteId || 'default',
      expiresAt: data.expiresAt || null
    };

    console.log('✅ Nouvelle instruction créée:', newInstruction); // ✅ Debug

    this.instructions.unshift(newInstruction);
    this.saveToStorage();
    
    console.log('📊 Total instructions:', this.instructions.length); // ✅ Debug
    
    return newInstruction;
  }

  // Modifier une instruction
  async updateInstruction(id, updates) {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const index = this.instructions.findIndex(i => i.id === id);
    if (index === -1) {
      throw new Error('Instruction non trouvée');
    }

    this.instructions[index] = {
      ...this.instructions[index],
      ...updates
    };

    this.saveToStorage();
    return this.instructions[index];
  }

  // Archiver une instruction
  async archiveInstruction(id) {
    await new Promise(resolve => setTimeout(resolve, 200));
    
    return this.updateInstruction(id, { status: 'archived' });
  }

  // Supprimer une instruction
  async deleteInstruction(id) {
    await new Promise(resolve => setTimeout(resolve, 200));
    
    this.instructions = this.instructions.filter(i => i.id !== id);
    this.saveToStorage();
    
    return true;
  }

  // Statistiques de lecture
  async getReadStats(instructionId) {
    await new Promise(resolve => setTimeout(resolve, 100));
    
    const instruction = this.instructions.find(i => i.id === instructionId);
    if (!instruction) return null;
    
    // Compter le nombre total d'agents ciblés (simplifié)
    const totalTargets = 8; // À adapter selon le nombre réel d'agents
    
    return {
      readCount: instruction.readBy.length,
      totalTargets,
      percentage: Math.round((instruction.readBy.length / totalTargets) * 100)
    };
  }
}

export default new InstructionService();
