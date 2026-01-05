// src/components/dispatch/DispatchCenter.jsx
import React, { useState, useEffect, useRef } from 'react';
import { 
  FaAmbulance, 
  FaHospital, 
  FaUserMd, 
  FaPhoneAlt, 
  FaMapMarkerAlt,
  FaClock,
  FaExclamationTriangle,
  FaSearch,
  FaFilter,
  FaSort,
  FaPlay,
  FaPause,
  FaVolumeUp,
  FaVolumeMute,
  FaHeadset,
  FaMicrophone,
  FaPhoneSlash,
  FaRoute,
  FaExpand,
  FaCompress,
  FaLayerGroup,
  FaEye,
  FaEyeSlash,
  FaHistory,
  FaDownload,
  FaPrint,
  FaShare,
  FaCommentAlt,
  FaPaperclip,
  FaVideo,
  FaLocationArrow,
  FaCrosshairs,
  FaPlus,
  FaMinus,
  FaSync,
  FaCog,
  FaBell,
  FaUserCircle,
  FaChartLine,
  FaDatabase,
  FaMapPin,
  FaCar,
  FaHospitalUser,
  FaStethoscope,
  FaHeartbeat,
  FaBurn,
  FaSkull,
  FaBandAid,
  FaProcedures,
  FaTint,
  FaLungs,
  FaBrain,
  FaWalking,
  FaWheelchair
} from 'react-icons/fa';
import { GiHospitalCross, GiHeartBeats, GiBrokenHeart } from 'react-icons/gi';
import './DispatchCenter.css';

