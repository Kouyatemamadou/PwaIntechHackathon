import { useState, useEffect } from 'react';
import { Users, Plus, Search, UserCheck, UserX } from 'lucide-react';
import Layout from '../components/layout/Layout';
import EmployeeCard from '../components/employees/EmployeeCard';
import EmployeeDetailsModal from '../components/employees/EmployeeDetailsModal';
import AddEmployeeModal from '../components/employees/AddEmployeeModal'; // ✅ Import du modal
import Loader from '../components/common/Loader';
import employeeService from '../services/employeeService';
import { useToast } from '../hooks/useToast';
import { useAuth } from '../context/AuthContext';

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false); // ✅ État pour le modal d'ajout
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const toast = useToast();
  const { user } = useAuth();

  const isSupervisor = user?.role === 'superviseur' || user?.role === 'admin';

  useEffect(() => {
    loadEmployees();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [searchTerm, filterStatus, employees]);

  const loadEmployees = async () => {
    try {
      const data = await employeeService.getAllEmployees();
      setEmployees(data);
      setFilteredEmployees(data);
    } catch (error) {
      console.error('Erreur chargement employés:', error);
      toast('Erreur lors du chargement', 'error');
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...employees];

    if (filterStatus !== 'all') {
      filtered = filtered.filter(e => e.status === filterStatus);
    }

    if (searchTerm) {
      const search = searchTerm.toLowerCase();
      filtered = filtered.filter(e =>
        e.fullName.toLowerCase().includes(search) ||
        e.position.toLowerCase().includes(search) ||
        e.phone.includes(search)
      );
    }

    setFilteredEmployees(filtered);
  };

  // ✅ FONCTION POUR AJOUTER UN EMPLOYÉ
  const handleAddEmployee = async (employeeData) => {
    try {
      await employeeService.addEmployee(employeeData);
      toast('✅ Employé ajouté avec succès !', 'success');
      setShowAddModal(false);
      loadEmployees(); // Recharger la liste
    } catch (error) {
      console.error('Erreur ajout employé:', error);
      toast('❌ Erreur lors de l\'ajout', 'error');
      throw error; // Pour que le modal garde le loading
    }
  };

  const handleDeleteEmployee = async (employee) => {
    if (!confirm(`Voulez-vous vraiment retirer ${employee.fullName} de l'équipe ?`)) {
      return;
    }

    try {
      await employeeService.removeEmployee(employee.id);
      toast('Employé retiré avec succès', 'success');
      setSelectedEmployee(null);
      loadEmployees();
    } catch (error) {
      toast('Erreur lors de la suppression', 'error');
    }
  };

  const handleChangeStatus = async (employee) => {
    const startDate = prompt('Date de début (AAAA-MM-JJ):');
    const endDate = prompt('Date de fin (AAAA-MM-JJ):');
    const reason = prompt('Raison du congé:');

    if (!startDate || !endDate || !reason) return;

    try {
      await employeeService.updateStatus(employee.id, 'on_leave', {
        startDate: new Date(startDate).toISOString(),
        endDate: new Date(endDate).toISOString(),
        reason
      });
      toast('Statut mis à jour', 'success');
      setSelectedEmployee(null);
      loadEmployees();
    } catch (error) {
      toast('Erreur lors de la mise à jour', 'error');
    }
  };

  const handleEditEmployee = (employee) => {
    toast('Fonctionnalité de modification à venir', 'info');
  };

  if (loading) {
    return (
      <Layout title="Équipe">
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          minHeight: '50vh' 
        }}>
          <Loader size="lg" text="Chargement..." />
        </div>
      </Layout>
    );
  }

  const stats = {
    total: employees.length,
    active: employees.filter(e => e.status === 'active').length,
    onLeave: employees.filter(e => e.status === 'on_leave').length
  };

  return (
    <Layout title="Gestion de l'Équipe">
      {/* Stats colorées */}
      <h2 style={{ 
        fontSize: '1.5rem', 
        fontWeight: 700, 
        marginBottom: 'var(--spacing-lg)' 
      }}>
        Vue d'ensemble
      </h2>
      
      <div className="stats-grid" style={{ marginBottom: 'var(--spacing-xl)' }}>
        {/* Total */}
        <div style={{
          background: '#3B82F6',
          borderRadius: 'var(--radius-lg)',
          padding: 'var(--spacing-lg)',
          color: 'white',
          minHeight: '140px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{ fontSize: '1.75rem', opacity: 0.9 }}>
            <Users size={32} />
          </div>
          <div>
            <p style={{ fontSize: '2.5rem', fontWeight: 700, lineHeight: 1, marginBottom: '0.5rem' }}>
              {stats.total}
            </p>
            <p style={{ fontSize: '0.9375rem', opacity: 0.9, fontWeight: 500 }}>
              Total Employés
            </p>
          </div>
          <div style={{
            position: 'absolute',
            top: '-20px',
            right: '-20px',
            width: '100px',
            height: '100px',
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.1)'
          }} />
        </div>

        {/* Actifs */}
        <div style={{
          background: '#4CAF50',
          borderRadius: 'var(--radius-lg)',
          padding: 'var(--spacing-lg)',
          color: 'white',
          minHeight: '140px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{ fontSize: '1.75rem', opacity: 0.9 }}>
            <UserCheck size={32} />
          </div>
          <div>
            <p style={{ fontSize: '2.5rem', fontWeight: 700, lineHeight: 1, marginBottom: '0.5rem' }}>
              {stats.active}
            </p>
            <p style={{ fontSize: '0.9375rem', opacity: 0.9, fontWeight: 500 }}>
              Actifs
            </p>
          </div>
          <div style={{
            position: 'absolute',
            top: '-20px',
            right: '-20px',
            width: '100px',
            height: '100px',
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.1)'
          }} />
        </div>

        {/* En congé */}
        <div style={{
          background: '#F59E0B',
          borderRadius: 'var(--radius-lg)',
          padding: 'var(--spacing-lg)',
          color: 'white',
          minHeight: '140px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{ fontSize: '1.75rem', opacity: 0.9 }}>
            <UserX size={32} />
          </div>
          <div>
            <p style={{ fontSize: '2.5rem', fontWeight: 700, lineHeight: 1, marginBottom: '0.5rem' }}>
              {stats.onLeave}
            </p>
            <p style={{ fontSize: '0.9375rem', opacity: 0.9, fontWeight: 500 }}>
              En Congé
            </p>
          </div>
          <div style={{
            position: 'absolute',
            top: '-20px',
            right: '-20px',
            width: '100px',
            height: '100px',
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.1)'
          }} />
        </div>

        {/* Bouton Ajouter - ✅ MODIFIÉ */}
        {isSupervisor && (
          <button
            onClick={() => setShowAddModal(true)} // ✅ Ouvrir le modal
            style={{
              background: 'linear-gradient(135deg, #FF8C42, #FFB574)',
              border: 'none',
              borderRadius: 'var(--radius-lg)',
              padding: 'var(--spacing-lg)',
              color: 'white',
              minHeight: '140px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 'var(--spacing-sm)',
              cursor: 'pointer',
              transition: 'transform 0.2s, box-shadow 0.2s',
              position: 'relative',
              overflow: 'hidden'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 12px 24px rgba(255, 140, 66, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <Plus size={40} />
            <span style={{ fontSize: '1rem', fontWeight: 600 }}>
              Ajouter Employé
            </span>
            <div style={{
              position: 'absolute',
              top: '-20px',
              right: '-20px',
              width: '100px',
              height: '100px',
              borderRadius: '50%',
              background: 'rgba(255, 255, 255, 0.1)'
            }} />
          </button>
        )}
      </div>

      {/* Filtres */}
      <h2 style={{ 
        fontSize: '1.5rem', 
        fontWeight: 700, 
        marginBottom: 'var(--spacing-md)' 
      }}>
        Liste des Employés
      </h2>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: 'var(--spacing-md)',
        marginBottom: 'var(--spacing-lg)'
      }}>
        {/* Recherche */}
        <div style={{ position: 'relative' }}>
          <Search 
            size={18} 
            style={{ 
              position: 'absolute', 
              left: '0.75rem', 
              top: '50%', 
              transform: 'translateY(-50%)',
              color: 'var(--color-gray-400)'
            }} 
          />
          <input
            type="text"
            placeholder="Rechercher..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="form-input"
            style={{ paddingLeft: '2.5rem' }}
          />
        </div>

        {/* Filtre statut */}
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="form-select"
        >
          <option value="all">Tous les statuts</option>
          <option value="active">✓ Actifs</option>
          <option value="on_leave">✈️ En congé</option>
          <option value="suspended">🚫 Suspendus</option>
        </select>
      </div>

      {/* Liste */}
      {filteredEmployees.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: 'var(--spacing-xl)' }}>
          <Users size={48} color="var(--color-gray-400)" style={{ margin: '0 auto var(--spacing-md)' }} />
          <p style={{ color: 'var(--color-gray-600)' }}>
            {searchTerm || filterStatus !== 'all' 
              ? 'Aucun employé trouvé' 
              : 'Aucun employé enregistré'}
          </p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
          {filteredEmployees.map((employee) => (
            <EmployeeCard
              key={employee.id}
              employee={employee}
              onClick={() => setSelectedEmployee(employee)}
            />
          ))}
        </div>
      )}

      {/* Modal détails */}
      {selectedEmployee && (
        <EmployeeDetailsModal
          employee={selectedEmployee}
          onClose={() => setSelectedEmployee(null)}
          onEdit={handleEditEmployee}
          onDelete={handleDeleteEmployee}
          onChangeStatus={handleChangeStatus}
          canEdit={isSupervisor}
        />
      )}

      {/* ✅ MODAL AJOUT EMPLOYÉ */}
      {showAddModal && (
        <AddEmployeeModal
          onClose={() => setShowAddModal(false)}
          onSubmit={handleAddEmployee}
        />
      )}
    </Layout>
  );
}
