// src/components/hospital/HospitalNetwork.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './HospitalNetwork.css';
import {
  FaHospital,
  FaAmbulance,
  FaMapMarkerAlt,
  FaPhone,
  FaClock,
  FaUserMd,
  FaBed,
  FaHeartbeat,
  FaStethoscope,
  FaSearch,
  FaFilter,
  FaSort,
  FaChartLine,
  FaUsers,
  FaCar,
  FaRoute,
  FaCalendarAlt,
  FaSync,
  FaPrint,
  FaDownload,
  FaExpand,
  FaCompress,
  FaBell,
  FaExclamationTriangle,
  FaChevronDown,
  FaChevronUp,
  FaPlus,
  FaEdit,
  FaTrash,
  FaEye,
  FaChartBar,
  FaDatabase,
  FaCogs,
  FaHospitalUser,
  FaProcedures,
  FaLungs,
  FaBrain,
  FaBone,
  FaBurn,
  FaTint,
  FaBaby,
  FaHeart,
  FaEyeDropper,
  FaMicroscope,
  FaXRay,
  FaCapsules,
  FaSyringe,
  FaPills,
  FaFirstAid
} from 'react-icons/fa';
import { GiHospitalCross, GiHeartBeats, GiBrokenHeart, GiHealthNormal } from 'react-icons/gi';

