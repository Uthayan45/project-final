// src/components/dashboard/Dashboard.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // Add this import
import './Dashboard.css';
import { 
  FaAmbulance, 
  FaHospital, 
  FaTrafficLight, 
  FaMapMarkerAlt, 
  FaClock,
  FaUserMd,
  FaExclamationTriangle,
  FaBell,
  FaCog,
  FaHome,
  FaChartLine,
  FaMap,
  FaDatabase,
  FaUsers,
  FaCogs,
  FaQuestionCircle,
  FaSignOutAlt,
  FaSearch,
  FaFilter,
  FaChartBar,
  FaRoute,
  FaFirstAid,
  FaUserCircle,
  FaChevronDown,
  FaChevronUp,
  FaPlayCircle,
  FaPauseCircle,
  FaHistory,
  FaCalendarAlt,
  FaSync,
  FaVolumeUp,
  FaVolumeMute
} from 'react-icons/fa';
import { GiHospitalCross } from 'react-icons/gi';

const Dashboard = () => {
  // Add useNavigate hook


  
  const navigate = useNavigate();
  
  // State for various dashboard components
  const [activeAmbulances, setActiveAmbulances] = useState(12);
  const [availableHospitals, setAvailableHospitals] = useState(8);
  const [avgResponseTime, setAvgResponseTime] = useState(8.5);
  const [emergencyCalls, setEmergencyCalls] = useState(47);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [audioAlerts, setAudioAlerts] = useState(true);
  
  const [dispatchQueue, setDispatchQueue] = useState([
    { 
      id: 1, 
      location: "Downtown", 
      priority: "High", 
      time: "2 min ago", 
      status: "pending",
      caller: "John Doe",
      condition: "Cardiac Arrest",
      coordinates: { lat: 12.9716, lng: 77.5946 }
    },
    { 
      id: 2, 
      location: "Northside Mall", 
      priority: "Critical", 
      time: "1 min ago", 
      status: "pending",
      caller: "Emergency Services",
      condition: "Multi-vehicle Accident",
      coordinates: { lat: 12.9784, lng: 77.6408 }
    },
    { 
      id: 3, 
      location: "East End", 
      priority: "Medium", 
      time: "5 min ago", 
      status: "assigned",
      caller: "Mary Johnson",
      condition: "Fracture",
      coordinates: { lat: 13.0827, lng: 80.2707 }
    },
    { 
      id: 4, 
      location: "West Park", 
      priority: "Low", 
      time: "10 min ago", 
      status: "enroute",
      caller: "Security Guard",
      condition: "Minor Injury",
      coordinates: { lat: 13.0524, lng: 80.2508 }
    },
    { 
      id: 5, 
      location: "Central Station", 
      priority: "High", 
      time: "3 min ago", 
      status: "dispatched",
      caller: "Railway Police",
      condition: "Medical Emergency",
      coordinates: { lat: 13.0827, lng: 80.2707 }
    }
  ]);
  
  const [hospitalData, setHospitalData] = useState([
    { 
      id: 1, 
      name: "City General Hospital", 
      beds: 24, 
      icu: 8, 
      distance: 3.2, 
      status: "available",
      specialties: ["Trauma", "Cardiology", "Neurology"],
      eta: "8 min",
      contact: "+1-555-1234"
    },
    { 
      id: 2, 
      name: "Metro Medical Center", 
      beds: 18, 
      icu: 5, 
      distance: 4.1, 
      status: "moderate",
      specialties: ["Pediatrics", "Orthopedics"],
      eta: "12 min",
      contact: "+1-555-5678"
    },
    { 
      id: 3, 
      name: "Unity Specialty Hospital", 
      beds: 12, 
      icu: 3, 
      distance: 5.5, 
      status: "critical",
      specialties: ["Oncology", "Transplant"],
      eta: "15 min",
      contact: "+1-555-9012"
    },
    { 
      id: 4, 
      name: "Sunrise Health Institute", 
      beds: 32, 
      icu: 12, 
      distance: 6.8, 
      status: "available",
      specialties: ["Burns", "Plastic Surgery"],
      eta: "18 min",
      contact: "+1-555-3456"
    }
  ]);
  
  const [trafficData, setTrafficData] = useState([
    { id: 1, route: "Highway 101", status: "Heavy", delay: "15 min", color: "red", speed: "20 km/h" },
    { id: 2, route: "Main Street", status: "Moderate", delay: "8 min", color: "orange", speed: "40 km/h" },
    { id: 3, route: "River Road", status: "Light", delay: "3 min", color: "green", speed: "60 km/h" },
    { id: 4, route: "Park Avenue", status: "Moderate", delay: "10 min", color: "orange", speed: "35 km/h" }
  ]);
  
  const [ambulanceStatus, setAmbulanceStatus] = useState([
    { id: "AMB-101", status: "On Call", location: "Downtown", eta: "3 min", color: "green", crew: 2, equipment: "Advanced" },
    { id: "AMB-102", status: "Returning", location: "Northside", eta: "12 min", color: "blue", crew: 3, equipment: "Basic" },
    { id: "AMB-103", status: "At Hospital", location: "City General", eta: "N/A", color: "purple", crew: 2, equipment: "Advanced" },
    { id: "AMB-104", status: "En Route", location: "East End", eta: "7 min", color: "orange", crew: 3, equipment: "ICU" },
    { id: "AMB-105", status: "Available", location: "Central Depot", eta: "1 min", color: "green", crew: 2, equipment: "Basic" },
    { id: "AMB-106", status: "Maintenance", location: "Service Center", eta: "N/A", color: "gray", crew: 0, equipment: "N/A" }
  ]);

  const [navItems, setNavItems] = useState([
    { id: 1, name: "Dashboard", icon: <FaHome />, active: true, badge: null },
    { id: 2, name: "Dispatch Center", icon: <FaAmbulance />, active: false, badge: 5 },
    { id: 3, name: "Hospital Network", icon: <FaHospital />, active: false, badge: null },
    { id: 4, name: "Traffic Monitor", icon: <FaTrafficLight />, active: false, badge: "Live" },
    { id: 5, name: "Live Tracking", icon: <FaMap />, active: false, badge: null },
    { id: 6, name: "Analytics", icon: <FaChartLine />, active: false, badge: null },
    { id: 7, name: "Personnel", icon: <FaUsers />, active: false, badge: null },
    { id: 8, name: "History", icon: <FaHistory />, active: false, badge: null },
    { id: 9, name: "Reports", icon: <FaChartBar />, active: false, badge: null },
    { id: 10, name: "Settings", icon: <FaCogs />, active: false, badge: null }
  ]);

  const [activeNav, setActiveNav] = useState(1);
  const [time, setTime] = useState(new Date());
  const [expandedCall, setExpandedCall] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterPriority, setFilterPriority] = useState("all");
  const [simulationActive, setSimulationActive] = useState(false);

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    
    return () => clearInterval(timer);
  }, []);

  // Simulation effect
  useEffect(() => {
    let simulationInterval;
    if (simulationActive) {
      simulationInterval = setInterval(() => {
        // Simulate new emergency call
        const newCall = {
          id: dispatchQueue.length + 1,
          location: ["Downtown", "Uptown", "Suburbs", "Industrial Area"][Math.floor(Math.random() * 4)],
          priority: ["High", "Critical", "Medium", "Low"][Math.floor(Math.random() * 4)],
          time: "Just now",
          status: "pending",
          caller: ["Anonymous", "Police", "Bystander", "Family"][Math.floor(Math.random() * 4)],
          condition: ["Accident", "Heart Attack", "Stroke", "Injury"][Math.floor(Math.random() * 4)],
          coordinates: { lat: 12.9 + Math.random() * 0.2, lng: 77.5 + Math.random() * 0.3 }
        };
        
        setDispatchQueue(prev => [newCall, ...prev.slice(0, 4)]);
        setEmergencyCalls(prev => prev + 1);
        
        // Update ambulance status randomly
        setAmbulanceStatus(prev => prev.map(amb => {
          if (Math.random() > 0.7) {
            const statuses = ["On Call", "En Route", "At Hospital", "Available", "Returning"];
            const colors = ["green", "orange", "purple", "green", "blue"];
            const randomIndex = Math.floor(Math.random() * statuses.length);
            return {
              ...amb,
              status: statuses[randomIndex],
              color: colors[randomIndex],
              eta: randomIndex === 2 ? "N/A" : `${Math.floor(Math.random() * 15) + 1} min`
            };
          }
          return amb;
        }));
      }, 15000); // Every 15 seconds
    }
    
    return () => clearInterval(simulationInterval);
  }, [simulationActive, dispatchQueue.length]);

  // Format time display
  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  // Handle ambulance dispatch
  const handleDispatch = (id, ambulanceId = "AMB-105") => {
    const updatedQueue = dispatchQueue.map(call => 
      call.id === id ? { ...call, status: "dispatched", time: "Dispatched just now" } : call
    );
    
    const updatedAmbulances = ambulanceStatus.map(amb => 
      amb.id === ambulanceId ? { ...amb, status: "En Route", color: "orange", eta: "7 min" } : amb
    );
    
    setDispatchQueue(updatedQueue);
    setAmbulanceStatus(updatedAmbulances);
    
    // Show notification
    showNotification(`Ambulance ${ambulanceId} dispatched to Call #${id}`);
  };

  // Handle hospital selection
  const selectHospital = (id) => {
    const hospital = hospitalData.find(h => h.id === id);
    showNotification(`Hospital ${hospital.name} selected as destination. ETA: ${hospital.eta}`);
  };

  // Show notification
  const showNotification = (message) => {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification-toast';
    notification.innerHTML = `
      <div class="notification-content">
        <FaBell style="margin-right: 10px;" />
        <span>${message}</span>
      </div>
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
      notification.classList.add('fade-out');
      setTimeout(() => {
        document.body.removeChild(notification);
      }, 500);
    }, 3000);
  };

  // Toggle call details
  const toggleCallDetails = (id) => {
    setExpandedCall(expandedCall === id ? null : id);
  };

  // Filter dispatch queue
  const filteredQueue = dispatchQueue.filter(call => {
    const matchesSearch = call.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         call.caller.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         call.condition.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesPriority = filterPriority === "all" || call.priority.toLowerCase() === filterPriority;
    
    return matchesSearch && matchesPriority;
  });

  // Toggle sidebar
  const toggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  // Toggle dark mode
  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.body.classList.toggle('dark-mode', !isDarkMode);
  };

  // Toggle audio alerts
  const toggleAudioAlerts = () => {
    setAudioAlerts(!audioAlerts);
  };

  // Toggle simulation
  const toggleSimulation = () => {
    setSimulationActive(!simulationActive);
  };

  // Calculate response metrics
  const calculateMetrics = () => {
    const highPriorityCalls = dispatchQueue.filter(call => 
      call.priority === "High" || call.priority === "Critical"
    ).length;
    
    const avgResponse = dispatchQueue.reduce((acc, call) => {
      const timeValue = parseInt(call.time) || 5;
      return acc + timeValue;
    }, 0) / dispatchQueue.length;
    
    return { highPriorityCalls, avgResponse: avgResponse.toFixed(1) };
  };

  // Handle navigation item click
  const handleNavClick = (id) => {
    setActiveNav(id);
    
    // Handle navigation based on id
    switch(id) {
      case 1: // Dashboard
        // Already on dashboard, no navigation needed
        break;
      case 2: // Dispatch Center
        navigate('/dispatch');
        break;
      case 3: // Hospital Network
        navigate('/hospital-dashboard');
        break;
     case 4: // Traffic Monitor
          navigate('/traffic-monitor');
         break;
      case 5: // Live Tracking analytics
  navigate('/live-tracking');
  break;
      case 6: // Live Tracking analytics personnel
  navigate('/analytics');
  break;
      case 7: // Live Tracking analytics personnel
  navigate('/personnel');
        break;
      case 8: // History history
      navigate('/history');
        // Stay on current page for now
        break;
      case 9: // Reports
      navigate('/Reports');
        // Stay on current page for now
        break;
      case 10: // Settings Reports
        navigate('/settings');
        // Stay on current page for now
        break;
      default:
        break;
    }
  };

  const metrics = calculateMetrics();

  return (
    <div className={`dashboard-container ${isDarkMode ? 'dark-mode' : ''} ${isSidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
      {/* Sidebar */}
      <aside className="dashboard-sidebar">
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <FaAmbulance className="logo-icon" />
            {!isSidebarCollapsed && <h2>Smart<span>Dispatch</span></h2>}
          </div>
          <button className="sidebar-toggle" onClick={toggleSidebar}>
            {isSidebarCollapsed ? <FaChevronDown /> : <FaChevronUp />}
          </button>
        </div>
        
        <div className="sidebar-search">
          <FaSearch />
          {!isSidebarCollapsed && (
            <input 
              type="text" 
              placeholder="Search calls, hospitals..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          )}
        </div>
        
        <nav className="sidebar-nav">
          <ul>
            {navItems.map(item => (
              <li 
                key={item.id} 
                className={`nav-item ${activeNav === item.id ? 'active' : ''}`}
                onClick={() => handleNavClick(item.id)}
              >
                <div className="nav-icon">{item.icon}</div>
                {!isSidebarCollapsed && (
                  <>
                    <span className="nav-text">{item.name}</span>
                    {item.badge && (
                      <span className={`nav-badge ${typeof item.badge === 'string' ? 'badge-live' : ''}`}>
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
              </li>
            ))}
          </ul>
        </nav>
        
        <div className="sidebar-footer">
          <div className="user-profile">
            <div className="user-avatar">
              <FaUserCircle />
            </div>
            {!isSidebarCollapsed && (
              <div className="user-details">
                <div className="user-name">Alex Dispatcher</div>
                <div className="user-role">Senior Operator</div>
              </div>
            )}
          </div>
          
          <div className="sidebar-actions">
            <button 
              className={`action-btn ${audioAlerts ? 'active' : ''}`} 
              onClick={toggleAudioAlerts}
              title={audioAlerts ? "Mute Alerts" : "Unmute Alerts"}
            >
              {audioAlerts ? <FaVolumeUp /> : <FaVolumeMute />}
            </button>
            <button 
              className={`action-btn ${isDarkMode ? 'active' : ''}`} 
              onClick={toggleDarkMode}
              title="Toggle Dark Mode"
            >
              <FaCog />
            </button>
            <button className="action-btn" title="Logout">
              <FaSignOutAlt />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="dashboard-main">
        {/* Header */}
        <header className="dashboard-header">
          <div className="header-left">
            <div className="page-title">
              <h1>Emergency Dispatch Dashboard</h1>
              <div className="breadcrumb">Dashboard / Overview</div>
            </div>
          </div>
          
          <div className="header-right">
            <div className="header-actions">
              <button 
                className={`simulation-btn ${simulationActive ? 'active' : ''}`}
                onClick={toggleSimulation}
              >
                {simulationActive ? <FaPauseCircle /> : <FaPlayCircle />}
                <span>Simulation {simulationActive ? 'ON' : 'OFF'}</span>
              </button>
              
              <button className="refresh-btn">
                <FaSync /> Refresh
              </button>
              
              <div className="time-display">
                <FaClock />
                <div className="time-info">
                  <div className="current-time">{formatTime(time)}</div>
                  <div className="current-date">{formatDate(time)}</div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Stats Overview */}
        <section className="stats-overview">
          <div className="stat-card critical">
            <div className="stat-icon">
              <FaExclamationTriangle />
            </div>
            <div className="stat-content">
              <h3>Active Emergencies</h3>
              <div className="stat-value">{dispatchQueue.length}</div>
              <div className="stat-detail">
                <span className="detail-high">{metrics.highPriorityCalls} Critical</span>
                <span className="trend up">+2 today</span>
              </div>
            </div>
          </div>
          
          <div className="stat-card warning">
            <div className="stat-icon">
              <FaAmbulance />
            </div>
            <div className="stat-content">
              <h3>Response Time</h3>
              <div className="stat-value">{avgResponseTime}<span className="unit">min</span></div>
              <div className="stat-detail">
                <span className="detail-high">Target: 7min</span>
                <span className="trend down">-1.2min</span>
              </div>
            </div>
          </div>
          
          <div className="stat-card success">
            <div className="stat-icon">
              <FaHospital />
            </div>
            <div className="stat-content">
              <h3>Hospital Capacity</h3>
              <div className="stat-value">{availableHospitals}<span className="unit">/12</span></div>
              <div className="stat-detail">
                <span className="detail-high">{hospitalData.reduce((acc, h) => acc + h.icu, 0)} ICU Beds</span>
                <span className="trend stable">Adequate</span>
              </div>
            </div>
          </div>
          
          <div className="stat-card info">
            <div className="stat-icon">
              <FaChartLine />
            </div>
            <div className="stat-content">
              <h3>Today's Calls</h3>
              <div className="stat-value">{emergencyCalls}</div>
              <div className="stat-detail">
                <span className="detail-high">Resolved: {emergencyCalls - dispatchQueue.length}</span>
                <span className="trend up">+12%</span>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content Area */}
        <div className="content-area">
          {/* Left Column - Dispatch Center */}
          <div className="left-column">
            {/* Dispatch Queue with Filters */}
            <section className="dashboard-section dispatch-center">
              <div className="section-header">
                <div className="section-title">
                  <h2><FaBell /> Dispatch Queue</h2>
                  <div className="section-subtitle">Real-time emergency calls</div>
                </div>
                <div className="section-controls">
                  <div className="filter-controls">
                    <button 
                      className={`filter-btn ${filterPriority === 'all' ? 'active' : ''}`}
                      onClick={() => setFilterPriority('all')}
                    >
                      All
                    </button>
                    <button 
                      className={`filter-btn priority-critical ${filterPriority === 'critical' ? 'active' : ''}`}
                      onClick={() => setFilterPriority('critical')}
                    >
                      Critical
                    </button>
                    <button 
                      className={`filter-btn priority-high ${filterPriority === 'high' ? 'active' : ''}`}
                      onClick={() => setFilterPriority('high')}
                    >
                      High
                    </button>
                    <button 
                      className={`filter-btn priority-medium ${filterPriority === 'medium' ? 'active' : ''}`}
                      onClick={() => setFilterPriority('medium')}
                    >
                      Medium
                    </button>
                  </div>
                  <div className="search-control">
                    <FaSearch />
                    <input 
                      type="text" 
                      placeholder="Search calls..." 
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                </div>
              </div>
              
              <div className="dispatch-queue">
                {filteredQueue.map((call) => (
                  <div key={call.id} className={`dispatch-card priority-${call.priority.toLowerCase()}`}>
                    <div className="card-header" onClick={() => toggleCallDetails(call.id)}>
                      <div className="call-info">
                        <div className="call-id">CALL #{call.id}</div>
                        <div className="call-time">{call.time}</div>
                      </div>
                      <div className="call-priority">
                        <span className={`priority-badge ${call.priority.toLowerCase()}`}>
                          {call.priority}
                        </span>
                        <div className="expand-icon">
                          {expandedCall === call.id ? <FaChevronUp /> : <FaChevronDown />}
                        </div>
                      </div>
                    </div>
                    
                    <div className="card-body">
                      <div className="call-location">
                        <FaMapMarkerAlt />
                        <span>{call.location}</span>
                      </div>
                      <div className="call-condition">
                        <FaFirstAid />
                        <span>{call.condition}</span>
                      </div>
                      <div className="call-caller">
                        <FaUserMd />
                        <span>Reported by: {call.caller}</span>
                      </div>
                    </div>
                    
                    {expandedCall === call.id && (
                      <div className="card-expanded">
                        <div className="expanded-details">
                          <div className="detail-item">
                            <span className="detail-label">GPS Coordinates:</span>
                            <span className="detail-value">
                              {call.coordinates.lat.toFixed(4)}, {call.coordinates.lng.toFixed(4)}
                            </span>
                          </div>
                          <div className="detail-item">
                            <span className="detail-label">Estimated Distance:</span>
                            <span className="detail-value">3.2 km</span>
                          </div>
                          <div className="detail-item">
                            <span className="detail-label">Nearest Hospital:</span>
                            <span className="detail-value">City General (8 min)</span>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    <div className="card-footer">
                      <div className={`status-indicator ${call.status}`}>
                        {call.status.toUpperCase()}
                      </div>
                      <div className="action-buttons">
                        <button 
                          className="action-btn dispatch"
                          onClick={() => handleDispatch(call.id)}
                          disabled={call.status !== 'pending'}
                        >
                          <FaAmbulance /> Dispatch
                        </button>
                        <button className="action-btn details">
                          <FaMap /> Route
                        </button>
                        <button className="action-btn hospital">
                          <FaHospital /> Assign Hospital
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Ambulance Fleet Status */}
            <section className="dashboard-section ambulance-fleet">
              <div className="section-header">
                <div className="section-title">
                  <h2><FaAmbulance /> Ambulance Fleet</h2>
                  <div className="section-subtitle">{ambulanceStatus.length} vehicles in service</div>
                </div>
                <div className="fleet-stats">
                  <div className="fleet-stat">
                    <span className="stat-value">{ambulanceStatus.filter(a => a.status === 'Available' || a.status === 'On Call').length}</span>
                    <span className="stat-label">Available</span>
                  </div>
                  <div className="fleet-stat">
                    <span className="stat-value">{ambulanceStatus.filter(a => a.status === 'En Route').length}</span>
                    <span className="stat-label">En Route</span>
                  </div>
                  <div className="fleet-stat">
                    <span className="stat-value">{ambulanceStatus.filter(a => a.status === 'At Hospital').length}</span>
                    <span className="stat-label">At Hospital</span>
                  </div>
                </div>
              </div>
              
              <div className="ambulance-grid">
                {ambulanceStatus.map((ambulance) => (
                  <div key={ambulance.id} className={`ambulance-card status-${ambulance.color}`}>
                    <div className="ambulance-header">
                      <div className="ambulance-id">{ambulance.id}</div>
                      <div className="ambulance-equipment">{ambulance.equipment}</div>
                    </div>
                    <div className="ambulance-status">
                      <div className="status-indicator">{ambulance.status}</div>
                      <div className="crew-size">
                        <FaUsers /> {ambulance.crew}
                      </div>
                    </div>
                    <div className="ambulance-details">
                      <div className="detail">
                        <FaMapMarkerAlt />
                        <span>{ambulance.location}</span>
                      </div>
                      <div className="detail">
                        <FaClock />
                        <span>ETA: {ambulance.eta}</span>
                      </div>
                    </div>
                    <div className="ambulance-actions">
                      <button className="action-btn small">Track</button>
                      <button className="action-btn small">Contact</button>
                      <button className="action-btn small">Details</button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Column - Hospital & Traffic Info */}
          <div className="right-column">
            {/* Hospital Network */}
            <section className="dashboard-section hospital-network">
              <div className="section-header">
                <div className="section-title">
                  <h2><GiHospitalCross /> Hospital Network</h2>
                  <div className="section-subtitle">Real-time bed availability</div>
                </div>
                <button className="refresh-btn">
                  <FaSync />
                </button>
              </div>
              
              <div className="hospital-cards">
                {hospitalData.map((hospital) => (
                  <div key={hospital.id} className={`hospital-card status-${hospital.status}`}>
                    <div className="hospital-header">
                      <h3>{hospital.name}</h3>
                      <div className="hospital-status">
                        <div className={`status-indicator ${hospital.status}`}>
                          {hospital.status === 'available' ? 'Available' : 
                           hospital.status === 'moderate' ? 'Moderate' : 'Critical'}
                        </div>
                        <div className="hospital-distance">{hospital.distance} km</div>
                      </div>
                    </div>
                    
                    <div className="hospital-capacity">
                      <div className="capacity-item">
                        <div className="capacity-label">General Beds</div>
                        <div className="capacity-bar">
                          <div 
                            className="capacity-fill" 
                            style={{ width: `${(hospital.beds / 50) * 100}%` }}
                          ></div>
                        </div>
                        <div className="capacity-value">{hospital.beds}</div>
                      </div>
                      <div className="capacity-item">
                        <div className="capacity-label">ICU Beds</div>
                        <div className="capacity-bar">
                          <div 
                            className="capacity-fill icu" 
                            style={{ width: `${(hospital.icu / 15) * 100}%` }}
                          ></div>
                        </div>
                        <div className="capacity-value">{hospital.icu}</div>
                      </div>
                    </div>
                    
                    <div className="hospital-specialties">
                      {hospital.specialties.map((spec, index) => (
                        <span key={index} className="specialty-tag">{spec}</span>
                      ))}
                    </div>
                    
                    <div className="hospital-footer">
                      <div className="hospital-info">
                        <div className="info-item">
                          <FaClock />
                          <span>ETA: {hospital.eta}</span>
                        </div>
                        <div className="info-item">
                          <FaHospital />
                          <span>{hospital.contact}</span>
                        </div>
                      </div>
                      <button 
                        className="select-btn"
                        onClick={() => selectHospital(hospital.id)}
                      >
                        Select
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Traffic & Route Analytics */}
            <section className="dashboard-section traffic-analytics">
              <div className="section-header">
                <div className="section-title">
                  <h2><FaTrafficLight /> Traffic Analytics</h2>
                  <div className="section-subtitle">Live traffic conditions</div>
                </div>
                <div className="last-updated">Updated 2 min ago</div>
              </div>
              
              <div className="traffic-overview">
                <div className="traffic-summary">
                  <div className="summary-item">
                    <div className="summary-label">Avg. Speed</div>
                    <div className="summary-value">42 km/h</div>
                  </div>
                  <div className="summary-item">
                    <div className="summary-label">Total Delays</div>
                    <div className="summary-value">36 min</div>
                  </div>
                  <div className="summary-item">
                    <div className="summary-label">Clear Routes</div>
                    <div className="summary-value">8/12</div>
                  </div>
                </div>
                
                <div className="traffic-routes">
                  {trafficData.map((route) => (
                    <div key={route.id} className="traffic-route">
                      <div className="route-info">
                        <div className="route-name">{route.route}</div>
                        <div className="route-speed">{route.speed}</div>
                      </div>
                      <div className="route-status">
                        <div className={`status-indicator ${route.color}`}>
                          {route.status}
                        </div>
                        <div className="route-delay">Delay: {route.delay}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="route-optimization">
                <div className="optimization-header">
                  <FaRoute />
                  <h3>Optimal Route Analysis</h3>
                </div>
                <div className="optimization-results">
                  <div className="route-option">
                    <div className="route-name">Primary Route</div>
                    <div className="route-details">
                      <span>Via Main Street</span>
                      <span className="route-time">12 min</span>
                    </div>
                  </div>
                  <div className="route-option recommended">
                    <div className="route-name">Recommended</div>
                    <div className="route-details">
                      <span>Via River Road</span>
                      <span className="route-time">8 min</span>
                    </div>
                  </div>
                  <div className="route-option">
                    <div className="route-name">Alternate</div>
                    <div className="route-details">
                      <span>Via Park Avenue</span>
                      <span className="route-time">15 min</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* Live Tracking Map */}
        <section className="dashboard-section live-tracking">
          <div className="section-header">
            <div className="section-title">
              <h2><FaMap /> Live Ambulance Tracking</h2>
              <div className="section-subtitle">Real-time location of all active units</div>
            </div>
            <div className="map-controls">
              <button className="control-btn active">
                <FaAmbulance /> Ambulances
              </button>
              <button className="control-btn">
                <FaHospital /> Hospitals
              </button>
              <button className="control-btn">
                <FaTrafficLight /> Traffic
              </button>
              <button className="control-btn">
                <FaRoute /> Routes
              </button>
            </div>
          </div>
          
          <div className="map-container">
            <div className="map-visualization">
              {/* Simulated Map with animated elements */}
              <div className="map-grid">
                {/* Hospitals */}
                <div className="map-marker hospital" style={{ top: '20%', left: '25%' }}>
                  <FaHospital />
                  <div className="marker-label">City General</div>
                </div>
                <div className="map-marker hospital" style={{ top: '65%', left: '75%' }}>
                  <FaHospital />
                  <div className="marker-label">Metro Medical</div>
                </div>
                
                {/* Ambulances */}
                <div className="map-marker ambulance moving" style={{ top: '35%', left: '40%' }}>
                  <FaAmbulance />
                  <div className="marker-label">AMB-104</div>
                  <div className="pulse-ring"></div>
                </div>
                <div className="map-marker ambulance" style={{ top: '50%', left: '60%' }}>
                  <FaAmbulance />
                  <div className="marker-label">AMB-101</div>
                </div>
                
                {/* Traffic */}
                <div className="traffic-jam" style={{ top: '45%', left: '50%' }}>
                  <div className="jam-icon">
                    <FaTrafficLight />
                  </div>
                  <div className="jam-label">Heavy Traffic</div>
                </div>
                
                {/* Routes */}
                <div className="route-line primary"></div>
                <div className="route-line alternate"></div>
                <div className="route-line optimal"></div>
              </div>
              
              <div className="map-overlay">
                <div className="overlay-controls">
                  <div className="zoom-controls">
                    <button className="zoom-btn">+</button>
                    <button className="zoom-btn">-</button>
                  </div>
                  <div className="legend">
                    <div className="legend-item">
                      <div className="legend-color ambulance"></div>
                      <span>Ambulance</span>
                    </div>
                    <div className="legend-item">
                      <div className="legend-color hospital"></div>
                      <span>Hospital</span>
                    </div>
                    <div className="legend-item">
                      <div className="legend-color traffic"></div>
                      <span>Traffic</span>
                    </div>
                  </div>
                </div>
                
                <div className="map-stats">
                  <div className="stat">
                    <div className="stat-value">5</div>
                    <div className="stat-label">Active Units</div>
                  </div>
                  <div className="stat">
                    <div className="stat-value">8.2 km</div>
                    <div className="stat-label">Avg. Distance</div>
                  </div>
                  <div className="stat">
                    <div className="stat-value">42 km/h</div>
                    <div className="stat-label">Avg. Speed</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="dashboard-footer">
          <div className="footer-left">
            <div className="system-status">
              <div className="status-indicator online">
                <div className="status-dot"></div>
                System Status: <strong>OPERATIONAL</strong>
              </div>
              <div className="last-sync">
                Last sync: {formatTime(time)} | Data latency: &lt;2s
              </div>
            </div>
          </div>
          
          <div className="footer-right">
            <div className="quick-actions">
              <button className="action-btn">
                <FaCalendarAlt /> Daily Report
              </button>
              <button className="action-btn">
                <FaDatabase /> Export Data
              </button>
              <button className="action-btn emergency">
                <FaExclamationTriangle /> Emergency Protocol
              </button>
            </div>
          </div>
        </footer>
      </div>

      {/* Notifications Panel (Hidden by default, shows on bell click) */}
      <div className="notifications-panel">
        <div className="notifications-header">
          <h3>Notifications</h3>
          <span className="badge">3</span>
        </div>
        <div className="notifications-list">
          <div className="notification critical">
            <div className="notification-icon">
              <FaExclamationTriangle />
            </div>
            <div className="notification-content">
              <div className="notification-title">Critical Alert</div>
              <div className="notification-message">Multi-vehicle accident reported on Highway 101</div>
              <div className="notification-time">2 minutes ago</div>
            </div>
          </div>
          <div className="notification warning">
            <div className="notification-icon">
              <FaHospital />
            </div>
            <div className="notification-content">
              <div className="notification-title">Hospital Update</div>
              <div className="notification-message">Unity Hospital ICU capacity critical</div>
              <div className="notification-time">15 minutes ago</div>
            </div>
          </div>
          <div className="notification info">
            <div className="notification-icon">
              <FaAmbulance />
            </div>
            <div className="notification-content">
              <div className="notification-title">Ambulance Status</div>
              <div className="notification-message">AMB-103 has completed maintenance</div>
              <div className="notification-time">1 hour ago</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;