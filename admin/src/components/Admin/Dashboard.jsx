import React, { useState, useEffect } from 'react';
import { 
  FaTachometerAlt, FaAmbulance, FaHospital, FaTrafficLight, FaChartBar,
  FaCog, FaBell, FaUser, FaSignOutAlt, FaChevronLeft, FaChevronRight,
  FaShieldAlt, FaMapMarkedAlt, FaHistory, FaClock, FaMapMarkerAlt,
  FaHeartbeat, FaRoad, FaExclamationTriangle, FaCheckCircle,
  FaUsers, FaStethoscope, FaCar, FaHospitalSymbol, FaCloud,
  FaDatabase, FaServer, FaBolt, FaWifi, FaSyringe, FaThermometerHalf,
  FaFirstAid, FaBed, FaProcedures, FaUserMd, FaFileMedical,
  FaVideo, FaPhoneAlt, FaMapPin, FaTrafficLight as FaTraffic,
  FaChevronDown, FaFilter, FaDownload, FaSearch, FaPlus,
  FaPlayCircle, FaPauseCircle, FaLocationArrow, FaCrosshairs,
  FaTimes, FaBars, FaFileAlt, FaCalendar, FaFilePdf,
  FaFileExcel, FaPrint, FaShareAlt, FaEye, FaEdit,
  FaTrash, FaArrowUp, FaArrowDown, FaSort
} from 'react-icons/fa';
import './Dashboard.css';