const DispatchCenter = () => {
  // Main state
  const [calls, setCalls] = useState([
    {
      id: 'CALL-2023-001',
      priority: 'critical',
      status: 'pending',
      type: 'cardiac_arrest',
      caller: 'John Smith',
      phone: '+1 (555) 123-4567',
      location: '123 Main St, Downtown',
      coordinates: { lat: 40.7128, lng: -74.0060 },
      reportedAt: '2023-10-15T14:30:00',
      description: '65-year-old male, chest pain, difficulty breathing',
      symptoms: ['Chest pain', 'Shortness of breath', 'Sweating'],
      age: 65,
      gender: 'male',
      notes: 'Patient has history of heart disease',
      unitsAssigned: [],
      hospital: null,
      eta: 8,
      updatedAt: '2023-10-15T14:35:00'
    },
    {
      id: 'CALL-2023-002',
      priority: 'high',
      status: 'dispatched',
      type: 'trauma',
      caller: 'Sarah Johnson',
      phone: '+1 (555) 987-6543',
      location: '456 Oak Ave, Uptown',
      coordinates: { lat: 40.7580, lng: -73.9855 },
      reportedAt: '2023-10-15T14:25:00',
      description: 'Multi-vehicle collision, 3 injured',
      symptoms: ['Bleeding', 'Fractures', 'Shock'],
      age: null,
      gender: 'multiple',
      notes: '2 cars involved, police on scene',
      unitsAssigned: ['AMB-101', 'AMB-104'],
      hospital: 'City General Hospital',
      eta: 12,
      updatedAt: '2023-10-15T14:28:00'
    },
    {
      id: 'CALL-2023-003',
      priority: 'medium',
      status: 'enroute',
      type: 'respiratory',
      caller: 'Michael Chen',
      phone: '+1 (555) 456-7890',
      location: '789 Pine Rd, Eastside',
      coordinates: { lat: 40.7282, lng: -73.7949 },
      reportedAt: '2023-10-15T14:20:00',
      description: 'Child with severe asthma attack',
      symptoms: ['Wheezing', 'Cyanosis', 'Rapid breathing'],
      age: 8,
      gender: 'female',
      notes: 'Has inhaler but not helping',
      unitsAssigned: ['AMB-102'],
      hospital: 'Children\'s Medical Center',
      eta: 6,
      updatedAt: '2023-10-15T14:22:00'
    },
    {
      id: 'CALL-2023-004',
      priority: 'low',
      status: 'at_hospital',
      type: 'minor_injury',
      caller: 'Robert Wilson',
      phone: '+1 (555) 234-5678',
      location: '321 Elm St, Westend',
      coordinates: { lat: 40.7505, lng: -73.9934 },
      reportedAt: '2023-10-15T14:15:00',
      description: 'Fall from ladder, possible fracture',
      symptoms: ['Pain', 'Swelling', 'Limited mobility'],
      age: 42,
      gender: 'male',
      notes: 'Construction worker, fell 10 feet',
      unitsAssigned: ['AMB-103'],
      hospital: 'Metro Medical Center',
      eta: 0,
      updatedAt: '2023-10-15T14:40:00'
    },
    {
      id: 'CALL-2023-005',
      priority: 'critical',
      status: 'pending',
      type: 'stroke',
      caller: 'Emergency Services',
      phone: '911',
      location: '555 Broadway, Theater District',
      coordinates: { lat: 40.7571, lng: -73.9859 },
      reportedAt: '2023-10-15T14:10:00',
      description: 'Possible stroke, facial droop observed',
      symptoms: ['Facial droop', 'Slurred speech', 'Arm weakness'],
      age: 58,
      gender: 'female',
      notes: 'Last known well 30 minutes ago',
      unitsAssigned: [],
      hospital: null,
      eta: 10,
      updatedAt: '2023-10-15T14:12:00'
    }
  ]);

  // Available units
  const [units, setUnits] = useState([
    { id: 'AMB-101', type: 'ALS', status: 'available', crew: 2, location: 'Station 1', equipment: ['AED', 'Oxygen', 'Monitor'], eta: 3 },
    { id: 'AMB-102', type: 'BLS', status: 'enroute', crew: 2, location: 'Eastside', equipment: ['Basic', 'Oxygen'], eta: 6 },
    { id: 'AMB-103', type: 'ALS', status: 'at_hospital', crew: 3, location: 'Metro Medical', equipment: ['AED', 'Monitor', 'Drugs'], eta: 0 },
    { id: 'AMB-104', type: 'SCTU', status: 'on_call', crew: 4, location: 'Uptown', equipment: ['ICU', 'Ventilator'], eta: 5 },
    { id: 'AMB-105', type: 'BLS', status: 'available', crew: 2, location: 'Station 2', equipment: ['Basic', 'Oxygen'], eta: 4 },
    { id: 'AMB-106', type: 'ALS', status: 'maintenance', crew: 0, location: 'Depot', equipment: [], eta: null },
    { id: 'AMB-107', type: 'HEMS', status: 'available', crew: 3, location: 'Helipad A', equipment: ['Air', 'Advanced'], eta: 2 },
    { id: 'AMB-108', type: 'BLS', status: 'returning', crew: 2, location: 'Northside', equipment: ['Basic'], eta: 15 }
  ]);

  // Hospitals
  const [hospitals, setHospitals] = useState([
    { id: 1, name: 'City General Hospital', beds: { total: 500, available: 45 }, icu: { total: 50, available: 8 }, specialties: ['Trauma', 'Cardiology', 'Stroke'], eta: 8, status: 'available' },
    { id: 2, name: 'Metro Medical Center', beds: { total: 350, available: 32 }, icu: { total: 35, available: 5 }, specialties: ['Pediatrics', 'Orthopedics'], eta: 12, status: 'moderate' },
    { id: 3, name: 'Children\'s Medical Center', beds: { total: 200, available: 25 }, icu: { total: 25, available: 3 }, specialties: ['Pediatrics', 'NICU'], eta: 15, status: 'available' },
    { id: 4, name: 'University Hospital', beds: { total: 600, available: 68 }, icu: { total: 60, available: 12 }, specialties: ['Trauma', 'Burns', 'Transplant'], eta: 20, status: 'available' }
  ]);

  // UI State
  const [activeCall, setActiveCall] = useState(null);
  const [selectedCalls, setSelectedCalls] = useState([]);
  const [viewMode, setViewMode] = useState('grid'); // grid, timeline, map
  const [filterPriority, setFilterPriority] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('reportedAt');
  const [sortOrder, setSortOrder] = useState('desc');
  const [isSimulationActive, setIsSimulationActive] = useState(false);
  const [audioAlerts, setAudioAlerts] = useState(true);
  const [isCallActive, setIsCallActive] = useState(false);
  const [callTimer, setCallTimer] = useState(0);
  const [isMinimized, setIsMinimized] = useState(false);
  const [mapZoom, setMapZoom] = useState(12);
  const [showUnitsPanel, setShowUnitsPanel] = useState(true);
  const [showHospitalsPanel, setShowHospitalsPanel] = useState(true);
  const [showCallDetails, setShowCallDetails] = useState(true);
  const [showStatistics, setShowStatistics] = useState(true);

  // Refs
  const audioRef = useRef(null);
  const timerRef = useRef(null);
  const simulationRef = useRef(null);

  // Initialize audio for alerts
  useEffect(() => {
    audioRef.current = new Audio('/path/to/alert-sound.mp3');
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  // Handle call timer
  useEffect(() => {
    if (isCallActive) {
      timerRef.current = setInterval(() => {
        setCallTimer(prev => prev + 1);
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }

    return () => clearInterval(timerRef.current);
  }, [isCallActive]);

  // Simulation effect
  useEffect(() => {
    if (isSimulationActive) {
      simulationRef.current = setInterval(() => {
        // Simulate new call
        const callTypes = [
          'cardiac_arrest', 'trauma', 'respiratory', 'stroke', 'minor_injury',
          'burns', 'poisoning', 'seizure', 'diabetic', 'psychiatric'
        ];
        const priorities = ['critical', 'high', 'medium', 'low'];
        const locations = [
          'Downtown', 'Uptown', 'Eastside', 'Westend', 'Northside',
          'Southside', 'Midtown', 'Financial District', 'Residential Area'
        ];
        const callers = [
          'John Doe', 'Jane Smith', 'Police Dispatch', 'Bystander',
          'Family Member', 'Security Guard', 'Paramedic'
        ];

        const newCall = {
          id: `CALL-2023-${String(calls.length + 1).padStart(3, '0')}`,
          priority: priorities[Math.floor(Math.random() * priorities.length)],
          status: 'pending',
          type: callTypes[Math.floor(Math.random() * callTypes.length)],
          caller: callers[Math.floor(Math.random() * callers.length)],
          phone: `+1 (555) ${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`,
          location: `${Math.floor(Math.random() * 9999) + 1} ${locations[Math.floor(Math.random() * locations.length)]} St`,
          coordinates: {
            lat: 40.7 + Math.random() * 0.1,
            lng: -74.0 + Math.random() * 0.1
          },
          reportedAt: new Date().toISOString(),
          description: 'Simulated emergency call',
          symptoms: ['Simulated symptoms'],
          age: Math.floor(Math.random() * 80) + 1,
          gender: Math.random() > 0.5 ? 'male' : 'female',
          notes: 'Simulation call',
          unitsAssigned: [],
          hospital: null,
          eta: Math.floor(Math.random() * 20) + 5,
          updatedAt: new Date().toISOString()
        };

        setCalls(prev => [newCall, ...prev]);
        
        // Play alert sound if enabled
        if (audioAlerts && newCall.priority === 'critical') {
          playAlertSound();
        }

        // Auto-dispatch some calls
        if (Math.random() > 0.7) {
          setTimeout(() => {
            handleDispatch(newCall.id, 'AMB-105');
          }, 3000);
        }
      }, 10000); // Every 10 seconds
    } else {
      clearInterval(simulationRef.current);
    }

    return () => clearInterval(simulationRef.current);
  }, [isSimulationActive, audioAlerts, calls.length]);

  // Play alert sound
  const playAlertSound = () => {
    if (audioRef.current && audioAlerts) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(e => console.log('Audio play failed:', e));
    }
  };

  // Format time
  const formatTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatDuration = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Get priority icon
  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'critical': return <FaExclamationTriangle className="text-red-500" />;
      case 'high': return <FaExclamationTriangle className="text-orange-500" />;
      case 'medium': return <FaExclamationTriangle className="text-yellow-500" />;
      case 'low': return <FaExclamationTriangle className="text-blue-500" />;
      default: return <FaExclamationTriangle />;
    }
  };

  // Get type icon
  const getTypeIcon = (type) => {
    switch (type) {
      case 'cardiac_arrest': return <GiHeartBeats className="text-red-500" />;
      case 'trauma': return <FaCar className="text-orange-500" />;
      case 'respiratory': return <FaLungs className="text-purple-500" />;
      case 'stroke': return <FaBrain className="text-red-500" />;
      case 'burns': return <FaBurn className="text-orange-500" />;
      case 'poisoning': return <FaSkull className="text-purple-500" />;
      case 'seizure': return <FaProcedures className="text-blue-500" />;
      case 'diabetic': return <FaHeartbeat className="text-green-500" />;
      case 'minor_injury': return <FaBandAid className="text-yellow-500" />;
      default: return <FaStethoscope />;
    }
  };

  // Get type label
  const getTypeLabel = (type) => {
    const labels = {
      cardiac_arrest: 'Cardiac Arrest',
      trauma: 'Trauma',
      respiratory: 'Respiratory',
      stroke: 'Stroke',
      burns: 'Burns',
      poisoning: 'Poisoning',
      seizure: 'Seizure',
      diabetic: 'Diabetic Emergency',
      minor_injury: 'Minor Injury',
      psychiatric: 'Psychiatric'
    };
    return labels[type] || type;
  };

  // Handle call selection
  const handleCallSelect = (callId) => {
    const call = calls.find(c => c.id === callId);
    setActiveCall(call);
    setIsCallActive(true);
    setCallTimer(0);
  };

  // Handle dispatch
  const handleDispatch = (callId, unitId) => {
    setCalls(prev => prev.map(call => 
      call.id === callId 
        ? { 
            ...call, 
            status: 'dispatched',
            unitsAssigned: [...call.unitsAssigned, unitId],
            updatedAt: new Date().toISOString()
          }
        : call
    ));

    setUnits(prev => prev.map(unit =>
      unit.id === unitId
        ? { ...unit, status: 'enroute', eta: 8 }
        : unit
    ));

    // Play dispatch sound
    playAlertSound();
  };

  // Handle status change
  const handleStatusChange = (callId, newStatus) => {
    setCalls(prev => prev.map(call =>
      call.id === callId
        ? { ...call, status: newStatus, updatedAt: new Date().toISOString() }
        : call
    ));
  };

  // Handle hospital assignment
  const handleHospitalAssignment = (callId, hospitalId) => {
    const hospital = hospitals.find(h => h.id === hospitalId);
    setCalls(prev => prev.map(call =>
      call.id === callId
        ? { ...call, hospital: hospital.name, updatedAt: new Date().toISOString() }
        : call
    ));
  };

  // Handle call notes update
  const handleNotesUpdate = (callId, notes) => {
    setCalls(prev => prev.map(call =>
      call.id === callId
        ? { ...call, notes, updatedAt: new Date().toISOString() }
        : call
    ));
  };

  // Handle bulk action
  const handleBulkAction = (action) => {
    switch (action) {
      case 'dispatch':
        selectedCalls.forEach(callId => {
          const availableUnit = units.find(u => u.status === 'available');
          if (availableUnit) {
            handleDispatch(callId, availableUnit.id);
          }
        });
        break;
      case 'archive':
        setCalls(prev => prev.filter(call => !selectedCalls.includes(call.id)));
        setSelectedCalls([]);
        break;
      case 'priority_high':
        selectedCalls.forEach(callId => {
          setCalls(prev => prev.map(call =>
            call.id === callId ? { ...call, priority: 'high' } : call
          ));
        });
        break;
    }
  };

  // Filter and sort calls
  const filteredCalls = calls
    .filter(call => {
      if (filterPriority !== 'all' && call.priority !== filterPriority) return false;
      if (filterStatus !== 'all' && call.status !== filterStatus) return false;
      if (searchQuery && !call.id.toLowerCase().includes(searchQuery.toLowerCase()) &&
          !call.caller.toLowerCase().includes(searchQuery.toLowerCase()) &&
          !call.location.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      return true;
    })
    .sort((a, b) => {
      const aValue = a[sortBy];
      const bValue = b[sortBy];
      
      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

  // Calculate statistics
  const statistics = {
    totalCalls: calls.length,
    pendingCalls: calls.filter(c => c.status === 'pending').length,
    criticalCalls: calls.filter(c => c.priority === 'critical').length,
    averageResponseTime: calls.reduce((acc, call) => acc + (call.eta || 0), 0) / calls.length,
    availableUnits: units.filter(u => u.status === 'available').length
  };

  return (
    <div className="dispatch-center">
      {/* Header */}
      <header className="dispatch-header">
        <div className="header-left">
          <h1>
            <FaHeadset className="header-icon" />
            Emergency Dispatch Center
          </h1>
          <div className="breadcrumb">
            Dispatch / Active Calls ({calls.length})
          </div>
        </div>
        
        <div className="header-right">
          <div className="header-controls">
            <button 
              className={`simulation-btn ${isSimulationActive ? 'active' : ''}`}
              onClick={() => setIsSimulationActive(!isSimulationActive)}
            >
              {isSimulationActive ? <FaPause /> : <FaPlay />}
              Simulation {isSimulationActive ? 'ON' : 'OFF'}
            </button>
            
            <button 
              className={`audio-btn ${audioAlerts ? 'active' : ''}`}
              onClick={() => setAudioAlerts(!audioAlerts)}
            >
              {audioAlerts ? <FaVolumeUp /> : <FaVolumeMute />}
            </button>
            
            <button className="refresh-btn" onClick={() => window.location.reload()}>
              <FaSync />
            </button>
            
            <div className="time-display">
              <FaClock />
              <span>{new Date().toLocaleTimeString()}</span>
            </div>
            
            <div className="user-profile">
              <FaUserCircle />
              <span>Dispatcher</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="dispatch-main">
        {/* Left Panel - Calls List */}
        <div className="left-panel">
          {/* Controls */}
          <div className="panel-controls">
            <div className="search-box">
              <FaSearch />
              <input 
                type="text" 
                placeholder="Search calls, locations, callers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <div className="filter-controls">
              <select 
                value={filterPriority} 
                onChange={(e) => setFilterPriority(e.target.value)}
                className="filter-select"
              >
                <option value="all">All Priorities</option>
                <option value="critical">Critical</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
              
              <select 
                value={filterStatus} 
                onChange={(e) => setFilterStatus(e.target.value)}
                className="filter-select"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="dispatched">Dispatched</option>
                <option value="enroute">En Route</option>
                <option value="at_hospital">At Hospital</option>
                <option value="completed">Completed</option>
              </select>
              
              <div className="sort-controls">
                <button 
                  className="sort-btn"
                  onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                >
                  <FaSort />
                  {sortOrder === 'asc' ? 'Asc' : 'Desc'}
                </button>
              </div>
            </div>
            
            <div className="bulk-actions">
              <button 
                className="bulk-btn dispatch"
                onClick={() => handleBulkAction('dispatch')}
                disabled={selectedCalls.length === 0}
              >
                <FaAmbulance /> Dispatch Selected
              </button>
              <button 
                className="bulk-btn archive"
                onClick={() => handleBulkAction('archive')}
                disabled={selectedCalls.length === 0}
              >
                Archive Selected
              </button>
              <button className="bulk-btn new-call">
                <FaPlus /> New Call
              </button>
            </div>
          </div>

          {/* Calls Grid */}
          <div className="calls-grid">
            {filteredCalls.map((call) => (
              <div 
                key={call.id}
                className={`call-card priority-${call.priority} ${activeCall?.id === call.id ? 'active' : ''}`}
                onClick={() => handleCallSelect(call.id)}
              >
                <div className="call-header">
                  <div className="call-id">{call.id}</div>
                  <div className="call-priority">
                    {getPriorityIcon(call.priority)}
                    <span className={`priority-text ${call.priority}`}>
                      {call.priority.toUpperCase()}
                    </span>
                  </div>
                </div>
                
                <div className="call-body">
                  <div className="call-type">
                    {getTypeIcon(call.type)}
                    <span>{getTypeLabel(call.type)}</span>
                  </div>
                  
                  <div className="call-info">
                    <div className="info-row">
                      <FaUserMd />
                      <span>{call.caller}</span>
                    </div>
                    <div className="info-row">
                      <FaMapMarkerAlt />
                      <span className="location">{call.location}</span>
                    </div>
                    <div className="info-row">
                      <FaClock />
                      <span>Reported: {formatTime(call.reportedAt)}</span>
                    </div>
                  </div>
                  
                  <div className="call-description">
                    {call.description}
                  </div>
                </div>
                
                <div className="call-footer">
                  <div className={`status-badge ${call.status}`}>
                    {call.status.replace('_', ' ').toUpperCase()}
                  </div>
                  <div className="call-actions">
                    <button 
                      className="action-btn small"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDispatch(call.id, 'AMB-101');
                      }}
                    >
                      Dispatch
                    </button>
                    <button 
                      className="action-btn small"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedCalls(prev => 
                          prev.includes(call.id) 
                            ? prev.filter(id => id !== call.id)
                            : [...prev, call.id]
                        );
                      }}
                    >
                      Select
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Panel - Call Details & Controls */}
        <div className="right-panel">
          {/* Active Call Panel */}
          {activeCall ? (
            <div className="active-call-panel">
              <div className="panel-header">
                <h3>Active Call: {activeCall.id}</h3>
                <div className="panel-controls">
                  <button onClick={() => setIsMinimized(!isMinimized)}>
                    {isMinimized ? <FaExpand /> : <FaCompress />}
                  </button>
                  <button onClick={() => setActiveCall(null)}>×</button>
                </div>
              </div>
              
              {!isMinimized && (
                <>
                  <div className="call-details">
                    <div className="detail-section">
                      <h4>Patient Information</h4>
                      <div className="detail-grid">
                        <div className="detail-item">
                          <span className="label">Age:</span>
                          <span className="value">{activeCall.age || 'Unknown'}</span>
                        </div>
                        <div className="detail-item">
                          <span className="label">Gender:</span>
                          <span className="value">{activeCall.gender || 'Unknown'}</span>
                        </div>
                        <div className="detail-item">
                          <span className="label">Symptoms:</span>
                          <span className="value">
                            {activeCall.symptoms.join(', ')}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="detail-section">
                      <h4>Location Details</h4>
                      <div className="location-display">
                        <FaMapMarkerAlt />
                        <div className="location-text">
                          <div className="address">{activeCall.location}</div>
                          <div className="coordinates">
                            Lat: {activeCall.coordinates.lat.toFixed(4)}, 
                            Lng: {activeCall.coordinates.lng.toFixed(4)}
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="detail-section">
                      <h4>Call Notes</h4>
                      <textarea 
                        className="notes-input"
                        value={activeCall.notes}
                        onChange={(e) => handleNotesUpdate(activeCall.id, e.target.value)}
                        placeholder="Add notes about this call..."
                      />
                    </div>
                  </div>
                  
                  <div className="call-controls">
                    <div className="control-section">
                      <h4>Dispatch Units</h4>
                      <div className="units-grid">
                        {units
                          .filter(unit => unit.status === 'available')
                          .map(unit => (
                            <div key={unit.id} className="unit-card">
                              <div className="unit-header">
                                <span className="unit-id">{unit.id}</span>
                                <span className={`unit-status ${unit.status}`}>
                                  {unit.status}
                                </span>
                              </div>
                              <div className="unit-info">
                                <span>Type: {unit.type}</span>
                                <span>Crew: {unit.crew}</span>
                                <span>ETA: {unit.eta} min</span>
                              </div>
                              <button 
                                className="assign-btn"
                                onClick={() => handleDispatch(activeCall.id, unit.id)}
                              >
                                Assign
                              </button>
                            </div>
                          ))}
                      </div>
                    </div>
                    
                    <div className="control-section">
                      <h4>Assign Hospital</h4>
                      <div className="hospitals-list">
                        {hospitals.map(hospital => (
                          <div key={hospital.id} className="hospital-option">
                            <div className="hospital-info">
                              <h5>{hospital.name}</h5>
                              <div className="hospital-stats">
                                <span>Beds: {hospital.beds.available}/{hospital.beds.total}</span>
                                <span>ICU: {hospital.icu.available}/{hospital.icu.total}</span>
                                <span>ETA: {hospital.eta} min</span>
                              </div>
                              <div className="specialties">
                                {hospital.specialties.map(spec => (
                                  <span key={spec} className="specialty-tag">{spec}</span>
                                ))}
                              </div>
                            </div>
                            <button 
                              className="select-btn"
                              onClick={() => handleHospitalAssignment(activeCall.id, hospital.id)}
                            >
                              Select
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="call-timer">
                    <div className="timer-display">
                      <FaClock />
                      <span className="timer">{formatDuration(callTimer)}</span>
                    </div>
                    <div className="timer-controls">
                      <button 
                        className={`timer-btn ${isCallActive ? 'active' : ''}`}
                        onClick={() => setIsCallActive(!isCallActive)}
                      >
                        {isCallActive ? <FaPause /> : <FaPlay />}
                      </button>
                      <button className="timer-btn" onClick={() => setCallTimer(0)}>
                        Reset
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          ) : (
            <div className="no-call-selected">
              <FaHeadset className="no-call-icon" />
              <h3>No Call Selected</h3>
              <p>Select a call from the list to view details and dispatch units.</p>
            </div>
          )}

          {/* Statistics Panel */}
          {showStatistics && (
            <div className="statistics-panel">
              <h3>Dispatch Statistics</h3>
              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-value">{statistics.totalCalls}</div>
                  <div className="stat-label">Total Calls</div>
                </div>
                <div className="stat-card critical">
                  <div className="stat-value">{statistics.criticalCalls}</div>
                  <div className="stat-label">Critical</div>
                </div>
                <div className="stat-card warning">
                  <div className="stat-value">{statistics.pendingCalls}</div>
                  <div className="stat-label">Pending</div>
                </div>
                <div className="stat-card">
                  <div className="stat-value">{statistics.availableUnits}</div>
                  <div className="stat-label">Available Units</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Panel - Map & Additional Info */}
      <div className="bottom-panel">
        {/* Map View */}
        <div className="map-panel">
          <div className="map-header">
            <h3><FaMapMarkerAlt /> Live Dispatch Map</h3>
            <div className="map-controls">
              <button onClick={() => setMapZoom(prev => Math.min(prev + 1, 20))}>
                <FaPlus />
              </button>
              <button onClick={() => setMapZoom(prev => Math.max(prev - 1, 1))}>
                <FaMinus />
              </button>
              <button>
                <FaCrosshairs />
              </button>
              <button>
                <FaSync />
              </button>
            </div>
          </div>
          
          <div className="map-container">
            {/* Simplified map representation */}
            <div className="simulated-map">
              {calls.map(call => (
                <div 
                  key={call.id}
                  className={`map-marker priority-${call.priority} ${call.status}`}
                  style={{
                    left: `${((call.coordinates.lng + 74.1) * 100) % 90}%`,
                    top: `${((call.coordinates.lat - 40.7) * 100) % 90}%`
                  }}
                  title={`${call.id} - ${call.type}`}
                >
                  {getTypeIcon(call.type)}
                </div>
              ))}
              
              {units.map(unit => (
                <div 
                  key={unit.id}
                  className={`map-unit ${unit.status}`}
                  style={{
                    left: `${(Math.random() * 80 + 10)}%`,
                    top: `${(Math.random() * 80 + 10)}%`
                  }}
                  title={`${unit.id} - ${unit.status}`}
                >
                  <FaAmbulance />
                </div>
              ))}
              
              {hospitals.map(hospital => (
                <div 
                  key={hospital.id}
                  className="map-hospital"
                  style={{
                    left: `${(Math.random() * 80 + 10)}%`,
                    top: `${(Math.random() * 80 + 10)}%`
                  }}
                  title={hospital.name}
                >
                  <FaHospital />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Units Status */}
        <div className="units-panel">
          <div className="panel-header">
            <h3><FaAmbulance /> Units Status</h3>
            <button onClick={() => setShowUnitsPanel(!showUnitsPanel)}>
              {showUnitsPanel ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>
          
          {showUnitsPanel && (
            <div className="units-list">
              {units.map(unit => (
                <div key={unit.id} className={`unit-status-card ${unit.status}`}>
                  <div className="unit-id">{unit.id}</div>
                  <div className="unit-info">
                    <span className="unit-type">{unit.type}</span>
                    <span className="unit-location">{unit.location}</span>
                    <span className="unit-crew">Crew: {unit.crew}</span>
                  </div>
                  <div className={`status-indicator ${unit.status}`}>
                    {unit.status.replace('_', ' ')}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Floating Controls */}
      <div className="floating-controls">
        <button className="floating-btn primary">
          <FaBell /> New Call
        </button>
        <button className="floating-btn">
          <FaCommentAlt /> Notes
        </button>
        <button className="floating-btn">
          <FaPaperclip /> Attach
        </button>
        <button className="floating-btn">
          <FaVideo /> Telemedicine
        </button>
        <button className="floating-btn emergency">
          <FaExclamationTriangle /> Emergency
        </button>
      </div>
    </div>
  );
};

export default DispatchCenter;