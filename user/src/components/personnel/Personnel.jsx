// src/components/personnel/Personnel.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Personnel.css';
import { 
  FaUsers, 
  FaUserMd, 
  FaSearch,
  FaFilter,
  FaCalendarAlt,
  FaClock,
  FaPhone,
  FaMapMarkerAlt,
  FaStar,
  FaEllipsisH,
  FaPlus,
  FaSync,
  FaSortAmountDown,
  FaSortAmountUp,
  FaUserCheck,
  FaUserTimes,
  FaFileExport,
  FaChartLine,
  FaIdBadge,
  FaStethoscope,
  FaUserInjured,
  FaFirstAid,
  FaBrain,
  FaHeartbeat,
  FaBaby,
  FaCogs,
  FaEdit,
  FaTrash,
  FaEnvelope,
  FaWhatsapp,
  FaVideo,
  FaArrowLeft,
  FaCheck
} from 'react-icons/fa';
import { GiHospitalCross } from 'react-icons/gi';

const Personnel = () => {
  const navigate = useNavigate();

  // State for personnel data
  const [personnel, setPersonnel] = useState([
    {
      id: 1,
      name: 'Dr. Sarah Johnson',
      role: 'Emergency Physician',
      department: 'Emergency Medicine',
      status: 'active',
      shift: 'Day Shift (8AM - 4PM)',
      experience: '8 years',
      contact: '+1-555-0101',
      location: 'City General Hospital',
      qualifications: ['MD', 'EM Board Certified'],
      specialties: ['Trauma Care', 'Cardiac Emergencies'],
      availability: 'available',
      rating: 4.9,
      cases: 1247,
      avatarColor: '#3b82f6'
    },
    {
      id: 2,
      name: 'Michael Rodriguez',
      role: 'Paramedic Supervisor',
      department: 'Field Operations',
      status: 'active',
      shift: 'Night Shift (12AM - 8AM)',
      experience: '12 years',
      contact: '+1-555-0102',
      location: 'Central Dispatch',
      qualifications: ['EMT-P', 'ACLS', 'PALS'],
      specialties: ['Mass Casualty', 'Advanced Airway'],
      availability: 'on-call',
      rating: 4.8,
      cases: 2156,
      avatarColor: '#10b981'
    },
    {
      id: 3,
      name: 'Dr. James Wilson',
      role: 'Trauma Surgeon',
      department: 'Surgery',
      status: 'active',
      shift: '24/7 On-call',
      experience: '15 years',
      contact: '+1-555-0103',
      location: 'Metro Medical Center',
      qualifications: ['MD', 'FACS'],
      specialties: ['Trauma Surgery', 'Critical Care'],
      availability: 'busy',
      rating: 4.95,
      cases: 892,
      avatarColor: '#8b5cf6'
    },
    {
      id: 4,
      name: 'Emily Chen',
      role: 'Flight Nurse',
      department: 'Air Medical',
      status: 'active',
      shift: 'Rotating Shifts',
      experience: '6 years',
      contact: '+1-555-0104',
      location: 'Air Ambulance Base',
      qualifications: ['RN', 'CFRN', 'CEN'],
      specialties: ['Aeromedical', 'Pediatric ICU'],
      availability: 'available',
      rating: 4.7,
      cases: 987,
      avatarColor: '#f59e0b'
    },
    {
      id: 5,
      name: 'Robert Miller',
      role: 'Dispatch Supervisor',
      department: 'Communication Center',
      status: 'active',
      shift: 'Day Shift (8AM - 4PM)',
      experience: '10 years',
      contact: '+1-555-0105',
      location: 'Dispatch Center',
      qualifications: ['EMD', 'NAED Certified'],
      specialties: ['Crisis Management', 'Resource Allocation'],
      availability: 'available',
      rating: 4.6,
      cases: 3245,
      avatarColor: '#ef4444'
    },
    {
      id: 6,
      name: 'Dr. Lisa Thompson',
      role: 'Pediatric Emergency',
      department: 'Pediatrics',
      status: 'inactive',
      shift: 'Day Shift (8AM - 4PM)',
      experience: '7 years',
      contact: '+1-555-0106',
      location: 'Sunrise Health Institute',
      qualifications: ['MD', 'FAAP'],
      specialties: ['Pediatric Emergencies', 'Neonatal Care'],
      availability: 'off-duty',
      rating: 4.85,
      cases: 756,
      avatarColor: '#ec4899'
    },
    {
      id: 7,
      name: 'David Wilson',
      role: 'Critical Care Paramedic',
      department: 'Advanced Life Support',
      status: 'active',
      shift: 'Night Shift (12AM - 8AM)',
      experience: '9 years',
      contact: '+1-555-0107',
      location: 'Mobile ICU Unit',
      qualifications: ['EMT-P', 'CCP', 'TP-C'],
      specialties: ['Critical Care Transport', 'Mechanical Ventilation'],
      availability: 'busy',
      rating: 4.75,
      cases: 1342,
      avatarColor: '#06b6d4'
    },
    {
      id: 8,
      name: 'Jennifer Lee',
      role: 'ER Charge Nurse',
      department: 'Emergency Department',
      status: 'active',
      shift: 'Evening Shift (4PM - 12AM)',
      experience: '11 years',
      contact: '+1-555-0108',
      location: 'Unity Specialty Hospital',
      qualifications: ['RN', 'CEN', 'TNCC'],
      specialties: ['Triage', 'Emergency Nursing'],
      availability: 'available',
      rating: 4.8,
      cases: 2987,
      avatarColor: '#84cc16'
    }
  ]);

  const [departments, setDepartments] = useState([
    { id: 1, name: 'Emergency Medicine', count: 24, color: '#3b82f6' },
    { id: 2, name: 'Paramedics', count: 48, color: '#10b981' },
    { id: 3, name: 'Dispatch', count: 18, color: '#f59e0b' },
    { id: 4, name: 'Air Medical', count: 12, color: '#8b5cf6' },
    { id: 5, name: 'Trauma Surgery', count: 8, color: '#ef4444' },
    { id: 6, name: 'Pediatrics', count: 15, color: '#ec4899' }
  ]);

  const [shifts, setShifts] = useState([
    { id: 1, name: 'Day Shift', time: '8AM - 4PM', personnel: 42 },
    { id: 2, name: 'Evening Shift', time: '4PM - 12AM', personnel: 38 },
    { id: 3, name: 'Night Shift', time: '12AM - 8AM', personnel: 32 },
    { id: 4, name: '24/7 On-call', personnel: 12 }
  ]);

  const [stats, setStats] = useState({
    totalPersonnel: 124,
    activeNow: 89,
    onDuty: 76,
    onCall: 13,
    avgExperience: '7.2 years',
    certificationRate: '94%'
  });

  // State for UI controls
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedShift, setSelectedShift] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');
  const [activeView, setActiveView] = useState('grid');
  const [expandedPersonnel, setExpandedPersonnel] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedPersonnel, setSelectedPersonnel] = useState(null);

  // Filter and sort personnel
  const filteredPersonnel = personnel
    .filter(person => {
      const matchesSearch = 
        person.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        person.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
        person.department.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesDepartment = 
        selectedDepartment === 'all' || 
        person.department.toLowerCase().includes(selectedDepartment.toLowerCase());
      
      const matchesStatus = 
        selectedStatus === 'all' || 
        person.status === selectedStatus;
      
      const matchesShift = 
        selectedShift === 'all' ||
        person.shift.toLowerCase().includes(selectedShift.toLowerCase());

      return matchesSearch && matchesDepartment && matchesStatus && matchesShift;
    })
    .sort((a, b) => {
      let aValue, bValue;
      
      switch(sortBy) {
        case 'name':
          aValue = a.name.toLowerCase();
          bValue = b.name.toLowerCase();
          break;
        case 'experience':
          aValue = parseFloat(a.experience);
          bValue = parseFloat(b.experience);
          break;
        case 'rating':
          aValue = a.rating;
          bValue = b.rating;
          break;
        case 'cases':
          aValue = a.cases;
          bValue = b.cases;
          break;
        default:
          aValue = a.name.toLowerCase();
          bValue = b.name.toLowerCase();
      }
      
      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

  // Calculate department stats
  const calculateStats = () => {
    const total = personnel.length;
    const active = personnel.filter(p => p.status === 'active').length;
    const onDuty = personnel.filter(p => p.availability === 'available' || p.availability === 'on-call').length;
    const onCall = personnel.filter(p => p.availability === 'on-call').length;
    const avgExp = (personnel.reduce((sum, p) => sum + parseFloat(p.experience), 0) / total).toFixed(1);
    
    return {
      totalPersonnel: total,
      activeNow: active,
      onDuty: onDuty,
      onCall: onCall,
      avgExperience: `${avgExp} years`,
      certificationRate: '94%'
    };
  };

  // Toggle personnel details
  const togglePersonnelDetails = (id) => {
    setExpandedPersonnel(expandedPersonnel === id ? null : id);
  };

  // Select personnel for detailed view
  const selectPersonnel = (person) => {
    setSelectedPersonnel(person);
  };

  // Refresh data
  const refreshData = () => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      // Update availability randomly
      setPersonnel(prev => prev.map(p => ({
        ...p,
        availability: ['available', 'busy', 'on-call', 'off-duty'][Math.floor(Math.random() * 4)]
      })));
      setIsLoading(false);
    }, 1000);
  };

  // Toggle sort order
  const toggleSortOrder = () => {
    setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
  };

  // Handle export
  const handleExport = () => {
    alert('Exporting personnel data...');
    // In a real app, this would trigger a download
  };

  // Handle add new personnel
  const handleAddPersonnel = () => {
    alert('Add new personnel form would open here');
  };

  // Handle back to dashboard
  const handleBackToDashboard = () => {
    navigate('/dashboard');
  };

  // Initialize stats
  useEffect(() => {
    setStats(calculateStats());
  }, [personnel]);

  return (
    <div className="personnel-container">
      {/* Header */}
      <header className="personnel-header">
        <div className="header-left">
          <div className="page-title">
            <div className="breadcrumb-container">
              <button 
                className="back-to-dashboard-btn"
                onClick={handleBackToDashboard}
                title="Back to Dashboard"
              >
                <FaArrowLeft /> Back to Dashboard
              </button>
              <div className="breadcrumb">
                <span 
                  className="breadcrumb-item" 
                  onClick={handleBackToDashboard}
                  style={{cursor: 'pointer'}}
                >
                  Dashboard
                </span>
                <span className="breadcrumb-separator">/</span>
                <span className="breadcrumb-item active">Personnel Center</span>
              </div>
            </div>
            <h1><FaUsers /> Personnel Management</h1>
          </div>
        </div>
        
        <div className="header-right">
          <div className="header-controls">
            <button 
              className={`view-btn ${activeView === 'grid' ? 'active' : ''}`}
              onClick={() => setActiveView('grid')}
            >
              Grid View
            </button>
            <button 
              className={`view-btn ${activeView === 'list' ? 'active' : ''}`}
              onClick={() => setActiveView('list')}
            >
              List View
            </button>
            
            <button 
              className="refresh-btn"
              onClick={refreshData}
              disabled={isLoading}
            >
              <FaSync className={isLoading ? 'spinning' : ''} />
              {isLoading ? 'Refreshing...' : 'Refresh'}
            </button>
            
            <button className="add-btn" onClick={handleAddPersonnel}>
              <FaPlus /> Add Personnel
            </button>
          </div>
        </div>
      </header>

      {/* Statistics Overview */}
      <section className="stats-overview">
        <div className="stat-card total">
          <div className="stat-icon">
            <FaUsers />
          </div>
          <div className="stat-content">
            <h3>Total Personnel</h3>
            <div className="stat-value">{stats.totalPersonnel}</div>
            <div className="stat-detail">
              <span className="detail-high">{departments.length} Departments</span>
              <span className="trend up">+8 this month</span>
            </div>
          </div>
        </div>
        
        <div className="stat-card active">
          <div className="stat-icon">
            <FaUserCheck />
          </div>
          <div className="stat-content">
            <h3>Active Now</h3>
            <div className="stat-value">{stats.activeNow}<span className="unit">/{stats.totalPersonnel}</span></div>
            <div className="stat-detail">
              <span className="detail-high">{stats.onDuty} On Duty</span>
              <span className="trend stable">4 on break</span>
            </div>
          </div>
        </div>
        
        <div className="stat-card experience">
          <div className="stat-icon">
            <FaChartLine />
          </div>
          <div className="stat-content">
            <h3>Avg. Experience</h3>
            <div className="stat-value">{stats.avgExperience}</div>
            <div className="stat-detail">
              <span className="detail-high">Certification: {stats.certificationRate}</span>
              <span className="trend up">+0.5 years</span>
            </div>
          </div>
        </div>
        
        <div className="stat-card shifts">
          <div className="stat-icon">
            <FaClock />
          </div>
          <div className="stat-content">
            <h3>Shift Coverage</h3>
            <div className="stat-value">{stats.onCall}</div>
            <div className="stat-detail">
              <span className="detail-high">On-call Staff</span>
              <span className="trend down">-2 from yesterday</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="personnel-main">
        {/* Left Panel - Filters & Departments */}
        <div className="left-panel">
          {/* Search & Filters */}
          <div className="filter-panel">
            <h3><FaFilter /> Filter Personnel</h3>
            
            <div className="search-box">
              <FaSearch />
              <input 
                type="text" 
                placeholder="Search name, role, department..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <div className="filter-group">
              <h4>Department</h4>
              <div className="filter-options">
                <button 
                  className={`filter-btn ${selectedDepartment === 'all' ? 'active' : ''}`}
                  onClick={() => setSelectedDepartment('all')}
                >
                  All
                </button>
                {departments.map(dept => (
                  <button 
                    key={dept.id}
                    className={`filter-btn ${selectedDepartment === dept.name ? 'active' : ''}`}
                    onClick={() => setSelectedDepartment(dept.name)}
                    style={{
                      backgroundColor: selectedDepartment === dept.name ? dept.color : '',
                      borderColor: selectedDepartment === dept.name ? dept.color : ''
                    }}
                  >
                    {dept.name}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="filter-group">
              <h4>Status</h4>
              <div className="filter-options">
                <button 
                  className={`filter-btn ${selectedStatus === 'all' ? 'active' : ''}`}
                  onClick={() => setSelectedStatus('all')}
                >
                  All
                </button>
                <button 
                  className={`filter-btn ${selectedStatus === 'active' ? 'active' : ''}`}
                  onClick={() => setSelectedStatus('active')}
                >
                  Active
                </button>
                <button 
                  className={`filter-btn ${selectedStatus === 'inactive' ? 'active' : ''}`}
                  onClick={() => setSelectedStatus('inactive')}
                >
                  Inactive
                </button>
              </div>
            </div>
            
            <div className="filter-group">
              <h4>Shift</h4>
              <div className="filter-options">
                <button 
                  className={`filter-btn ${selectedShift === 'all' ? 'active' : ''}`}
                  onClick={() => setSelectedShift('all')}
                >
                  All Shifts
                </button>
                {shifts.map(shift => (
                  <button 
                    key={shift.id}
                    className={`filter-btn ${selectedShift === shift.name ? 'active' : ''}`}
                    onClick={() => setSelectedShift(shift.name)}
                  >
                    {shift.name}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="filter-group">
              <h4>Sort By</h4>
              <div className="sort-controls">
                <select 
                  className="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="name">Name</option>
                  <option value="experience">Experience</option>
                  <option value="rating">Rating</option>
                  <option value="cases">Cases</option>
                </select>
                <button 
                  className="sort-order-btn"
                  onClick={toggleSortOrder}
                >
                  {sortOrder === 'asc' ? <FaSortAmountUp /> : <FaSortAmountDown />}
                </button>
              </div>
            </div>
          </div>

          {/* Departments Summary */}
          <div className="departments-panel">
            <div className="departments-header">
              <h3><GiHospitalCross /> Departments</h3>
              <span className="total-count">{departments.length}</span>
            </div>
            
            <div className="departments-list">
              {departments.map(dept => (
                <div key={dept.id} className="department-item">
                  <div className="department-info">
                    <div 
                      className="department-color" 
                      style={{ backgroundColor: dept.color }}
                    ></div>
                    <div className="department-name">{dept.name}</div>
                  </div>
                  <div className="department-count">{dept.count}</div>
                </div>
              ))}
            </div>
            
            <div className="departments-stats">
              <div className="stat">
                <div className="stat-value">{stats.totalPersonnel}</div>
                <div className="stat-label">Total Staff</div>
              </div>
              <div className="stat">
                <div className="stat-value">{stats.activeNow}</div>
                <div className="stat-label">Active</div>
              </div>
              <div className="stat">
                <div className="stat-value">3</div>
                <div className="stat-label">Vacancies</div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="quick-actions">
            <h3><FaCogs /> Quick Actions</h3>
            <button className="action-btn primary" onClick={handleExport}>
              <FaFileExport /> Export Roster
            </button>
            <button className="action-btn">
              <FaCalendarAlt /> Schedule Management
            </button>
            <button className="action-btn">
              <FaIdBadge /> Certification Check
            </button>
            <button className="action-btn">
              <FaChartLine /> Performance Reports
            </button>
          </div>
        </div>

        {/* Right Panel - Personnel Display */}
        <div className="right-panel">
          {/* View Controls */}
          <div className="view-controls">
            <div className="results-info">
              <span className="results-count">{filteredPersonnel.length} Personnel Found</span>
              <span className="filter-info">
                {selectedDepartment !== 'all' && `Department: ${selectedDepartment} • `}
                {selectedStatus !== 'all' && `Status: ${selectedStatus} • `}
                {selectedShift !== 'all' && `Shift: ${selectedShift}`}
              </span>
            </div>
            
            <div className="view-actions">
              <button className="action-btn-icon" onClick={handleExport}>
                <FaFileExport />
              </button>
              <button className="action-btn-icon">
                <FaFileExport />
              </button>
            </div>
          </div>

          {/* Grid View */}
          {activeView === 'grid' && (
            <div className="personnel-grid">
              {filteredPersonnel.map(person => (
                <div 
                  key={person.id} 
                  className={`personnel-card status-${person.status}`}
                  onClick={() => selectPersonnel(person)}
                >
                  <div className="personnel-header">
                    <div className="personnel-avatar" style={{ backgroundColor: person.avatarColor }}>
                      {person.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="personnel-basic">
                      <h3>{person.name}</h3>
                      <div className="personnel-role">{person.role}</div>
                      <div className="personnel-department">
                        <GiHospitalCross /> {person.department}
                      </div>
                    </div>
                    
                    <div className="personnel-status">
                      <div className={`status-badge ${person.availability}`}>
                        {person.availability === 'available' ? 'Available' :
                         person.availability === 'busy' ? 'Busy' :
                         person.availability === 'on-call' ? 'On Call' : 'Off Duty'}
                      </div>
                      <div className="personnel-rating">
                        <FaStar /> {person.rating}
                      </div>
                    </div>
                  </div>
                  
                  <div className="personnel-body">
                    <div className="personnel-details">
                      <div className="detail-item">
                        <FaClock />
                        <span>{person.shift}</span>
                      </div>
                      <div className="detail-item">
                        <FaChartLine />
                        <span>{person.experience} experience</span>
                      </div>
                      <div className="detail-item">
                        <FaMapMarkerAlt />
                        <span>{person.location}</span>
                      </div>
                      <div className="detail-item">
                        <FaStethoscope />
                        <span>{person.cases.toLocaleString()} cases</span>
                      </div>
                    </div>
                    
                    <div className="personnel-qualifications">
                      {person.qualifications.slice(0, 2).map((qual, index) => (
                        <span key={index} className="qualification-tag">{qual}</span>
                      ))}
                      {person.qualifications.length > 2 && (
                        <span className="qualification-tag more">+{person.qualifications.length - 2}</span>
                      )}
                    </div>
                    
                    <div className="personnel-specialties">
                      {person.specialties.map((spec, index) => (
                        <span key={index} className="specialty-tag small">
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="personnel-footer">
                    <div className="contact-info">
                      <FaPhone />
                      <span>{person.contact}</span>
                    </div>
                    <div className="personnel-actions">
                      <button 
                        className="action-btn small"
                        onClick={(e) => {
                          e.stopPropagation();
                          togglePersonnelDetails(person.id);
                        }}
                      >
                        Details
                      </button>
                      <button className="action-btn small">
                        Contact
                      </button>
                    </div>
                  </div>
                  
                  {expandedPersonnel === person.id && (
                    <div className="personnel-expanded">
                      <div className="expanded-section">
                        <h4>Full Qualifications</h4>
                        <div className="qualifications-list">
                          {person.qualifications.map((qual, index) => (
                            <div key={index} className="qualification-item">
                              <FaCheck /> {qual}
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <div className="expanded-section">
                        <h4>Performance Metrics</h4>
                        <div className="performance-metrics">
                          <div className="metric">
                            <div className="metric-label">Response Time</div>
                            <div className="metric-value">4.2 min</div>
                            <div className="metric-bar">
                              <div className="bar-fill" style={{ width: '84%' }}></div>
                            </div>
                          </div>
                          <div className="metric">
                            <div className="metric-label">Patient Satisfaction</div>
                            <div className="metric-value">96%</div>
                            <div className="metric-bar">
                              <div className="bar-fill" style={{ width: '96%' }}></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* List View */}
          {activeView === 'list' && (
            <div className="personnel-list">
              <table className="personnel-table">
                <thead>
                  <tr>
                    <th>Personnel</th>
                    <th>Role & Department</th>
                    <th>Status</th>
                    <th>Shift</th>
                    <th>Experience</th>
                    <th>Cases</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredPersonnel.map(person => (
                    <tr 
                      key={person.id} 
                      className={`status-${person.status} ${person.availability}`}
                      onClick={() => selectPersonnel(person)}
                    >
                      <td>
                        <div className="personnel-cell">
                          <div 
                            className="table-avatar" 
                            style={{ backgroundColor: person.avatarColor }}
                          >
                            {person.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div className="personnel-info">
                            <div className="personnel-name">{person.name}</div>
                            <div className="personnel-contact">
                              <FaPhone /> {person.contact}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="role-cell">
                          <div className="role-name">{person.role}</div>
                          <div className="department-name">
                            <GiHospitalCross /> {person.department}
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="status-cell">
                          <div className={`status-indicator ${person.availability}`}></div>
                          <div className="status-text">
                            {person.availability === 'available' ? 'Available' :
                             person.availability === 'busy' ? 'Busy' :
                             person.availability === 'on-call' ? 'On Call' : 'Off Duty'}
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="shift-cell">
                          <div className="shift-name">{person.shift.split('(')[0]}</div>
                          <div className="shift-time">
                            {person.shift.match(/\(([^)]+)\)/)?.[1]}
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="experience-cell">
                          <div className="experience-value">{person.experience}</div>
                          <div className="experience-bar">
                            <div 
                              className="bar-fill" 
                              style={{ width: `${(parseFloat(person.experience) / 20) * 100}%` }}
                            ></div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="cases-cell">
                          <div className="cases-value">{person.cases.toLocaleString()}</div>
                          <div className="cases-rating">
                            <FaStar /> {person.rating}
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="action-cells">
                          <button 
                            className="action-btn-icon"
                            onClick={(e) => {
                              e.stopPropagation();
                              togglePersonnelDetails(person.id);
                            }}
                          >
                            <FaEllipsisH />
                          </button>
                          <button className="action-btn-icon">
                            <FaPhone />
                          </button>
                          <button className="action-btn-icon">
                            <FaEnvelope />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Selected Personnel Detail Panel */}
      {selectedPersonnel && (
        <div className="selected-panel">
          <div className="panel-header">
            <h3><FaUserMd /> Personnel Details</h3>
            <div className="panel-controls">
              <button className="panel-btn" onClick={() => setSelectedPersonnel(null)}>
                Close
              </button>
              <button className="panel-btn primary">
                <FaEdit /> Edit
              </button>
            </div>
          </div>
          
          <div className="panel-content">
            <div className="personnel-profile">
              <div className="profile-header">
                <div 
                  className="profile-avatar"
                  style={{ backgroundColor: selectedPersonnel.avatarColor }}
                >
                  {selectedPersonnel.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="profile-info">
                  <h2>{selectedPersonnel.name}</h2>
                  <div className="profile-role">{selectedPersonnel.role}</div>
                  <div className="profile-department">
                    <GiHospitalCross /> {selectedPersonnel.department}
                  </div>
                </div>
                <div className="profile-stats">
                  <div className="stat">
                    <div className="stat-value">{selectedPersonnel.rating}</div>
                    <div className="stat-label">Rating</div>
                  </div>
                  <div className="stat">
                    <div className="stat-value">{selectedPersonnel.cases.toLocaleString()}</div>
                    <div className="stat-label">Cases</div>
                  </div>
                  <div className="stat">
                    <div className="stat-value">{selectedPersonnel.experience}</div>
                    <div className="stat-label">Experience</div>
                  </div>
                </div>
              </div>
              
              <div className="profile-details">
                <div className="detail-section">
                  <h4><FaClock /> Shift Information</h4>
                  <div className="info-grid">
                    <div className="info-item">
                      <span className="label">Current Shift:</span>
                      <span className="value">{selectedPersonnel.shift}</span>
                    </div>
                    <div className="info-item">
                      <span className="label">Status:</span>
                      <span className={`value status-${selectedPersonnel.availability}`}>
                        {selectedPersonnel.availability === 'available' ? 'Available' :
                         selectedPersonnel.availability === 'busy' ? 'Currently Busy' :
                         selectedPersonnel.availability === 'on-call' ? 'On Call' : 'Off Duty'}
                      </span>
                    </div>
                    <div className="info-item">
                      <span className="label">Location:</span>
                      <span className="value">{selectedPersonnel.location}</span>
                    </div>
                    <div className="info-item">
                      <span className="label">Contact:</span>
                      <span className="value">
                        <a href={`tel:${selectedPersonnel.contact}`}>{selectedPersonnel.contact}</a>
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="detail-section">
                  <h4><FaStethoscope /> Qualifications & Specialties</h4>
                  <div className="qualifications-grid">
                    {selectedPersonnel.qualifications.map((qual, index) => (
                      <div key={index} className="qualification-item">
                        <FaCheck /> {qual}
                      </div>
                    ))}
                  </div>
                  
                  <div className="specialties-grid">
                    {selectedPersonnel.specialties.map((spec, index) => (
                      <div key={index} className="specialty-item">
                        {spec === 'Trauma Care' && <FaFirstAid />}
                        {spec === 'Cardiac Emergencies' && <FaHeartbeat />}
                        {spec === 'Pediatric Emergencies' && <FaBaby />}
                        {spec === 'Critical Care' && <FaBrain />}
                        {spec}
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="detail-section">
                  <h4><FaChartLine /> Performance</h4>
                  <div className="performance-charts">
                    <div className="chart">
                      <div className="chart-label">Response Time Avg</div>
                      <div className="chart-bar">
                        <div className="chart-fill" style={{ width: '84%' }}></div>
                      </div>
                      <div className="chart-value">4.2 min</div>
                    </div>
                    <div className="chart">
                      <div className="chart-label">Patient Satisfaction</div>
                      <div className="chart-bar">
                        <div className="chart-fill" style={{ width: '96%' }}></div>
                      </div>
                      <div className="chart-value">96%</div>
                    </div>
                    <div className="chart">
                      <div className="chart-label">Protocol Compliance</div>
                      <div className="chart-bar">
                        <div className="chart-fill" style={{ width: '98%' }}></div>
                      </div>
                      <div className="chart-value">98%</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="personnel-actions-panel">
              <div className="action-group">
                <h4><FaPhone /> Contact</h4>
                <div className="contact-methods">
                  <button className="contact-btn">
                    <FaPhone /> Call Now
                  </button>
                  <button className="contact-btn">
                    <FaWhatsapp /> WhatsApp
                  </button>
                  <button className="contact-btn">
                    <FaEnvelope /> Email
                  </button>
                  <button className="contact-btn">
                    <FaVideo /> Video Call
                  </button>
                </div>
              </div>
              
              <div className="action-group">
                <h4><FaCalendarAlt /> Schedule</h4>
                <div className="schedule-info">
                  <div className="schedule-item">
                    <div className="schedule-label">Next Shift:</div>
                    <div className="schedule-value">Tomorrow, 8AM - 4PM</div>
                  </div>
                  <div className="schedule-item">
                    <div className="schedule-label">Days Off:</div>
                    <div className="schedule-value">Saturday, Sunday</div>
                  </div>
                  <div className="schedule-item">
                    <div className="schedule-label">Vacation:</div>
                    <div className="schedule-value">15 days remaining</div>
                  </div>
                </div>
                <button className="action-btn full">
                  View Full Schedule
                </button>
              </div>
              
              <div className="action-group">
                <h4><FaCogs /> Management</h4>
                <div className="management-actions">
                  <button className="action-btn">
                    <FaEdit /> Update Profile
                  </button>
                  <button className="action-btn">
                    <FaChartLine /> View Reports
                  </button>
                  <button className="action-btn warning">
                    <FaUserTimes /> Mark Inactive
                  </button>
                  <button className="action-btn danger">
                    <FaTrash /> Remove
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Personnel;