const HospitalNetwork = () => {
  const navigate = useNavigate();
  
  // Hospital Data State
  const [hospitals, setHospitals] = useState([
    {
      id: 1,
      name: "City General Hospital",
      type: "General",
      status: "available",
      address: "123 Medical Center Dr, Downtown",
      coordinates: { lat: 12.9716, lng: 77.5946 },
      contact: "+1 (555) 123-4567",
      emergencyContact: "+1 (555) 911-911",
      website: "www.citygeneral.org",
      distance: 3.2,
      eta: "8 min",
      capacity: {
        totalBeds: 500,
        availableBeds: 45,
        totalICU: 50,
        availableICU: 8,
        totalER: 25,
        availableER: 4,
        totalOR: 12,
        availableOR: 3
      },
      staff: {
        doctors: 85,
        nurses: 210,
        specialists: 32,
        surgeons: 18
      },
      specialties: ["Trauma", "Cardiology", "Neurology", "Orthopedics", "General Surgery"],
      equipment: ["MRI", "CT Scan", "Cath Lab", "ICU Ventilators", "Dialysis"],
      services: ["24/7 Emergency", "Ambulance Service", "Pharmacy", "Lab", "Radiology"],
      waitTime: {
        emergency: "15 min",
        outpatient: "45 min",
        admission: "2 hours"
      },
      rating: 4.7,
      lastUpdated: "2023-10-15T14:30:00"
    },
    {
      id: 2,
      name: "Metro Medical Center",
      type: "Specialty",
      status: "moderate",
      address: "456 Health Avenue, Uptown",
      coordinates: { lat: 12.9784, lng: 77.6408 },
      contact: "+1 (555) 987-6543",
      emergencyContact: "+1 (555) 911-912",
      website: "www.metromedical.org",
      distance: 4.1,
      eta: "12 min",
      capacity: {
        totalBeds: 350,
        availableBeds: 32,
        totalICU: 35,
        availableICU: 5,
        totalER: 20,
        availableER: 3,
        totalOR: 8,
        availableOR: 2
      },
      staff: {
        doctors: 62,
        nurses: 180,
        specialists: 28,
        surgeons: 12
      },
      specialties: ["Pediatrics", "Orthopedics", "Maternity", "Dermatology"],
      equipment: ["MRI", "X-Ray", "Ultrasound", "NICU", "Labor Ward"],
      services: ["Pediatric ER", "Maternity Ward", "Physical Therapy", "Nutrition"],
      waitTime: {
        emergency: "25 min",
        outpatient: "1 hour",
        admission: "3 hours"
      },
      rating: 4.5,
      lastUpdated: "2023-10-15T14:25:00"
    },
    {
      id: 3,
      name: "Unity Specialty Hospital",
      type: "Specialty",
      status: "critical",
      address: "789 Cancer Care Lane, Medical District",
      coordinates: { lat: 13.0827, lng: 80.2707 },
      contact: "+1 (555) 456-7890",
      emergencyContact: "+1 (555) 911-913",
      website: "www.unityspecialty.org",
      distance: 5.5,
      eta: "15 min",
      capacity: {
        totalBeds: 200,
        availableBeds: 12,
        totalICU: 25,
        availableICU: 3,
        totalER: 15,
        availableER: 2,
        totalOR: 6,
        availableOR: 1
      },
      staff: {
        doctors: 45,
        nurses: 120,
        specialists: 35,
        surgeons: 15
      },
      specialties: ["Oncology", "Transplant", "Radiation Therapy", "Palliative Care"],
      equipment: ["Linear Accelerator", "PET-CT", "Bone Marrow Transplant", "Isolation Wards"],
      services: ["Chemotherapy", "Radiation Therapy", "Transplant Unit", "Support Groups"],
      waitTime: {
        emergency: "35 min",
        outpatient: "1.5 hours",
        admission: "4 hours"
      },
      rating: 4.8,
      lastUpdated: "2023-10-15T14:20:00"
    },
    {
      id: 4,
      name: "Sunrise Health Institute",
      type: "General",
      status: "available",
      address: "321 Wellness Blvd, Westend",
      coordinates: { lat: 13.0524, lng: 80.2508 },
      contact: "+1 (555) 234-5678",
      emergencyContact: "+1 (555) 911-914",
      website: "www.sunrisehealth.org",
      distance: 6.8,
      eta: "18 min",
      capacity: {
        totalBeds: 600,
        availableBeds: 68,
        totalICU: 60,
        availableICU: 12,
        totalER: 30,
        availableER: 5,
        totalOR: 15,
        availableOR: 4
      },
      staff: {
        doctors: 95,
        nurses: 250,
        specialists: 40,
        surgeons: 20
      },
      specialties: ["Burns", "Plastic Surgery", "Rehabilitation", "Psychiatry"],
      equipment: ["Burn Unit", "Hyperbaric Chamber", "Rehab Equipment", "Psych Ward"],
      services: ["Burn Care", "Rehabilitation", "Mental Health", "Cosmetic Surgery"],
      waitTime: {
        emergency: "20 min",
        outpatient: "40 min",
        admission: "2.5 hours"
      },
      rating: 4.6,
      lastUpdated: "2023-10-15T14:15:00"
    },
    {
      id: 5,
      name: "Children's Medical Center",
      type: "Pediatric",
      status: "available",
      address: "555 Pediatric Way, Suburbs",
      coordinates: { lat: 12.9352, lng: 77.6245 },
      contact: "+1 (555) 345-6789",
      emergencyContact: "+1 (555) 911-915",
      website: "www.childrensmedical.org",
      distance: 7.2,
      eta: "20 min",
      capacity: {
        totalBeds: 300,
        availableBeds: 42,
        totalICU: 40,
        availableICU: 6,
        totalER: 18,
        availableER: 3,
        totalOR: 10,
        availableOR: 2
      },
      staff: {
        doctors: 55,
        nurses: 160,
        specialists: 25,
        surgeons: 10
      },
      specialties: ["Pediatrics", "NICU", "Pediatric Surgery", "Child Psychiatry"],
      equipment: ["Pediatric ICU", "NICU", "Child-friendly MRI", "Play Therapy"],
      services: ["Pediatric ER", "Vaccination", "Child Development", "Parent Support"],
      waitTime: {
        emergency: "18 min",
        outpatient: "35 min",
        admission: "2 hours"
      },
      rating: 4.9,
      lastUpdated: "2023-10-15T14:10:00"
    },
    {
      id: 6,
      name: "Cardiac Care Hospital",
      type: "Cardiac",
      status: "moderate",
      address: "777 Heart Street, Medical Park",
      coordinates: { lat: 12.9123, lng: 77.6012 },
      contact: "+1 (555) 567-8901",
      emergencyContact: "+1 (555) 911-916",
      website: "www.cardiaccare.org",
      distance: 8.1,
      eta: "22 min",
      capacity: {
        totalBeds: 250,
        availableBeds: 28,
        totalICU: 30,
        availableICU: 4,
        totalER: 15,
        availableER: 2,
        totalOR: 8,
        availableOR: 1
      },
      staff: {
        doctors: 48,
        nurses: 140,
        specialists: 22,
        surgeons: 14
      },
      specialties: ["Cardiology", "Cardiac Surgery", "Interventional", "Rehabilitation"],
      equipment: ["Cath Lab", "Echo Machines", "ECG", "Stress Test", "Holter"],
      services: ["Cardiac ER", "Angioplasty", "Bypass Surgery", "Cardiac Rehab"],
      waitTime: {
        emergency: "30 min",
        outpatient: "1 hour",
        admission: "3.5 hours"
      },
      rating: 4.7,
      lastUpdated: "2023-10-15T14:05:00"
    }
  ]);

  // UI State
  const [selectedHospital, setSelectedHospital] = useState(null);
  const [viewMode, setViewMode] = useState('grid'); // grid, list, map
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('distance');
  const [sortOrder, setSortOrder] = useState('asc');
  const [expandedHospital, setExpandedHospital] = useState(null);
  const [showCapacityChart, setShowCapacityChart] = useState(true);
  const [showSpecialties, setShowSpecialties] = useState(true);
  const [showStats, setShowStats] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Statistics
  const [statistics, setStatistics] = useState({
    totalHospitals: 0,
    availableBeds: 0,
    availableICU: 0,
    averageWaitTime: "0 min",
    totalStaff: 0
  });

  // Calculate statistics
  useEffect(() => {
    const stats = {
      totalHospitals: hospitals.length,
      availableBeds: hospitals.reduce((sum, h) => sum + h.capacity.availableBeds, 0),
      availableICU: hospitals.reduce((sum, h) => sum + h.capacity.availableICU, 0),
      totalStaff: hospitals.reduce((sum, h) => 
        sum + h.staff.doctors + h.staff.nurses + h.staff.specialists + h.staff.surgeons, 0
      ),
      averageWaitTime: "22 min"
    };
    setStatistics(stats);
  }, [hospitals]);

  // Filter and sort hospitals
  const filteredHospitals = hospitals
    .filter(hospital => {
      if (filterStatus !== 'all' && hospital.status !== filterStatus) return false;
      if (filterType !== 'all' && hospital.type !== filterType) return false;
      if (searchQuery && !hospital.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
          !hospital.address.toLowerCase().includes(searchQuery.toLowerCase()) &&
          !hospital.specialties.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()))) {
        return false;
      }
      return true;
    })
    .sort((a, b) => {
      let aValue, bValue;
      
      switch(sortBy) {
        case 'name':
          aValue = a.name;
          bValue = b.name;
          break;
        case 'distance':
          aValue = a.distance;
          bValue = b.distance;
          break;
        case 'rating':
          aValue = a.rating;
          bValue = b.rating;
          break;
        case 'availableBeds':
          aValue = a.capacity.availableBeds;
          bValue = b.capacity.availableBeds;
          break;
        default:
          aValue = a.distance;
          bValue = b.distance;
      }
      
      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

  // Format time
  const formatTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  // Get status color
  const getStatusColor = (status) => {
    switch(status) {
      case 'available': return 'success';
      case 'moderate': return 'warning';
      case 'critical': return 'danger';
      default: return 'info';
    }
  };

  // Get status icon
  const getStatusIcon = (status) => {
    switch(status) {
      case 'available': return <FaHospital className="text-green-500" />;
      case 'moderate': return <FaHospital className="text-yellow-500" />;
      case 'critical': return <FaHospital className="text-red-500" />;
      default: return <FaHospital />;
    }
  };

  // Get type icon
  const getTypeIcon = (type) => {
    switch(type) {
      case 'General': return <GiHospitalCross className="text-blue-500" />;
      case 'Specialty': return <FaStethoscope className="text-purple-500" />;
      case 'Pediatric': return <FaBaby className="text-pink-500" />;
      case 'Cardiac': return <FaHeart className="text-red-500" />;
      default: return <FaHospital />;
    }
  };

  // Handle hospital selection
  const handleHospitalSelect = (hospital) => {
    setSelectedHospital(hospital);
  };

  // Handle refresh
  const handleRefresh = () => {
    setIsRefreshing(true);
    // Simulate API call
    setTimeout(() => {
      setIsRefreshing(false);
      // Update some data randomly
      setHospitals(prev => prev.map(h => ({
        ...h,
        capacity: {
          ...h.capacity,
          availableBeds: Math.max(0, h.capacity.availableBeds + Math.floor(Math.random() * 3) - 1),
          availableICU: Math.max(0, h.capacity.availableICU + Math.floor(Math.random() * 2) - 1)
        },
        lastUpdated: new Date().toISOString()
      })));
    }, 1000);
  };

  // Handle ambulance dispatch to hospital
  const handleDispatchAmbulance = (hospitalId) => {
    const hospital = hospitals.find(h => h.id === hospitalId);
    alert(`Ambulance dispatched to ${hospital.name}. ETA: ${hospital.eta}`);
    // In real app, this would trigger an API call
  };

  // Toggle hospital details
  const toggleHospitalDetails = (hospitalId) => {
    setExpandedHospital(expandedHospital === hospitalId ? null : hospitalId);
  };

  // Calculate capacity percentage
  const calculateCapacityPercentage = (available, total) => {
    return Math.round((available / total) * 100);
  };

  return (
    <div className="hospital-network">
      {/* Header */}
      <header className="hospital-header">
        <div className="header-left">
          <h1>
            <GiHospitalCross className="header-icon" />
            Hospital Network
          </h1>
          <div className="breadcrumb">
            Dashboard / Hospital Network ({hospitals.length} Hospitals)
          </div>
        </div>
        
        <div className="header-right">
          <div className="header-controls">
            <button 
              className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => setViewMode('grid')}
            >
              Grid
            </button>
            <button 
              className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
              onClick={() => setViewMode('list')}
            >
              List
            </button>
            <button 
              className={`view-btn ${viewMode === 'map' ? 'active' : ''}`}
              onClick={() => setViewMode('map')}
            >
              Map
            </button>
            
            <button 
              className="refresh-btn"
              onClick={handleRefresh}
              disabled={isRefreshing}
            >
              <FaSync className={isRefreshing ? 'spinning' : ''} />
              {isRefreshing ? 'Refreshing...' : 'Refresh'}
            </button>
            
            <button className="back-btn" onClick={() => navigate('/dashboard')}>
              ← Back to Dashboard
            </button>
          </div>
        </div>
      </header>

      {/* Statistics Overview */}
      <section className="stats-overview">
        <div className="stat-card">
          <div className="stat-icon">
            <FaHospital />
          </div>
          <div className="stat-content">
            <h3>Total Hospitals</h3>
            <div className="stat-value">{statistics.totalHospitals}</div>
            <div className="stat-detail">
              <span className="detail-high">{hospitals.filter(h => h.status === 'available').length} Available</span>
              <span className="trend up">+2 this month</span>
            </div>
          </div>
        </div>
        
        <div className="stat-card beds">
          <div className="stat-icon">
            <FaBed />
          </div>
          <div className="stat-content">
            <h3>Available Beds</h3>
            <div className="stat-value">{statistics.availableBeds}</div>
            <div className="stat-detail">
              <span className="detail-high">{statistics.availableICU} ICU Beds</span>
              <span className="trend down">-12 today</span>
            </div>
          </div>
        </div>
        
        <div className="stat-card staff">
          <div className="stat-icon">
            <FaUsers />
          </div>
          <div className="stat-content">
            <h3>Medical Staff</h3>
            <div className="stat-value">{statistics.totalStaff}</div>
            <div className="stat-detail">
              <span className="detail-high">Doctors: {hospitals.reduce((sum, h) => sum + h.staff.doctors, 0)}</span>
              <span className="trend stable">Adequate</span>
            </div>
          </div>
        </div>
        
        <div className="stat-card wait">
          <div className="stat-icon">
            <FaClock />
          </div>
          <div className="stat-content">
            <h3>Avg. Wait Time</h3>
            <div className="stat-value">{statistics.averageWaitTime}</div>
            <div className="stat-detail">
              <span className="detail-high">Emergency: 22min</span>
              <span className="trend up">+5min</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="hospital-main">
        {/* Left Panel - Filters & Controls */}
        <div className="left-panel">
          <div className="filter-panel">
            <h3><FaFilter /> Filters & Controls</h3>
            
            <div className="search-box">
              <FaSearch />
              <input 
                type="text" 
                placeholder="Search hospitals, specialties..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <div className="filter-group">
              <h4>Hospital Status</h4>
              <div className="filter-options">
                <button 
                  className={`filter-btn ${filterStatus === 'all' ? 'active' : ''}`}
                  onClick={() => setFilterStatus('all')}
                >
                  All
                </button>
                <button 
                  className={`filter-btn status-available ${filterStatus === 'available' ? 'active' : ''}`}
                  onClick={() => setFilterStatus('available')}
                >
                  Available
                </button>
                <button 
                  className={`filter-btn status-moderate ${filterStatus === 'moderate' ? 'active' : ''}`}
                  onClick={() => setFilterStatus('moderate')}
                >
                  Moderate
                </button>
                <button 
                  className={`filter-btn status-critical ${filterStatus === 'critical' ? 'active' : ''}`}
                  onClick={() => setFilterStatus('critical')}
                >
                  Critical
                </button>
              </div>
            </div>
            
            <div className="filter-group">
              <h4>Hospital Type</h4>
              <div className="filter-options">
                <button 
                  className={`filter-btn ${filterType === 'all' ? 'active' : ''}`}
                  onClick={() => setFilterType('all')}
                >
                  All
                </button>
                <button 
                  className={`filter-btn ${filterType === 'General' ? 'active' : ''}`}
                  onClick={() => setFilterType('General')}
                >
                  General
                </button>
                <button 
                  className={`filter-btn ${filterType === 'Specialty' ? 'active' : ''}`}
                  onClick={() => setFilterType('Specialty')}
                >
                  Specialty
                </button>
                <button 
                  className={`filter-btn ${filterType === 'Pediatric' ? 'active' : ''}`}
                  onClick={() => setFilterType('Pediatric')}
                >
                  Pediatric
                </button>
              </div>
            </div>
            
            <div className="filter-group">
              <h4>Sort By</h4>
              <div className="sort-controls">
                <select 
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="sort-select"
                >
                  <option value="distance">Distance</option>
                  <option value="name">Name</option>
                  <option value="rating">Rating</option>
                  <option value="availableBeds">Available Beds</option>
                </select>
                <button 
                  className="sort-order-btn"
                  onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                >
                  <FaSort />
                  {sortOrder === 'asc' ? 'Asc' : 'Desc'}
                </button>
              </div>
            </div>
            
            <div className="filter-group">
              <h4>Specialties</h4>
              <div className="specialties-list">
                {['Trauma', 'Cardiology', 'Neurology', 'Orthopedics', 'Pediatrics', 'Oncology', 'Burns', 'Maternity'].map(specialty => (
                  <span key={specialty} className="specialty-tag">
                    {specialty}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="quick-actions">
            <h3><FaCogs /> Quick Actions</h3>
            <button className="action-btn primary">
              <FaPlus /> Add New Hospital
            </button>
            <button className="action-btn">
              <FaChartBar /> Generate Report
            </button>
            <button className="action-btn">
              <FaPrint /> Print List
            </button>
            <button className="action-btn">
              <FaDownload /> Export Data
            </button>
          </div>
        </div>

        {/* Right Panel - Hospital List/Grid */}
        <div className="right-panel">
          {viewMode === 'grid' ? (
            <div className="hospitals-grid">
              {filteredHospitals.map(hospital => (
                <div 
                  key={hospital.id} 
                  className={`hospital-card status-${hospital.status}`}
                  onClick={() => handleHospitalSelect(hospital)}
                >
                  <div className="hospital-header">
                    <div className="hospital-info">
                      <h3>{hospital.name}</h3>
                      <div className="hospital-type">
                        {getTypeIcon(hospital.type)}
                        <span>{hospital.type}</span>
                      </div>
                    </div>
                    <div className="hospital-status">
                      {getStatusIcon(hospital.status)}
                      <span className={`status-text ${getStatusColor(hospital.status)}`}>
                        {hospital.status.charAt(0).toUpperCase() + hospital.status.slice(1)}
                      </span>
                    </div>
                  </div>
                  
                  <div className="hospital-body">
                    <div className="hospital-location">
                      <FaMapMarkerAlt />
                      <span>{hospital.address}</span>
                    </div>
                    
                    <div className="hospital-metrics">
                      <div className="metric">
                        <div className="metric-label">Distance</div>
                        <div className="metric-value">{hospital.distance} km</div>
                      </div>
                      <div className="metric">
                        <div className="metric-label">ETA</div>
                        <div className="metric-value">{hospital.eta}</div>
                      </div>
                      <div className="metric">
                        <div className="metric-label">Rating</div>
                        <div className="metric-value">{hospital.rating}/5</div>
                      </div>
                    </div>
                    
                    <div className="capacity-bars">
                      <div className="capacity-bar">
                        <div className="bar-label">General Beds</div>
                        <div className="bar-container">
                          <div 
                            className={`bar-fill ${calculateCapacityPercentage(hospital.capacity.availableBeds, hospital.capacity.totalBeds) > 20 ? 'good' : 'critical'}`}
                            style={{ width: `${calculateCapacityPercentage(hospital.capacity.availableBeds, hospital.capacity.totalBeds)}%` }}
                          ></div>
                        </div>
                        <div className="bar-value">
                          {hospital.capacity.availableBeds}/{hospital.capacity.totalBeds}
                        </div>
                      </div>
                      <div className="capacity-bar">
                        <div className="bar-label">ICU Beds</div>
                        <div className="bar-container">
                          <div 
                            className={`bar-fill icu ${calculateCapacityPercentage(hospital.capacity.availableICU, hospital.capacity.totalICU) > 20 ? 'good' : 'critical'}`}
                            style={{ width: `${calculateCapacityPercentage(hospital.capacity.availableICU, hospital.capacity.totalICU)}%` }}
                          ></div>
                        </div>
                        <div className="bar-value">
                          {hospital.capacity.availableICU}/{hospital.capacity.totalICU}
                        </div>
                      </div>
                    </div>
                    
                    <div className="hospital-specialties">
                      {hospital.specialties.slice(0, 3).map((specialty, index) => (
                        <span key={index} className="specialty-tag small">
                          {specialty}
                        </span>
                      ))}
                      {hospital.specialties.length > 3 && (
                        <span className="specialty-tag small more">
                          +{hospital.specialties.length - 3}
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <div className="hospital-footer">
                    <div className="hospital-actions">
                      <button 
                        className="action-btn small"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDispatchAmbulance(hospital.id);
                        }}
                      >
                        <FaAmbulance /> Dispatch
                      </button>
                      <button 
                        className="action-btn small"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleHospitalDetails(hospital.id);
                        }}
                      >
                        <FaEye /> Details
                      </button>
                      <button className="action-btn small">
                        <FaPhone /> Call
                      </button>
                    </div>
                    <div className="last-updated">
                      Updated: {formatTime(hospital.lastUpdated)}
                    </div>
                  </div>
                  
                  {/* Expanded Details */}
                  {expandedHospital === hospital.id && (
                    <div className="hospital-expanded">
                      <div className="expanded-section">
                        <h4>Capacity Details</h4>
                        <div className="capacity-details">
                          <div className="detail-item">
                            <span className="label">Emergency Room:</span>
                            <span className="value">
                              {hospital.capacity.availableER}/{hospital.capacity.totalER} Available
                            </span>
                          </div>
                          <div className="detail-item">
                            <span className="label">Operating Rooms:</span>
                            <span className="value">
                              {hospital.capacity.availableOR}/{hospital.capacity.totalOR} Available
                            </span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="expanded-section">
                        <h4>Staff Details</h4>
                        <div className="staff-details">
                          <div className="staff-item">
                            <FaUserMd />
                            <span>{hospital.staff.doctors} Doctors</span>
                          </div>
                          <div className="staff-item">
                            <FaHospitalUser />
                            <span>{hospital.staff.nurses} Nurses</span>
                          </div>
                          <div className="staff-item">
                            <FaStethoscope />
                            <span>{hospital.staff.specialists} Specialists</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="expanded-section">
                        <h4>Wait Times</h4>
                        <div className="wait-times">
                          <div className="wait-item">
                            <span className="label">Emergency:</span>
                            <span className="value">{hospital.waitTime.emergency}</span>
                          </div>
                          <div className="wait-item">
                            <span className="label">Outpatient:</span>
                            <span className="value">{hospital.waitTime.outpatient}</span>
                          </div>
                          <div className="wait-item">
                            <span className="label">Admission:</span>
                            <span className="value">{hospital.waitTime.admission}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="expanded-section">
                        <h4>Contact Information</h4>
                        <div className="contact-info">
                          <div className="contact-item">
                            <FaPhone />
                            <span>{hospital.contact}</span>
                          </div>
                          <div className="contact-item">
                            <FaExclamationTriangle />
                            <span>Emergency: {hospital.emergencyContact}</span>
                          </div>
                          <div className="contact-item">
                            <FaHospital />
                            <span>{hospital.website}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="hospitals-list">
              <table className="hospitals-table">
                <thead>
                  <tr>
                    <th>Hospital</th>
                    <th>Type</th>
                    <th>Status</th>
                    <th>Distance</th>
                    <th>Available Beds</th>
                    <th>Available ICU</th>
                    <th>Wait Time</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredHospitals.map(hospital => (
                    <tr key={hospital.id} className={`status-${hospital.status}`}>
                      <td>
                        <div className="hospital-cell">
                          <div className="hospital-name">{hospital.name}</div>
                          <div className="hospital-address">{hospital.address}</div>
                        </div>
                      </td>
                      <td>
                        <div className="type-cell">
                          {getTypeIcon(hospital.type)}
                          <span>{hospital.type}</span>
                        </div>
                      </td>
                      <td>
                        <div className={`status-cell ${getStatusColor(hospital.status)}`}>
                          {hospital.status.charAt(0).toUpperCase() + hospital.status.slice(1)}
                        </div>
                      </td>
                      <td>{hospital.distance} km</td>
                      <td>
                        <div className="capacity-cell">
                          <span className="capacity-value">
                            {hospital.capacity.availableBeds}/{hospital.capacity.totalBeds}
                          </span>
                          <div className="capacity-bar-small">
                            <div 
                              className={`bar-fill ${calculateCapacityPercentage(hospital.capacity.availableBeds, hospital.capacity.totalBeds) > 20 ? 'good' : 'critical'}`}
                              style={{ width: `${calculateCapacityPercentage(hospital.capacity.availableBeds, hospital.capacity.totalBeds)}%` }}
                            ></div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="capacity-cell">
                          <span className="capacity-value">
                            {hospital.capacity.availableICU}/{hospital.capacity.totalICU}
                          </span>
                          <div className="capacity-bar-small">
                            <div 
                              className={`bar-fill icu ${calculateCapacityPercentage(hospital.capacity.availableICU, hospital.capacity.totalICU) > 20 ? 'good' : 'critical'}`}
                              style={{ width: `${calculateCapacityPercentage(hospital.capacity.availableICU, hospital.capacity.totalICU)}%` }}
                            ></div>
                          </div>
                        </div>
                      </td>
                      <td>{hospital.waitTime.emergency}</td>
                      <td>
                        <div className="action-cells">
                          <button 
                            className="action-btn-icon"
                            onClick={() => handleDispatchAmbulance(hospital.id)}
                            title="Dispatch Ambulance"
                          >
                            <FaAmbulance />
                          </button>
                          <button 
                            className="action-btn-icon"
                            onClick={() => toggleHospitalDetails(hospital.id)}
                            title="View Details"
                          >
                            <FaEye />
                          </button>
                          <button 
                            className="action-btn-icon"
                            onClick={() => window.open(`tel:${hospital.contact}`)}
                            title="Call Hospital"
                          >
                            <FaPhone />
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

      {/* Selected Hospital Details (Bottom Panel) */}
      {selectedHospital && (
        <div className="selected-hospital-panel">
          <div className="panel-header">
            <h3>
              <FaHospital /> {selectedHospital.name} - Details
            </h3>
            <div className="panel-controls">
              <button onClick={() => setShowCapacityChart(!showCapacityChart)}>
                {showCapacityChart ? <FaCompress /> : <FaExpand />}
              </button>
              <button onClick={() => setSelectedHospital(null)}>×</button>
            </div>
          </div>
          
          <div className="panel-content">
            <div className="hospital-overview">
              <div className="overview-section">
                <h4>Hospital Information</h4>
                <div className="info-grid">
                  <div className="info-item">
                    <span className="label">Type:</span>
                    <span className="value">{selectedHospital.type}</span>
                  </div>
                  <div className="info-item">
                    <span className="label">Address:</span>
                    <span className="value">{selectedHospital.address}</span>
                  </div>
                  <div className="info-item">
                    <span className="label">Distance:</span>
                    <span className="value">{selectedHospital.distance} km</span>
                  </div>
                  <div className="info-item">
                    <span className="label">ETA:</span>
                    <span className="value">{selectedHospital.eta}</span>
                  </div>
                  <div className="info-item">
                    <span className="label">Rating:</span>
                    <span className="value">{selectedHospital.rating}/5</span>
                  </div>
                  <div className="info-item">
                    <span className="label">Website:</span>
                    <span className="value">
                      <a href={`http://${selectedHospital.website}`} target="_blank" rel="noopener noreferrer">
                        {selectedHospital.website}
                      </a>
                    </span>
                  </div>
                </div>
              </div>
              
              {showCapacityChart && (
                <div className="overview-section">
                  <h4>Capacity Overview</h4>
                  <div className="capacity-chart">
                    <div className="chart-item">
                      <div className="chart-label">General Beds</div>
                      <div className="chart-bar">
                        <div 
                          className={`chart-fill ${calculateCapacityPercentage(selectedHospital.capacity.availableBeds, selectedHospital.capacity.totalBeds) > 20 ? 'good' : 'critical'}`}
                          style={{ width: `${calculateCapacityPercentage(selectedHospital.capacity.availableBeds, selectedHospital.capacity.totalBeds)}%` }}
                        ></div>
                      </div>
                      <div className="chart-value">
                        {selectedHospital.capacity.availableBeds}/{selectedHospital.capacity.totalBeds}
                      </div>
                    </div>
                    <div className="chart-item">
                      <div className="chart-label">ICU Beds</div>
                      <div className="chart-bar">
                        <div 
                          className={`chart-fill icu ${calculateCapacityPercentage(selectedHospital.capacity.availableICU, selectedHospital.capacity.totalICU) > 20 ? 'good' : 'critical'}`}
                          style={{ width: `${calculateCapacityPercentage(selectedHospital.capacity.availableICU, selectedHospital.capacity.totalICU)}%` }}
                        ></div>
                      </div>
                      <div className="chart-value">
                        {selectedHospital.capacity.availableICU}/{selectedHospital.capacity.totalICU}
                      </div>
                    </div>
                    <div className="chart-item">
                      <div className="chart-label">Emergency Room</div>
                      <div className="chart-bar">
                        <div 
                          className={`chart-fill er ${calculateCapacityPercentage(selectedHospital.capacity.availableER, selectedHospital.capacity.totalER) > 20 ? 'good' : 'critical'}`}
                          style={{ width: `${calculateCapacityPercentage(selectedHospital.capacity.availableER, selectedHospital.capacity.totalER)}%` }}
                        ></div>
                      </div>
                      <div className="chart-value">
                        {selectedHospital.capacity.availableER}/{selectedHospital.capacity.totalER}
                      </div>
                    </div>
                  </div>
                </div>
              )}
              
              {showSpecialties && (
                <div className="overview-section">
                  <h4>Specialties & Services</h4>
                  <div className="specialties-grid">
                    {selectedHospital.specialties.map((specialty, index) => (
                      <div key={index} className="specialty-item">
                        {specialty === 'Trauma' && <FaFirstAid />}
                        {specialty === 'Cardiology' && <FaHeart />}
                        {specialty === 'Neurology' && <FaBrain />}
                        {specialty === 'Orthopedics' && <FaBone />}
                        {specialty === 'Pediatrics' && <FaBaby />}
                        {specialty === 'Oncology' && <FaCapsules />}
                        {specialty === 'Burns' && <FaBurn />}
                        {specialty === 'Maternity' && <FaHospitalUser />}
                        {!['Trauma', 'Cardiology', 'Neurology', 'Orthopedics', 'Pediatrics', 'Oncology', 'Burns', 'Maternity'].includes(specialty) && <FaStethoscope />}
                        <span>{specialty}</span>
                      </div>
                    ))}
                  </div>
                  <div className="services-list">
                    <h5>Available Services:</h5>
                    <div className="services-grid">
                      {selectedHospital.services.map((service, index) => (
                        <span key={index} className="service-tag">{service}</span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
              
              {showStats && (
                <div className="overview-section">
                  <h4>Staff Statistics</h4>
                  <div className="staff-stats">
                    <div className="stat-item">
                      <div className="stat-icon">
                        <FaUserMd />
                      </div>
                      <div className="stat-details">
                        <div className="stat-value">{selectedHospital.staff.doctors}</div>
                        <div className="stat-label">Doctors</div>
                      </div>
                    </div>
                    <div className="stat-item">
                      <div className="stat-icon">
                        <FaHospitalUser />
                      </div>
                      <div className="stat-details">
                        <div className="stat-value">{selectedHospital.staff.nurses}</div>
                        <div className="stat-label">Nurses</div>
                      </div>
                    </div>
                    <div className="stat-item">
                      <div className="stat-icon">
                        <FaStethoscope />
                      </div>
                      <div className="stat-details">
                        <div className="stat-value">{selectedHospital.staff.specialists}</div>
                        <div className="stat-label">Specialists</div>
                      </div>
                    </div>
                    <div className="stat-item">
                      <div className="stat-icon">
                        <FaProcedures />
                      </div>
                      <div className="stat-details">
                        <div className="stat-value">{selectedHospital.staff.surgeons}</div>
                        <div className="stat-label">Surgeons</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            <div className="hospital-actions-panel">
              <div className="action-group">
                <h4>Quick Actions</h4>
                <button className="action-btn primary">
                  <FaAmbulance /> Dispatch Emergency Ambulance
                </button>
                <button className="action-btn">
                  <FaPhone /> Contact Hospital
                </button>
                <button className="action-btn">
                  <FaRoute /> Get Directions
                </button>
                <button className="action-btn">
                  <FaCalendarAlt /> Schedule Transfer
                </button>
              </div>
              
              <div className="action-group">
                <h4>Emergency Contacts</h4>
                <div className="contact-list">
                  <div className="contact-item">
                    <FaPhone />
                    <div className="contact-details">
                      <div className="contact-type">Main Line</div>
                      <div className="contact-number">{selectedHospital.contact}</div>
                    </div>
                  </div>
                  <div className="contact-item">
                    <FaExclamationTriangle />
                    <div className="contact-details">
                      <div className="contact-type">Emergency Line</div>
                      <div className="contact-number">{selectedHospital.emergencyContact}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HospitalNetwork;