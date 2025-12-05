import { MOCK_EMPLOYEES } from '../utils/mockEmployees';
import storageService from './storageService';
import authService from './authService';

class EmployeeService {
  constructor() {
    const saved = storageService.get('employees');
    this.employees = saved || [...MOCK_EMPLOYEES];
    this.saveToStorage();
  }

  saveToStorage() {
    storageService.set('employees', this.employees);
  }

  // Récupérer tous les employés
  async getAllEmployees() {
    await new Promise(resolve => setTimeout(resolve, 300));
    return [...this.employees];
  }

  // Récupérer employés par site
  async getEmployeesBySite(siteId) {
    await new Promise(resolve => setTimeout(resolve, 300));
    return this.employees.filter(e => e.siteId === siteId);
  }

  // Récupérer un employé par ID
  async getEmployeeById(id) {
    await new Promise(resolve => setTimeout(resolve, 200));
    return this.employees.find(e => e.id === id);
  }

  // ✅ AJOUTER un employé (VERSION AMÉLIORÉE)
  async addEmployee(employeeData) {
    await new Promise(resolve => setTimeout(resolve, 400));
    
    const currentUser = authService.getCurrentUser();
    
    // Générer un ID unique
    const newId = `AG${String(Date.now()).slice(-3)}`;
    
    // Traiter la photo si elle existe
    let photoUrl = null;
    if (employeeData.photo instanceof File) {
      // Simuler l'upload (en production, envoyer au serveur)
      photoUrl = URL.createObjectURL(employeeData.photo);
      // En production: photoUrl = await uploadToServer(employeeData.photo);
    }
    
    const newEmployee = {
      id: newId,
      fullName: employeeData.fullName,
      phone: employeeData.phone,
      email: employeeData.email || '',
      position: employeeData.position,
      department: employeeData.department,
      hireDate: employeeData.hireDate,
      address: employeeData.address || '',
      emergencyContact: employeeData.emergencyContact || '',
      emergencyPhone: employeeData.emergencyPhone || '',
      salary: employeeData.salary ? parseFloat(employeeData.salary) : 0,
      photo: photoUrl,
      status: 'active',
      leaveInfo: null,
      siteId: currentUser?.siteId || 'SITE001',
      schedule: {
        monday: '08:00-17:00',
        tuesday: '08:00-17:00',
        wednesday: '08:00-17:00',
        thursday: '08:00-17:00',
        friday: '08:00-17:00',
        saturday: 'Off',
        sunday: 'Off'
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    this.employees.push(newEmployee);
    this.saveToStorage();
    
    return newEmployee;
  }

  // Modifier un employé
  async updateEmployee(id, updates) {
    await new Promise(resolve => setTimeout(resolve, 400));
    
    const index = this.employees.findIndex(e => e.id === id);
    if (index === -1) {
      throw new Error('Employé non trouvé');
    }

    // Traiter la photo si elle est mise à jour
    if (updates.photo instanceof File) {
      updates.photo = URL.createObjectURL(updates.photo);
    }

    this.employees[index] = {
      ...this.employees[index],
      ...updates,
      updatedAt: new Date().toISOString()
    };

    this.saveToStorage();
    return this.employees[index];
  }

  // Changer le statut
  async updateStatus(id, status, leaveInfo = null) {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const employee = this.employees.find(e => e.id === id);
    if (!employee) {
      throw new Error('Employé non trouvé');
    }

    employee.status = status;
    employee.leaveInfo = leaveInfo;
    employee.updatedAt = new Date().toISOString();

    this.saveToStorage();
    return employee;
  }

  // Mettre à jour les horaires
  async updateSchedule(id, schedule) {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    return this.updateEmployee(id, { schedule });
  }

  // Supprimer un employé (soft delete)
  async removeEmployee(id) {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    this.employees = this.employees.filter(e => e.id !== id);
    this.saveToStorage();
    
    return true;
  }

  // Statistiques employés
  async getEmployeeStats(siteId) {
    await new Promise(resolve => setTimeout(resolve, 200));
    
    const siteEmployees = siteId 
      ? this.employees.filter(e => e.siteId === siteId)
      : this.employees;
    
    return {
      total: siteEmployees.length,
      active: siteEmployees.filter(e => e.status === 'active').length,
      onLeave: siteEmployees.filter(e => e.status === 'on_leave').length,
      suspended: siteEmployees.filter(e => e.status === 'suspended').length
    };
  }

  // Récupérer l'historique d'un employé
  async getEmployeeHistory(id) {
    await new Promise(resolve => setTimeout(resolve, 200));
    
    // Simuler un historique
    return [
      {
        date: new Date().toISOString(),
        action: 'Création du profil',
        details: 'Employé ajouté au système'
      }
    ];
  }

  // Marquer la présence
  async markAttendance(employeeId, date = new Date()) {
    await new Promise(resolve => setTimeout(resolve, 200));
    
    return {
      employeeId,
      date: date.toISOString(),
      status: 'present',
      timestamp: new Date().toISOString()
    };
  }
}

export default new EmployeeService();