const SmartAmbulanceDashboard = () => {
  // State Management
  const [darkMode, setDarkMode] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activeView, setActiveView] = useState('dashboard');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isLiveMode, setIsLiveMode] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  
  // Reports state
  const [reportFilter, setReportFilter] = useState('all');
  const [dateRange, setDateRange] = useState('last30days');
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');
  
  // Real-time data state
  const [realTimeData, setRealTimeData] = useState({
    activeEmergencies: 3,
    availableAmbulances: 12,
    avgResponseTime: 8.4,
    hospitalOccupancy: 87,
    trafficDensity: 65,
    systemStatus: 'optimal',
    totalDispatches: 247,
    successRate: 94.2
  });

  // Mock data - Response Times
  const responseTimeData = [
    { hour: '00:00', time: 8.5 },
    { hour: '04:00', time: 7.2 },
    { hour: '08:00', time: 12.4 },
    { hour: '12:00', time: 9.8 },
    { hour: '16:00', time: 6.3 },
    { hour: '20:00', time: 11.2 },
  ];

  // Mock data - Hospitals
  const hospitalData = [
    { name: 'City General', beds: 85, icu: 92, occupancy: 78, status: 'high' },
    { name: 'Metro Med', beds: 72, icu: 88, occupancy: 65, status: 'medium' },
    { name: 'Unity Health', beds: 93, icu: 76, occupancy: 82, status: 'high' },
    { name: 'Regional Care', beds: 68, icu: 81, occupancy: 71, status: 'medium' },
    { name: 'Sunshine Medical', beds: 79, icu: 69, occupancy: 74, status: 'low' },
  ];

  // Mock data - Ambulances
  const ambulanceStatus = [
    { id: 'AMB-101', status: 'Available', location: 'Station A', eta: '3 min', type: 'Critical Care', speed: '65 km/h', distance: '2.3 km' },
    { id: 'AMB-102', status: 'On Route', location: 'Downtown', eta: '7 min', type: 'Basic Life Support', speed: '45 km/h', distance: '5.1 km' },
    { id: 'AMB-103', status: 'At Hospital', location: 'City General', eta: '15 min', type: 'Advanced Life Support', speed: '0 km/h', distance: '0 km' },
    { id: 'AMB-104', status: 'Available', location: 'Station B', eta: '4 min', type: 'Neonatal', speed: '0 km/h', distance: '0 km' },
    { id: 'AMB-105', status: 'On Route', location: 'East Side', eta: '9 min', type: 'Critical Care', speed: '52 km/h', distance: '7.8 km' },
    { id: 'AMB-106', status: 'Maintenance', location: 'Service Center', eta: 'N/A', type: 'Mobile ICU', speed: '0 km/h', distance: '0 km' },
  ];

  // Mock data - Emergency Alerts
  const emergencyAlerts = [
    { id: 1, type: 'Critical', location: 'Downtown Cross', time: '2 mins ago', status: 'Assigned', priority: 'high', ambulance: 'AMB-102' },
    { id: 2, type: 'High', location: 'East Side Mall', time: '5 mins ago', status: 'En Route', priority: 'medium', ambulance: 'AMB-105' },
    { id: 3, type: 'Medium', location: 'West End Park', time: '12 mins ago', status: 'Pending', priority: 'low', ambulance: 'Not Assigned' },
    { id: 4, type: 'Low', location: 'North Hills', time: '25 mins ago', status: 'Resolved', priority: 'low', ambulance: 'AMB-103' },
  ];

  // Mock data - Traffic
  const trafficZones = [
    { zone: 'Downtown', level: 85, color: '#ef4444', incidents: 3, avgSpeed: '25 km/h' },
    { zone: 'East Side', level: 65, color: '#f59e0b', incidents: 1, avgSpeed: '40 km/h' },
    { zone: 'West End', level: 45, color: '#10b981', incidents: 0, avgSpeed: '55 km/h' },
    { zone: 'North Hills', level: 70, color: '#f59e0b', incidents: 2, avgSpeed: '35 km/h' },
    { zone: 'South Park', level: 55, color: '#10b981', incidents: 0, avgSpeed: '50 km/h' },
  ];

  // Mock data - System Metrics
  const systemMetrics = [
    { name: 'Dispatch Accuracy', value: 98.7, target: 95, unit: '%', trend: 'up' },
    { name: 'Avg Pickup Time', value: 4.2, target: 5, unit: 'min', trend: 'down' },
    { name: 'Hospital Handover', value: 2.8, target: 3, unit: 'min', trend: 'down' },
    { name: 'System Uptime', value: 99.9, target: 99.5, unit: '%', trend: 'stable' },
  ];

  // Mock data - Reports
  const reportsData = [
    {
      id: 1,
      title: 'Monthly Performance Report',
      type: 'performance',
      date: '2024-03-01',
      size: '2.4 MB',
      status: 'published',
      downloads: 142,
      author: 'System Admin',
      description: 'Comprehensive analysis of system performance metrics'
    },
    {
      id: 2,
      title: 'Emergency Response Analysis',
      type: 'emergency',
      date: '2024-02-28',
      size: '1.8 MB',
      status: 'published',
      downloads: 89,
      author: 'Operations Team',
      description: 'Detailed breakdown of emergency response times'
    },
    {
      id: 3,
      title: 'Hospital Capacity Report',
      type: 'hospital',
      date: '2024-02-25',
      size: '3.1 MB',
      status: 'draft',
      downloads: 45,
      author: 'Medical Director',
      description: 'Hospital occupancy and capacity utilization'
    },
    {
      id: 4,
      title: 'Traffic Pattern Analysis',
      type: 'traffic',
      date: '2024-02-20',
      size: '1.5 MB',
      status: 'published',
      downloads: 67,
      author: 'Traffic Control',
      description: 'Traffic patterns affecting emergency response'
    },
    {
      id: 5,
      title: 'Fleet Utilization Report',
      type: 'fleet',
      date: '2024-02-15',
      size: '2.2 MB',
      status: 'published',
      downloads: 112,
      author: 'Fleet Manager',
      description: 'Ambulance fleet usage and maintenance'
    },
    {
      id: 6,
      title: 'Quarterly Compliance Report',
      type: 'compliance',
      date: '2024-02-10',
      size: '4.5 MB',
      status: 'pending',
      downloads: 23,
      author: 'Compliance Officer',
      description: 'Regulatory compliance and standards'
    },
    {
      id: 7,
      title: 'Incident Response Review',
      type: 'incident',
      date: '2024-02-05',
      size: '2.9 MB',
      status: 'published',
      downloads: 156,
      author: 'Safety Officer',
      description: 'Major incident response analysis'
    },
    {
      id: 8,
      title: 'System Uptime Statistics',
      type: 'system',
      date: '2024-01-30',
      size: '1.2 MB',
      status: 'published',
      downloads: 78,
      author: 'IT Department',
      description: 'System reliability and uptime metrics'
    },
  ];

  // Report Statistics
  const reportStats = {
    total: reportsData.length,
    published: reportsData.filter(r => r.status === 'published').length,
    draft: reportsData.filter(r => r.status === 'draft').length,
    pending: reportsData.filter(r => r.status === 'pending').length,
    totalDownloads: reportsData.reduce((sum, r) => sum + r.downloads, 0),
    avgSize: (reportsData.reduce((sum, r) => sum + parseFloat(r.size), 0) / reportsData.length).toFixed(1)
  };

  // Report Types
  const reportTypes = [
    { id: 'all', label: 'All Reports', count: reportStats.total, color: '#3b82f6' },
    { id: 'performance', label: 'Performance', count: 2, color: '#10b981' },
    { id: 'emergency', label: 'Emergency', count: 2, color: '#ef4444' },
    { id: 'hospital', label: 'Hospital', count: 1, color: '#8b5cf6' },
    { id: 'traffic', label: 'Traffic', count: 1, color: '#f59e0b' },
    { id: 'fleet', label: 'Fleet', count: 1, color: '#06b6d4' },
    { id: 'compliance', label: 'Compliance', count: 1, color: '#8b5cf6' },
  ];

  // Effects
  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth < 1024);
      if (window.innerWidth < 1024) {
        setIsSidebarOpen(false);
      } else {
        setIsSidebarOpen(true);
      }
    };
    
    checkIfMobile();
    window.addEventListener('resize', checkIfMobile);
    
    return () => window.removeEventListener('resize', checkIfMobile);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!isLiveMode) return;

    const interval = setInterval(() => {
      setRealTimeData(prev => ({
        ...prev,
        activeEmergencies: Math.max(1, Math.min(6, prev.activeEmergencies + (Math.random() > 0.5 ? 1 : -1))),
        availableAmbulances: Math.max(10, Math.min(15, prev.availableAmbulances + (Math.random() > 0.5 ? 1 : -1))),
        avgResponseTime: parseFloat((Math.random() * 2 + 7).toFixed(1)),
        hospitalOccupancy: Math.max(75, Math.min(95, prev.hospitalOccupancy + (Math.random() > 0.5 ? 1 : -1))),
        trafficDensity: Math.max(40, Math.min(90, prev.trafficDensity + (Math.random() > 0.5 ? 5 : -5))),
        totalDispatches: prev.totalDispatches + Math.floor(Math.random() * 3),
      }));
    }, 8000);

    return () => clearInterval(interval);
  }, [isLiveMode]);

  // Event Handlers
  const handleDispatch = (ambulanceId, emergencyId) => {
    alert(`Dispatching ${ambulanceId} to emergency ${emergencyId}`);
  };

  const handleViewChange = (view) => {
    setActiveView(view);
    if (isMobile) {
      setIsSidebarOpen(false);
    }
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleDownloadReport = (reportId) => {
    alert(`Downloading report ${reportId}`);
  };

  const handlePreviewReport = (reportId) => {
    alert(`Previewing report ${reportId}`);
  };

  const handleGenerateReport = () => {
    alert('Generating new report...');
  };

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('desc');
    }
  };

  // Data Processing
  const filteredReports = reportsData.filter(report => {
    if (reportFilter === 'all') return true;
    return report.type === reportFilter;
  }).sort((a, b) => {
    if (sortBy === 'date') {
      return sortOrder === 'asc' 
        ? new Date(a.date) - new Date(b.date)
        : new Date(b.date) - new Date(a.date);
    }
    if (sortBy === 'downloads') {
      return sortOrder === 'asc' ? a.downloads - b.downloads : b.downloads - a.downloads;
    }
    if (sortBy === 'title') {
      return sortOrder === 'asc' 
        ? a.title.localeCompare(b.title)
        : b.title.localeCompare(a.title);
    }
    return 0;
  });

  // View Renderers
  const renderDashboardView = () => (
    <div className="dashboard-content">
      {/* Stats Overview */}
      <div className="stats-overview">
        <div className="overview-header">
          <h2><FaTachometerAlt /> System Overview</h2>
          <div className="live-controls">
            <button 
              className={`live-toggle ${isLiveMode ? 'active' : ''}`}
              onClick={() => setIsLiveMode(!isLiveMode)}
            >
              {isLiveMode ? <FaPauseCircle /> : <FaPlayCircle />}
              {isLiveMode ? 'LIVE' : 'PAUSED'}
            </button>
            <span className="last-update">
              <FaClock /> Updated: {currentTime.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
            </span>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="stats-grid">
          <div className="stat-card critical">
            <div className="stat-icon">
              <FaExclamationTriangle />
            </div>
            <div className="stat-content">
              <h3>Active Emergencies</h3>
              <div className="stat-value">{realTimeData.activeEmergencies}</div>
              <div className="stat-trend">
                <span className={`trend-indicator ${realTimeData.activeEmergencies > 4 ? 'up' : 'down'}`}>
                  {realTimeData.activeEmergencies > 4 ? '↑ High Alert' : '↓ Normal'}
                </span>
              </div>
            </div>
          </div>

          <div className="stat-card primary">
            <div className="stat-icon">
              <FaAmbulance />
            </div>
            <div className="stat-content">
              <h3>Available Ambulances</h3>
              <div className="stat-value">{realTimeData.availableAmbulances}</div>
              <div className="stat-trend">
                <span className="trend-indicator up">↑ 2 more available</span>
              </div>
            </div>
          </div>

          <div className="stat-card success">
            <div className="stat-icon">
              <FaClock />
            </div>
            <div className="stat-content">
              <h3>Avg Response Time</h3>
              <div className="stat-value">{realTimeData.avgResponseTime}<span className="unit">min</span></div>
              <div className="stat-trend">
                <span className="trend-indicator down">↓ 1.2 min faster</span>
              </div>
            </div>
          </div>

          <div className="stat-card warning">
            <div className="stat-icon">
              <FaHospital />
            </div>
            <div className="stat-content">
              <h3>Hospital Occupancy</h3>
              <div className="stat-value">{realTimeData.hospitalOccupancy}<span className="unit">%</span></div>
              <div className="stat-trend">
                <span className={`trend-indicator ${realTimeData.hospitalOccupancy > 85 ? 'up' : 'down'}`}>
                  {realTimeData.hospitalOccupancy > 85 ? '↑ High' : '↓ Normal'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts and Monitoring Section */}
      <div className="monitoring-section">
        {/* Left Column - Charts */}
        <div className="monitoring-left">
          {/* Response Time Chart */}
          <div className="chart-container">
            <div className="chart-header">
              <h3><FaChartBar /> Response Time Analytics</h3>
              <div className="chart-controls">
                <select className="time-range">
                  <option>Last 24 Hours</option>
                  <option>Last 7 Days</option>
                  <option>Last 30 Days</option>
                </select>
              </div>
            </div>
            <div className="chart-content">
              <div className="line-chart">
                <div className="chart-grid">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="grid-line"></div>
                  ))}
                </div>
                <div className="chart-line">
                  {responseTimeData.map((point, index) => (
                    <div 
                      key={index}
                      className="data-point"
                      style={{
                        left: `${(index / (responseTimeData.length - 1)) * 100}%`,
                        bottom: `${(point.time / 15) * 100}%`
                      }}
                      title={`${point.hour}: ${point.time} min`}
                    >
                      <div className="point-tooltip">
                        {point.hour}: {point.time} min
                      </div>
                    </div>
                  ))}
                </div>
                <div className="chart-labels">
                  {responseTimeData.map((point, index) => (
                    <div key={index} className="chart-label">{point.hour}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Hospital Status */}
          <div className="hospital-status-container">
            <div className="chart-header">
              <h3><FaHospital /> Hospital Capacity Status</h3>
            </div>
            <div className="hospital-list">
              {hospitalData.map((hospital, index) => (
                <div key={index} className={`hospital-item ${hospital.status}`}>
                  <div className="hospital-info">
                    <div className="hospital-name">{hospital.name}</div>
                    <div className="hospital-metrics">
                      <div className="metric">
                        <span className="metric-label">Beds:</span>
                        <span className="metric-value">{hospital.beds}%</span>
                      </div>
                      <div className="metric">
                        <span className="metric-label">ICU:</span>
                        <span className="metric-value">{hospital.icu}%</span>
                      </div>
                    </div>
                  </div>
                  <div className="hospital-visual">
                    <div className="capacity-bars">
                      <div className="bar-container">
                        <div className="bar-label">Beds</div>
                        <div className="bar-track">
                          <div 
                            className={`bar-fill ${hospital.beds > 85 ? 'high' : hospital.beds > 70 ? 'medium' : 'low'}`}
                            style={{ width: `${hospital.beds}%` }}
                          >
                            <span>{hospital.beds}%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="hospital-status-indicator">
                    <div className={`status-dot ${hospital.status}`}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Alerts & Traffic */}
        <div className="monitoring-right">
          {/* Emergency Alerts */}
          <div className="emergency-alerts-container">
            <div className="alerts-header">
              <h3><FaExclamationTriangle /> Emergency Alerts</h3>
              <div className="alerts-controls">
                <span className="alerts-count">{emergencyAlerts.length} Active</span>
              </div>
            </div>
            <div className="alerts-list">
              {emergencyAlerts.map(alert => (
                <div key={alert.id} className={`alert-card ${alert.priority}`}>
                  <div className="alert-header">
                    <div className="alert-priority">
                      <span className="priority-dot"></span>
                      {alert.type} Priority
                    </div>
                    <div className="alert-time">{alert.time}</div>
                  </div>
                  <div className="alert-body">
                    <div className="alert-location">
                      <FaMapMarkerAlt />
                      <span>{alert.location}</span>
                    </div>
                    <div className="alert-details">
                      <div className="detail-item">
                        <span className="detail-label">Status:</span>
                        <span className={`detail-value status-${alert.status.toLowerCase().replace(' ', '-')}`}>
                          {alert.status}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="alert-actions">
                    {alert.status === 'Pending' ? (
                      <button 
                        className="btn-dispatch"
                        onClick={() => handleDispatch('AMB-101', alert.id)}
                      >
                        <FaLocationArrow /> Dispatch
                      </button>
                    ) : (
                      <button className="btn-track"><FaCrosshairs /> Track</button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Traffic Monitoring */}
          <div className="traffic-monitoring-container">
            <div className="traffic-header">
              <h3><FaTraffic /> Real-time Traffic</h3>
              <div className="traffic-summary">
                <div className="summary-item">
                  <span className="summary-label">Overall:</span>
                  <span className={`summary-value ${realTimeData.trafficDensity > 70 ? 'high' : realTimeData.trafficDensity > 40 ? 'medium' : 'low'}`}>
                    {realTimeData.trafficDensity > 70 ? 'Heavy' : realTimeData.trafficDensity > 40 ? 'Moderate' : 'Light'}
                  </span>
                </div>
              </div>
            </div>
            <div className="traffic-zones-list">
              {trafficZones.map((zone, index) => (
                <div key={index} className="traffic-zone-item">
                  <div className="zone-info">
                    <div className="zone-name">{zone.zone}</div>
                    <div className="zone-details">
                      <span className="detail">Avg: {zone.avgSpeed}</span>
                    </div>
                  </div>
                  <div className="zone-visual">
                    <div className="traffic-bar">
                      <div 
                        className={`traffic-level ${zone.level > 70 ? 'high' : zone.level > 40 ? 'medium' : 'low'}`}
                        style={{ width: `${zone.level}%` }}
                      ></div>
                    </div>
                    <div className="zone-level">{zone.level}%</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Ambulance Status */}
          <div className="ambulance-status-container">
            <div className="ambulance-header">
              <h3><FaAmbulance /> Active Ambulances</h3>
              <div className="live-indicator">
                <span className="pulse-dot"></span>
                LIVE
              </div>
            </div>
            <div className="ambulance-grid">
              {ambulanceStatus.slice(0, 4).map((amb, index) => (
                <div key={index} className={`ambulance-card ${amb.status.toLowerCase().replace(' ', '-')}`}>
                  <div className="ambulance-header">
                    <div className="ambulance-id">{amb.id}</div>
                    <div className={`status-badge ${amb.status.toLowerCase().replace(' ', '-')}`}>
                      {amb.status}
                    </div>
                  </div>
                  <div className="ambulance-details">
                    <div className="detail-row">
                      <span className="detail-label">Location:</span>
                      <span className="detail-value">{amb.location}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">ETA:</span>
                      <span className="detail-value">{amb.eta}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* System Metrics */}
      <div className="system-metrics-container">
        <div className="metrics-header">
          <h3><FaServer /> System Performance</h3>
        </div>
        <div className="metrics-grid">
          {systemMetrics.map((metric, index) => (
            <div key={index} className="metric-card">
              <div className="metric-header">
                <h4>{metric.name}</h4>
                <div className={`metric-trend ${metric.trend}`}>
                  {metric.trend === 'up' ? '↑' : metric.trend === 'down' ? '↓' : '→'}
                </div>
              </div>
              <div className="metric-value">
                {metric.value}<span className="unit">{metric.unit}</span>
              </div>
              <div className="metric-progress">
                <div className="progress-bar">
                  <div 
                    className="progress-fill"
                    style={{ width: `${(metric.value / metric.target) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderReportsView = () => (
    <div className="reports-view">
      <div className="view-header">
        <h2><FaChartBar /> Reports & Analytics</h2>
        <div className="header-actions">
          <button className="btn-filter">
            <FaFilter /> Filter
          </button>
          <button className="btn-add" onClick={handleGenerateReport}>
            <FaPlus /> Generate Report
          </button>
        </div>
      </div>

      {/* Reports Summary */}
      <div className="reports-summary">
        <div className="summary-cards">
          <div className="summary-card">
            <div className="summary-icon">
              <FaFileAlt />
            </div>
            <div className="summary-content">
              <h4>Total Reports</h4>
              <div className="summary-value">{reportStats.total}</div>
            </div>
          </div>

          <div className="summary-card">
            <div className="summary-icon">
              <FaDownload />
            </div>
            <div className="summary-content">
              <h4>Total Downloads</h4>
              <div className="summary-value">{reportStats.totalDownloads}</div>
            </div>
          </div>

          <div className="summary-card">
            <div className="summary-icon">
              <FaDatabase />
            </div>
            <div className="summary-content">
              <h4>Average Size</h4>
              <div className="summary-value">{reportStats.avgSize} MB</div>
            </div>
          </div>

          <div className="summary-card">
            <div className="summary-icon">
              <FaCheckCircle />
            </div>
            <div className="summary-content">
              <h4>Published</h4>
              <div className="summary-value">{reportStats.published}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Report Type Filters */}
      <div className="report-filters">
        <div className="filter-header">
          <h4>Report Categories</h4>
          <select 
            className="date-range-select"
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
          >
            <option value="last7days">Last 7 Days</option>
            <option value="last30days">Last 30 Days</option>
            <option value="last90days">Last 90 Days</option>
            <option value="custom">Custom Range</option>
          </select>
        </div>
        
        <div className="filter-categories">
          {reportTypes.map(type => (
            <button
              key={type.id}
              className={`filter-category ${reportFilter === type.id ? 'active' : ''}`}
              onClick={() => setReportFilter(type.id)}
              style={{ '--type-color': type.color }}
            >
              <div className="category-icon"></div>
              <div className="category-content">
                <span className="category-name">{type.label}</span>
                <span className="category-count">{type.count}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Reports Table */}
      <div className="reports-table-container">
        <div className="table-header">
          <h3>All Reports</h3>
          <div className="table-controls">
            <div className="search-box">
              <FaSearch />
              <input type="text" placeholder="Search reports..." />
            </div>
            <button className="btn-export">
              <FaFileExcel /> Export
            </button>
          </div>
        </div>

        <div className="reports-table">
          <div className="table-head">
            <div 
              className="table-head-cell sortable"
              onClick={() => handleSort('title')}
            >
              <span>Report Title</span>
              {sortBy === 'title' && (
                <FaSort className={sortOrder === 'asc' ? 'asc' : 'desc'} />
              )}
            </div>
            <div 
              className="table-head-cell sortable"
              onClick={() => handleSort('date')}
            >
              <span>Date</span>
              {sortBy === 'date' && (
                <FaSort className={sortOrder === 'asc' ? 'asc' : 'desc'} />
              )}
            </div>
            <div className="table-head-cell">Type</div>
            <div className="table-head-cell">Status</div>
            <div 
              className="table-head-cell sortable"
              onClick={() => handleSort('downloads')}
            >
              <span>Downloads</span>
              {sortBy === 'downloads' && (
                <FaSort className={sortOrder === 'asc' ? 'asc' : 'desc'} />
              )}
            </div>
            <div className="table-head-cell">Size</div>
            <div className="table-head-cell">Actions</div>
          </div>

          <div className="table-body">
            {filteredReports.map(report => (
              <div key={report.id} className="table-row">
                <div className="table-cell">
                  <div className="report-title">
                    <div className="report-icon">
                      <FaFileAlt />
                    </div>
                    <div className="report-info">
                      <h4>{report.title}</h4>
                      <p className="report-description">{report.description}</p>
                    </div>
                  </div>
                </div>
                
                <div className="table-cell">
                  <div className="report-date">
                    <FaCalendar />
                    <span>{report.date}</span>
                  </div>
                </div>
                
                <div className="table-cell">
                  <span className={`report-type type-${report.type}`}>
                    {report.type.charAt(0).toUpperCase() + report.type.slice(1)}
                  </span>
                </div>
                
                <div className="table-cell">
                  <span className={`report-status status-${report.status}`}>
                    {report.status.charAt(0).toUpperCase() + report.status.slice(1)}
                  </span>
                </div>
                
                <div className="table-cell">
                  <div className="download-count">
                    <FaDownload />
                    <span>{report.downloads}</span>
                  </div>
                </div>
                
                <div className="table-cell">
                  <span className="report-size">{report.size}</span>
                </div>
                
                <div className="table-cell">
                  <div className="report-actions">
                    <button 
                      className="btn-action"
                      onClick={() => handlePreviewReport(report.id)}
                      title="Preview"
                    >
                      <FaEye />
                    </button>
                    <button 
                      className="btn-action"
                      onClick={() => handleDownloadReport(report.id)}
                      title="Download"
                    >
                      <FaDownload />
                    </button>
                    <button 
                      className="btn-action"
                      onClick={() => handleDownloadReport(report.id)}
                      title="Share"
                    >
                      <FaShareAlt />
                    </button>
                    <button 
                      className="btn-action"
                      onClick={() => handleDownloadReport(report.id)}
                      title="Print"
                    >
                      <FaPrint />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderAmbulancesView = () => (
    <div className="full-view">
      <div className="view-header">
        <h2><FaAmbulance /> Ambulance Fleet</h2>
        <div className="header-actions">
          <button className="btn-add"><FaPlus /> Add Ambulance</button>
        </div>
      </div>
      <div className="view-content">
        <div className="fleet-overview">
          <h3>Fleet Overview</h3>
          <p>Real-time tracking and management of all ambulance units.</p>
        </div>
      </div>
    </div>
  );

  const renderHospitalsView = () => (
    <div className="full-view">
      <div className="view-header">
        <h2><FaHospital /> Hospital Integration</h2>
      </div>
      <div className="view-content">
        <div className="hospitals-overview">
          <h3>Connected Hospitals</h3>
          <p>Monitor hospital capacities and emergency room status.</p>
        </div>
      </div>
    </div>
  );

  const renderTrafficView = () => (
    <div className="full-view">
      <div className="view-header">
        <h2><FaTraffic /> Traffic Control</h2>
      </div>
      <div className="view-content">
        <div className="traffic-overview">
          <h3>Live Traffic Monitoring</h3>
          <p>Real-time traffic monitoring and route optimization.</p>
        </div>
      </div>
    </div>
  );

  const renderMapView = () => (
    <div className="full-view">
      <div className="view-header">
        <h2><FaMapMarkedAlt /> Live Dispatch Map</h2>
      </div>
      <div className="view-content">
        <div className="map-placeholder">
          <div className="map-overlay">
            <h3>Live Map Integration</h3>
            <p>Real-time GPS tracking of all emergency vehicles</p>
          </div>
        </div>
      </div>
    </div>
  );

  // Main Render Function
  const renderContent = () => {
    switch(activeView) {
      case 'dashboard':
        return renderDashboardView();
      case 'reports':
        return renderReportsView();
      case 'ambulances':
        return renderAmbulancesView();
      case 'hospitals':
        return renderHospitalsView();
      case 'traffic':
        return renderTrafficView();
      case 'map':
        return renderMapView();
      default:
        return (
          <div className="dashboard-content">
            <div className="coming-soon">
              <h2>Feature Coming Soon</h2>
              <p>This section is under development.</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className={`dashboard-container ${darkMode ? 'dark-mode' : ''}`}>
      {/* Mobile Overlay */}
      {isMobile && isSidebarOpen && (
        <div className="sidebar-overlay active" onClick={() => setIsSidebarOpen(false)}></div>
      )}

      {/* Sidebar */}
      <aside className={`admin-sidebar ${isSidebarOpen ? 'open' : 'closed'} ${isMobile ? 'mobile' : ''}`}>
        <div className="sidebar-header">
          <div className="logo">
            <div className="logo-icon">
              <FaAmbulance />
            </div>
            {isSidebarOpen && (
              <div className="logo-text">
                <span className="logo-main">SMART</span>
                <span className="logo-sub">DISPATCH</span>
              </div>
            )}
          </div>
          <button 
            className="sidebar-toggle"
            onClick={toggleSidebar}
          >
            {isSidebarOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        <div className="user-profile">
          <div className="avatar">
            <FaUserMd />
          </div>
          {isSidebarOpen && (
            <div className="user-info">
              <h4>Control Center</h4>
              <p>Administrator</p>
              <div className="user-status">
                <span className="status-dot active"></span>
                <span className="status-text">Online</span>
              </div>
            </div>
          )}
        </div>

        <nav className="sidebar-nav">
          <button 
            className={`nav-item ${activeView === 'dashboard' ? 'active' : ''}`}
            onClick={() => handleViewChange('dashboard')}
          >
            <span className="nav-icon"><FaTachometerAlt /></span>
            {isSidebarOpen && <span className="nav-label">Dashboard</span>}
          </button>

          <button 
            className={`nav-item ${activeView === 'ambulances' ? 'active' : ''}`}
            onClick={() => handleViewChange('ambulances')}
          >
            <span className="nav-icon"><FaAmbulance /></span>
            {isSidebarOpen && (
              <>
                <span className="nav-label">Ambulances</span>
                <span className="nav-badge">{realTimeData.availableAmbulances}</span>
              </>
            )}
          </button>

          <button 
            className={`nav-item ${activeView === 'hospitals' ? 'active' : ''}`}
            onClick={() => handleViewChange('hospitals')}
          >
            <span className="nav-icon"><FaHospital /></span>
            {isSidebarOpen && <span className="nav-label">Hospitals</span>}
          </button>

          <button 
            className={`nav-item ${activeView === 'traffic' ? 'active' : ''}`}
            onClick={() => handleViewChange('traffic')}
          >
            <span className="nav-icon"><FaTraffic /></span>
            {isSidebarOpen && (
              <>
                <span className="nav-label">Traffic</span>
                <span className="nav-badge live">LIVE</span>
              </>
            )}
          </button>

          <button 
            className={`nav-item ${activeView === 'map' ? 'active' : ''}`}
            onClick={() => handleViewChange('map')}
          >
            <span className="nav-icon"><FaMapMarkedAlt /></span>
            {isSidebarOpen && <span className="nav-label">Live Map</span>}
          </button>

          <div className="nav-divider"></div>

          <button 
            className={`nav-item ${activeView === 'history' ? 'active' : ''}`}
            onClick={() => handleViewChange('history')}
          >
            <span className="nav-icon"><FaHistory /></span>
            {isSidebarOpen && <span className="nav-label">History</span>}
          </button>

          <button 
            className={`nav-item ${activeView === 'reports' ? 'active' : ''}`}
            onClick={() => handleViewChange('reports')}
          >
            <span className="nav-icon"><FaChartBar /></span>
            {isSidebarOpen && (
              <>
                <span className="nav-label">Reports</span>
                <span className="nav-badge">{reportStats.total}</span>
              </>
            )}
          </button>

          <div className="nav-divider"></div>

          <button className="nav-item">
            <span className="nav-icon"><FaBell /></span>
            {isSidebarOpen && (
              <>
                <span className="nav-label">Alerts</span>
                <span className="nav-badge alert">{realTimeData.activeEmergencies}</span>
              </>
            )}
          </button>

          <button className="nav-item">
            <span className="nav-icon"><FaShieldAlt /></span>
            {isSidebarOpen && <span className="nav-label">Security</span>}
          </button>

          <button className="nav-item">
            <span className="nav-icon"><FaCog /></span>
            {isSidebarOpen && <span className="nav-label">Settings</span>}
          </button>
        </nav>

        <div className="sidebar-footer">
          {isSidebarOpen && (
            <div className="system-status">
              <div className="status-indicator">
                <div className="status-dot active"></div>
                <span className="status-text">System: Operational</span>
              </div>
              <span className="status-subtext">Uptime: 99.9%</span>
            </div>
          )}
          <button className="logout-btn">
            <FaSignOutAlt />
            {isSidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className={`main-content ${!isSidebarOpen && !isMobile ? 'expanded' : ''}`}>
        <header className="top-bar">
          <div className="top-bar-left">
            {isMobile && (
              <button className="mobile-menu-toggle" onClick={toggleSidebar}>
                <FaBars />
              </button>
            )}
            <h1>Smart Dispatch System</h1>
            <div className="breadcrumb">
              <span>Dashboard</span>
              <FaChevronRight />
              <span className="current">{activeView.charAt(0).toUpperCase() + activeView.slice(1)}</span>
            </div>
          </div>

          <div className="top-bar-right">
            <div className="notifications">
              <button className="notification-btn">
                <FaBell />
                <span className="notification-count">{realTimeData.activeEmergencies}</span>
              </button>
            </div>

            <button 
              className="dark-mode-toggle"
              onClick={() => setDarkMode(!darkMode)}
            >
              {darkMode ? '☀️ Light' : '🌙 Dark'}
            </button>

            <div className="user-menu">
              <div className="user-avatar">
                <FaUser />
              </div>
              <div className="user-details">
                <span className="user-name">Admin</span>
                <span className="user-role">Control Center</span>
              </div>
            </div>
          </div>
        </header>

        {renderContent()}

        <footer className="dashboard-footer">
          <div className="footer-left">
            <span>© 2024 Smart Dispatch v2.1</span>
          </div>
          <div className="footer-right">
            <span><FaServer /> System Uptime: 99.9%</span>
            <span><FaDatabase /> Last sync: {currentTime.toLocaleTimeString()}</span>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default SmartAmbulanceDashboard;