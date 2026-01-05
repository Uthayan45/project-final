// src/components/tracking/LiveTracking.jsx
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './LiveTracking.css';
import {
  FaMap,
  FaAmbulance,
  FaHospital,
  FaMapMarkerAlt,
  FaClock,
  FaUserMd,
  FaSearch,
  FaFilter,
  FaSort,
  FaExpand,
  FaCompress,
  FaPlus,
  FaMinus,
  FaCrosshairs,
  FaLayerGroup,
  FaEye,
  FaEyeSlash,
  FaBell,
  FaSync,
  FaPlay,
  FaPause,
  FaHistory,
  FaCalendarAlt,
  FaDownload,
  FaPrint,
  FaCog,
  FaRoute,
  FaCar,
  FaUsers,
  FaFirstAid,
  FaPhone,
  FaVideo,
  FaMicrophone,
  FaVolumeUp,
  FaVolumeMute,
  FaSatellite,
  FaStreetView,
  FaGlobeAmericas,
  FaLocationArrow,
  FaTrafficLight,
  FaExclamationTriangle,
  FaHeartbeat,
  FaStethoscope,
  FaBed,
  FaProcedures,
  FaTachometerAlt,
  FaBatteryFull,
  FaSignal,
  FaWifi,
  FaCloud,
  FaSun,
  FaCloudRain,
  FaSnowflake,
  FaWind,
  FaThermometerHalf,
  FaCompass,
  FaStopwatch,
  FaChartLine,
  FaDatabase,
  FaShare,
  FaCopy,
  FaBookmark,
  FaFlag,
  FaPencilAlt,
  FaTrash,
  FaArrowRight,
  FaArrowLeft,
  FaPauseCircle,
  FaPlayCircle,
  FaStopCircle,
  FaUndo,
  FaRedo,
  FaCamera,
  FaMapPin,
  FaRoad,
  FaMountain,
  FaWater,
  FaTree,
  FaBuilding,
  FaHome,
  FaSchool,
  FaShoppingCart,
  FaUtensils,
  FaGasPump,
  FaParking,
  FaTrain,
  FaBus,
  FaPlane,
  FaShip,
  FaMotorcycle,
  FaBicycle,
  FaWalking,
  FaWheelchair,
  FaChild,
  FaDog,
  FaCat,
  FaCrow,
  FaFeatherAlt,
  FaTimes,
  FaChevronDown,
  FaChevronUp,
  FaBars
} from 'react-icons/fa';

const LiveTracking = () => {
  const navigate = useNavigate();
  const simulationRef = useRef(null);
  const mapRef = useRef(null);
  const mainContentRef = useRef(null);
  const rightPanelRef = useRef(null);
  
  // Ambulance Tracking Data
  const [ambulances, setAmbulances] = useState([
    {
      id: "AMB-101",
      type: "ALS",
      status: "enroute",
      color: "orange",
      currentLocation: { lat: 12.9716, lng: 77.5946 },
      destination: { lat: 12.9784, lng: 77.6408 },
      speed: "65 km/h",
      heading: "NE",
      crew: 2,
      equipment: ["AED", "Oxygen", "Monitor"],
      patient: "John Smith",
      condition: "Cardiac Arrest",
      eta: "8 min",
      distance: "4.2 km",
      lastUpdate: new Date().toISOString(),
      route: "Highway 101",
      traffic: "Moderate",
      signal: "Strong",
      battery: "85%",
      temperature: "22°C",
      alerts: [],
      history: []
    },
    {
      id: "AMB-102",
      type: "BLS",
      status: "available",
      color: "green",
      currentLocation: { lat: 12.9856, lng: 77.6256 },
      destination: null,
      speed: "0 km/h",
      heading: "N",
      crew: 2,
      equipment: ["Basic", "Oxygen"],
      patient: null,
      condition: null,
      eta: "N/A",
      distance: "N/A",
      lastUpdate: new Date(Date.now() - 300000).toISOString(),
      route: "Station 1",
      traffic: "Light",
      signal: "Strong",
      battery: "95%",
      temperature: "24°C",
      alerts: [],
      history: []
    },
    {
      id: "AMB-103",
      type: "SCTU",
      status: "at_hospital",
      color: "purple",
      currentLocation: { lat: 12.9784, lng: 77.6408 },
      destination: null,
      speed: "0 km/h",
      heading: "S",
      crew: 4,
      equipment: ["ICU", "Ventilator", "Monitor"],
      patient: "Sarah Johnson",
      condition: "Trauma",
      eta: "N/A",
      distance: "N/A",
      lastUpdate: new Date(Date.now() - 600000).toISOString(),
      route: "City General Hospital",
      traffic: "Light",
      signal: "Medium",
      battery: "75%",
      temperature: "23°C",
      alerts: ["Patient Transfer"],
      history: []
    },
    {
      id: "AMB-104",
      type: "HEMS",
      status: "enroute",
      color: "blue",
      currentLocation: { lat: 12.9352, lng: 77.6245 },
      destination: { lat: 12.9456, lng: 77.6356 },
      speed: "120 km/h",
      heading: "SE",
      crew: 3,
      equipment: ["Air", "Advanced"],
      patient: "Michael Chen",
      condition: "Critical Trauma",
      eta: "15 min",
      distance: "25 km",
      lastUpdate: new Date(Date.now() - 900000).toISOString(),
      route: "Air Route 1",
      traffic: "Clear",
      signal: "Strong",
      battery: "90%",
      temperature: "20°C",
      alerts: ["Air Transport"],
      history: []
    },
    {
      id: "AMB-105",
      type: "ALS",
      status: "returning",
      color: "cyan",
      currentLocation: { lat: 12.9654, lng: 77.6157 },
      destination: { lat: 12.9856, lng: 77.6256 },
      speed: "50 km/h",
      heading: "NW",
      crew: 2,
      equipment: ["AED", "Drugs"],
      patient: null,
      condition: null,
      eta: "12 min",
      distance: "8.5 km",
      lastUpdate: new Date(Date.now() - 1200000).toISOString(),
      route: "River Road",
      traffic: "Light",
      signal: "Weak",
      battery: "65%",
      temperature: "25°C",
      alerts: ["Return to Base"],
      history: []
    },
    {
      id: "AMB-106",
      type: "BLS",
      status: "maintenance",
      color: "gray",
      currentLocation: { lat: 12.9956, lng: 77.6056 },
      destination: null,
      speed: "0 km/h",
      heading: "E",
      crew: 0,
      equipment: [],
      patient: null,
      condition: null,
      eta: "N/A",
      distance: "N/A",
      lastUpdate: new Date(Date.now() - 1800000).toISOString(),
      route: "Service Center",
      traffic: "N/A",
      signal: "Offline",
      battery: "10%",
      temperature: "26°C",
      alerts: ["Maintenance"],
      history: []
    }
  ]);

  // Hospital Data
  const [hospitals, setHospitals] = useState([
    {
      id: 1,
      name: "City General Hospital",
      location: { lat: 12.9784, lng: 77.6408 },
      status: "available",
      beds: { total: 500, available: 45 },
      icu: { total: 50, available: 8 },
      eta: "8 min",
      distance: "3.2 km",
      specialties: ["Trauma", "Cardiology", "Neurology"],
      contact: "+1-555-1234"
    },
    {
      id: 2,
      name: "Metro Medical Center",
      location: { lat: 12.9456, lng: 77.6356 },
      status: "moderate",
      beds: { total: 350, available: 32 },
      icu: { total: 35, available: 5 },
      eta: "12 min",
      distance: "4.1 km",
      specialties: ["Pediatrics", "Orthopedics"],
      contact: "+1-555-5678"
    },
    {
      id: 3,
      name: "Unity Specialty Hospital",
      location: { lat: 12.9352, lng: 77.6245 },
      status: "critical",
      beds: { total: 200, available: 12 },
      icu: { total: 25, available: 3 },
      eta: "15 min",
      distance: "5.5 km",
      specialties: ["Oncology", "Transplant"],
      contact: "+1-555-9012"
    }
  ]);

  // Traffic Data
  const [trafficData, setTrafficData] = useState([
    { id: 1, route: "Highway 101", status: "heavy", location: { lat: 12.9756, lng: 77.6308 } },
    { id: 2, route: "Main Street", status: "moderate", location: { lat: 12.9654, lng: 77.6257 } },
    { id: 3, route: "River Road", status: "light", location: { lat: 12.9556, lng: 77.6208 } }
  ]);

  // UI State
  const [selectedAmbulance, setSelectedAmbulance] = useState(null);
  const [selectedHospital, setSelectedHospital] = useState(null);
  const [viewMode, setViewMode] = useState('standard');
  const [mapZoom, setMapZoom] = useState(13);
  const [mapCenter, setMapCenter] = useState({ lat: 12.9716, lng: 77.5946 });
  const [isSimulationActive, setIsSimulationActive] = useState(false);
  const [isTrackingActive, setIsTrackingActive] = useState(true);
  const [showAmbulances, setShowAmbulances] = useState(true);
  const [showHospitals, setShowHospitals] = useState(true);
  const [showTraffic, setShowTraffic] = useState(true);
  const [showRoutes, setShowRoutes] = useState(true);
  const [showHeatmap, setShowHeatmap] = useState(false);
  const [showGrid, setShowGrid] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [timeRange, setTimeRange] = useState('realtime');
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [isPlaybackActive, setIsPlaybackActive] = useState(false);
  const [isMobileView, setIsMobileView] = useState(window.innerWidth < 768);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [activePanel, setActivePanel] = useState('map');

  // Communication State
  const [isCallActive, setIsCallActive] = useState(false);
  const [isMicMuted, setIsMicMuted] = useState(false);
  const [isAudioMuted, setIsAudioMuted] = useState(false);
  const [isVideoActive, setIsVideoActive] = useState(false);

  // Statistics
  const [statistics, setStatistics] = useState({
    totalAmbulances: 0,
    activeAmbulances: 0,
    averageSpeed: "0 km/h",
    totalDistance: "0 km",
    responseTime: "8.5 min"
  });

  // Route Calculation
  const [routes, setRoutes] = useState([
    {
      id: 1,
      ambulanceId: "AMB-101",
      from: { lat: 12.9716, lng: 77.5946 },
      to: { lat: 12.9784, lng: 77.6408 },
      distance: "4.2 km",
      duration: "8 min",
      traffic: "Moderate",
      waypoints: [
        { lat: 12.9736, lng: 77.6006 },
        { lat: 12.9764, lng: 77.6208 },
        { lat: 12.9774, lng: 77.6358 }
      ]
    }
  ]);

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobileView(mobile);
      if (!mobile) {
        setShowMobileMenu(false);
        setActivePanel('map');
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Calculate statistics
  useEffect(() => {
    const activeAmbs = ambulances.filter(a => 
      a.status === 'enroute' || a.status === 'returning'
    );
    
    const stats = {
      totalAmbulances: ambulances.length,
      activeAmbulances: activeAmbs.length,
      averageSpeed: `${Math.round(activeAmbs.reduce((sum, amb) => {
        const speed = parseInt(amb.speed) || 0;
        return sum + speed;
      }, 0) / Math.max(activeAmbs.length, 1))} km/h`,
      totalDistance: `${Math.round(activeAmbs.reduce((sum, amb) => {
        const dist = parseFloat(amb.distance) || 0;
        return sum + dist;
      }, 0) * 10) / 10} km`,
      responseTime: "8.5 min"
    };
    setStatistics(stats);
  }, [ambulances]);

  // Simulation effect
  useEffect(() => {
    if (isSimulationActive) {
      simulationRef.current = setInterval(() => {
        setAmbulances(prev => prev.map(ambulance => {
          if (ambulance.status === 'enroute' || ambulance.status === 'returning') {
            const speed = parseInt(ambulance.speed) || 0;
            const moveDistance = speed / 3600;
            
            if (ambulance.destination) {
              const currentLat = ambulance.currentLocation.lat;
              const currentLng = ambulance.currentLocation.lng;
              const destLat = ambulance.destination.lat;
              const destLng = ambulance.destination.lng;
              
              const latDiff = destLat - currentLat;
              const lngDiff = destLng - currentLng;
              const distance = Math.sqrt(latDiff * latDiff + lngDiff * lngDiff);
              
              if (distance < 0.001) {
                return {
                  ...ambulance,
                  status: ambulance.status === 'enroute' ? 'at_hospital' : 'available',
                  speed: "0 km/h",
                  eta: "N/A",
                  distance: "0 km",
                  lastUpdate: new Date().toISOString()
                };
              }
              
              const moveRatio = moveDistance / distance;
              const newLat = currentLat + latDiff * moveRatio;
              const newLng = currentLng + lngDiff * moveRatio;
              
              const newDistance = Math.sqrt(
                Math.pow(destLat - newLat, 2) + Math.pow(destLng - newLng, 2)
              ) * 111;
              const newEta = Math.round((newDistance / speed) * 60);
              
              return {
                ...ambulance,
                currentLocation: { lat: newLat, lng: newLng },
                distance: `${newDistance.toFixed(1)} km`,
                eta: `${newEta} min`,
                lastUpdate: new Date().toISOString(),
                history: [...ambulance.history, {
                  time: new Date().toISOString(),
                  location: { lat: newLat, lng: newLng },
                  speed: ambulance.speed
                }].slice(-100)
              };
            }
          }
          
          return {
            ...ambulance,
            lastUpdate: new Date().toISOString()
          };
        }));
      }, 1000);
    } else {
      if (simulationRef.current) {
        clearInterval(simulationRef.current);
      }
    }
    
    return () => {
      if (simulationRef.current) {
        clearInterval(simulationRef.current);
      }
    };
  }, [isSimulationActive]);

  // Filter ambulances
  const filteredAmbulances = ambulances.filter(ambulance => {
    if (filterStatus !== 'all' && ambulance.status !== filterStatus) return false;
    if (searchQuery && !ambulance.id.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !ambulance.patient?.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    return true;
  });

  // Format time
  const formatTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  const formatRelativeTime = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins} min ago`;
    const diffHours = Math.floor(diffMins / 60);
    return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
  };

  // Get status color
  const getStatusColor = (status) => {
    switch(status) {
      case 'available': return 'success';
      case 'enroute': return 'warning';
      case 'at_hospital': return 'info';
      case 'returning': return 'primary';
      case 'on_call': return 'secondary';
      case 'maintenance': return 'danger';
      default: return 'dark';
    }
  };

  // Get status icon
  const getStatusIcon = (status) => {
    switch(status) {
      case 'available': return <FaAmbulance className="text-green-500" />;
      case 'enroute': return <FaAmbulance className="text-orange-500" />;
      case 'at_hospital': return <FaAmbulance className="text-purple-500" />;
      case 'returning': return <FaAmbulance className="text-cyan-500" />;
      case 'on_call': return <FaAmbulance className="text-blue-500" />;
      case 'maintenance': return <FaAmbulance className="text-gray-500" />;
      default: return <FaAmbulance />;
    }
  };

  // Handle ambulance selection
  const handleAmbulanceSelect = (ambulance) => {
    setSelectedAmbulance(ambulance);
    setSelectedHospital(null);
    setMapCenter(ambulance.currentLocation);
    setMapZoom(15);
    if (isMobileView) {
      setActivePanel('details');
      // Scroll to top when selecting ambulance
      if (rightPanelRef.current) {
        rightPanelRef.current.scrollTop = 0;
      }
    }
  };

  // Handle hospital selection
  const handleHospitalSelect = (hospital) => {
    setSelectedHospital(hospital);
    setSelectedAmbulance(null);
    setMapCenter(hospital.location);
    setMapZoom(14);
    if (isMobileView) {
      setActivePanel('details');
      // Scroll to top when selecting hospital
      if (rightPanelRef.current) {
        rightPanelRef.current.scrollTop = 0;
      }
    }
  };

  // Handle refresh
  const handleRefresh = () => {
    setAmbulances(prev => prev.map(amb => ({
      ...amb,
      lastUpdate: new Date().toISOString()
    })));
  };

  // Handle call action
  const handleCallAction = (action) => {
    switch(action) {
      case 'start':
        setIsCallActive(true);
        break;
      case 'end':
        setIsCallActive(false);
        setIsVideoActive(false);
        break;
      case 'mute':
        setIsMicMuted(!isMicMuted);
        break;
      case 'audio':
        setIsAudioMuted(!isAudioMuted);
        break;
      case 'video':
        setIsVideoActive(!isVideoActive);
        break;
    }
  };

  // Center map on selected ambulance
  const centerOnAmbulance = () => {
    if (selectedAmbulance) {
      setMapCenter(selectedAmbulance.currentLocation);
      setMapZoom(15);
    }
  };

  // Fit all ambulances in view
  const fitToBounds = () => {
    if (ambulances.length > 0) {
      const lats = ambulances.map(a => a.currentLocation.lat);
      const lngs = ambulances.map(a => a.currentLocation.lng);
      const centerLat = (Math.min(...lats) + Math.max(...lats)) / 2;
      const centerLng = (Math.min(...lngs) + Math.max(...lngs)) / 2;
      
      setMapCenter({ lat: centerLat, lng: centerLng });
      setMapZoom(12);
    }
  };

  // Toggle fullscreen
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
        setIsFullscreen(false);
      }
    }
  };

  // Handle fullscreen change
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  // Helper function to convert heading to angle
  const getHeadingAngle = (heading) => {
    const directions = {
      'N': 0,
      'NE': 45,
      'E': 90,
      'SE': 135,
      'S': 180,
      'SW': 225,
      'W': 270,
      'NW': 315
    };
    return directions[heading] || 0;
  };

  // Mobile navigation
  const MobileNavigation = () => (
    <div className="mobile-nav">
      <button 
        className={`nav-btn ${activePanel === 'map' ? 'active' : ''}`}
        onClick={() => setActivePanel('map')}
      >
        <FaMap />
        <span>Map</span>
      </button>
      <button 
        className={`nav-btn ${activePanel === 'details' ? 'active' : ''}`}
        onClick={() => setActivePanel('details')}
      >
        <FaAmbulance />
        <span>Details</span>
      </button>
      <button 
        className={`nav-btn ${activePanel === 'list' ? 'active' : ''}`}
        onClick={() => setActivePanel('list')}
      >
        <FaList />
        <span>List</span>
      </button>
      <button 
        className="nav-btn"
        onClick={() => setShowMobileMenu(!showMobileMenu)}
      >
        <FaBars />
        <span>Menu</span>
      </button>
    </div>
  );

  // FaList component
  const FaList = () => (
    <svg className="feather feather-list" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );

  // Render map with markers
  const renderMap = () => {
    return (
      <div className={`map-container ${isFullscreen ? 'fullscreen' : ''}`} ref={mapRef}>
        <div className="simulated-map">
          {/* Map grid */}
          {showGrid && (
            <div className="map-grid">
              {Array.from({ length: 10 }).map((_, i) => (
                <div key={`grid-h-${i}`} className="grid-line horizontal" style={{ '--i': i }}></div>
              ))}
              {Array.from({ length: 10 }).map((_, i) => (
                <div key={`grid-v-${i}`} className="grid-line vertical" style={{ '--i': i }}></div>
              ))}
            </div>
          )}
          
          {/* Heatmap */}
          {showHeatmap && (
            <div className="heatmap-overlay">
              <div className="heatmap-point" style={{ top: '30%', left: '40%' }}></div>
              <div className="heatmap-point" style={{ top: '45%', left: '55%' }}></div>
              <div className="heatmap-point" style={{ top: '60%', left: '65%' }}></div>
            </div>
          )}
          
          {/* Ambulance markers */}
          {showAmbulances && filteredAmbulances.map(ambulance => (
            <div
              key={ambulance.id}
              className={`map-marker ambulance status-${ambulance.status} ${selectedAmbulance?.id === ambulance.id ? 'selected' : ''}`}
              style={{
                left: `${((ambulance.currentLocation.lng - 77.5) * 100) + 50}%`,
                top: `${((ambulance.currentLocation.lat - 12.9) * 100) + 50}%`
              }}
              onClick={() => handleAmbulanceSelect(ambulance)}
            >
              <FaAmbulance />
              <div className="marker-pulse"></div>
              <div className="marker-tooltip">
                <div className="tooltip-header">
                  <strong>{ambulance.id}</strong>
                  <span className={`status-badge ${getStatusColor(ambulance.status)}`}>
                    {ambulance.status}
                  </span>
                </div>
                <div className="tooltip-body">
                  <div>Speed: {ambulance.speed}</div>
                  <div>ETA: {ambulance.eta}</div>
                  {ambulance.patient && <div>Patient: {ambulance.patient}</div>}
                </div>
              </div>
              
              {/* Heading indicator */}
              {(ambulance.status === 'enroute' || ambulance.status === 'returning') && (
                <div 
                  className="heading-indicator"
                  style={{ transform: `rotate(${getHeadingAngle(ambulance.heading)}deg)` }}
                >
                  <FaLocationArrow />
                </div>
              )}
            </div>
          ))}
          
          {/* Hospital markers */}
          {showHospitals && hospitals.map(hospital => (
            <div
              key={hospital.id}
              className={`map-marker hospital status-${hospital.status} ${selectedHospital?.id === hospital.id ? 'selected' : ''}`}
              style={{
                left: `${((hospital.location.lng - 77.5) * 100) + 50}%`,
                top: `${((hospital.location.lat - 12.9) * 100) + 50}%`
              }}
              onClick={() => handleHospitalSelect(hospital)}
            >
              <FaHospital />
              <div className="marker-tooltip">
                <div className="tooltip-header">
                  <strong>{hospital.name}</strong>
                  <span className={`status-badge ${hospital.status}`}>
                    {hospital.status}
                  </span>
                </div>
                <div className="tooltip-body">
                  <div>Beds: {hospital.beds.available}/{hospital.beds.total}</div>
                  <div>ICU: {hospital.icu.available}/{hospital.icu.total}</div>
                  <div>ETA: {hospital.eta}</div>
                </div>
              </div>
            </div>
          ))}
          
          {/* Traffic markers */}
          {showTraffic && trafficData.map(traffic => (
            <div
              key={traffic.id}
              className={`map-marker traffic status-${traffic.status}`}
              style={{
                left: `${((traffic.location.lng - 77.5) * 100) + 50}%`,
                top: `${((traffic.location.lat - 12.9) * 100) + 50}%`
              }}
            >
              <FaTrafficLight />
              <div className="marker-tooltip">
                <div className="tooltip-header">
                  <strong>{traffic.route}</strong>
                  <span className={`status-badge ${traffic.status}`}>
                    {traffic.status}
                  </span>
                </div>
              </div>
            </div>
          ))}
          
          {/* Map center indicator */}
          <div className="map-center-indicator">
            <FaCrosshairs />
          </div>
        </div>
        
        {/* Map controls overlay */}
        <div className="map-controls-overlay">
          {/* Zoom controls */}
          <div className="zoom-controls">
            <button onClick={() => setMapZoom(prev => Math.min(prev + 1, 20))}>
              <FaPlus />
            </button>
            <button onClick={() => setMapZoom(prev => Math.max(prev - 1, 1))}>
              <FaMinus />
            </button>
            <button onClick={centerOnAmbulance} disabled={!selectedAmbulance}>
              <FaCrosshairs />
            </button>
            <button onClick={fitToBounds}>
              <FaExpand />
            </button>
          </div>
          
          {/* View controls */}
          <div className="view-controls">
            <button 
              className={`view-btn ${viewMode === 'standard' ? 'active' : ''}`}
              onClick={() => setViewMode('standard')}
            >
              Standard
            </button>
            <button 
              className={`view-btn ${viewMode === 'satellite' ? 'active' : ''}`}
              onClick={() => setViewMode('satellite')}
            >
              <FaSatellite /> Satellite
            </button>
            <button 
              className={`view-btn ${viewMode === 'terrain' ? 'active' : ''}`}
              onClick={() => setViewMode('terrain')}
            >
              <FaMountain /> Terrain
            </button>
          </div>
          
          {/* Layer controls */}
          <div className="layer-controls">
            <button 
              className={`layer-btn ${showAmbulances ? 'active' : ''}`}
              onClick={() => setShowAmbulances(!showAmbulances)}
            >
              <FaAmbulance /> Ambulances
            </button>
            <button 
              className={`layer-btn ${showHospitals ? 'active' : ''}`}
              onClick={() => setShowHospitals(!showHospitals)}
            >
              <FaHospital /> Hospitals
            </button>
            <button 
              className={`layer-btn ${showTraffic ? 'active' : ''}`}
              onClick={() => setShowTraffic(!showTraffic)}
            >
              <FaTrafficLight /> Traffic
            </button>
            <button 
              className={`layer-btn ${showRoutes ? 'active' : ''}`}
              onClick={() => setShowRoutes(!showRoutes)}
            >
              <FaRoute /> Routes
            </button>
          </div>
        </div>
        
        {/* Map attribution */}
        <div className="map-attribution">
          <span>© SmartDispatch Live Tracking</span>
          <span>Last update: {formatTime(new Date().toISOString())}</span>
        </div>
      </div>
    );
  };

  // Render details panel
  const renderDetailsPanel = () => {
    if (selectedAmbulance) {
      return (
        <div className="details-panel ambulance-details">
          <div className="panel-header">
            <h3>
              <FaAmbulance /> {selectedAmbulance.id} - Details
            </h3>
            <div className="panel-actions">
              <button onClick={() => setSelectedAmbulance(null)}>
                <FaTimes />
              </button>
            </div>
          </div>
          
          <div className="panel-content">
            <div className="detail-section">
              <h4>Status & Location</h4>
              <div className="detail-grid">
                <div className="detail-item">
                  <span className="label">Status:</span>
                  <span className={`value status-${selectedAmbulance.status}`}>
                    {selectedAmbulance.status.toUpperCase()}
                  </span>
                </div>
                <div className="detail-item">
                  <span className="label">Speed:</span>
                  <span className="value">{selectedAmbulance.speed}</span>
                </div>
                <div className="detail-item">
                  <span className="label">Heading:</span>
                  <span className="value">{selectedAmbulance.heading}</span>
                </div>
                <div className="detail-item">
                  <span className="label">ETA:</span>
                  <span className="value">{selectedAmbulance.eta}</span>
                </div>
                <div className="detail-item">
                  <span className="label">Distance:</span>
                  <span className="value">{selectedAmbulance.distance}</span>
                </div>
                <div className="detail-item">
                  <span className="label">Last Update:</span>
                  <span className="value">{formatRelativeTime(selectedAmbulance.lastUpdate)}</span>
                </div>
              </div>
            </div>
            
            {selectedAmbulance.patient && (
              <div className="detail-section">
                <h4>Patient Information</h4>
                <div className="detail-grid">
                  <div className="detail-item">
                    <span className="label">Patient:</span>
                    <span className="value">{selectedAmbulance.patient}</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Condition:</span>
                    <span className="value">{selectedAmbulance.condition}</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Crew:</span>
                    <span className="value">{selectedAmbulance.crew} personnel</span>
                  </div>
                </div>
              </div>
            )}
            
            <div className="detail-section">
              <h4>Equipment</h4>
              <div className="equipment-list">
                {selectedAmbulance.equipment.map((item, index) => (
                  <span key={index} className="equipment-tag">{item}</span>
                ))}
              </div>
            </div>
          </div>
          
          <div className="panel-footer">
            <div className="action-buttons">
              <button className="action-btn primary">
                <FaRoute /> Re-route
              </button>
              <button className="action-btn">
                <FaBell /> Alert
              </button>
              <button className="action-btn">
                <FaPhone /> Call
              </button>
            </div>
          </div>
        </div>
      );
    } else if (selectedHospital) {
      return (
        <div className="details-panel hospital-details">
          <div className="panel-header">
            <h3>
              <FaHospital /> {selectedHospital.name}
            </h3>
            <div className="panel-actions">
              <button onClick={() => setSelectedHospital(null)}>
                <FaTimes />
              </button>
            </div>
          </div>
          
          <div className="panel-content">
            <div className="detail-section">
              <h4>Hospital Status</h4>
              <div className="detail-grid">
                <div className="detail-item">
                  <span className="label">Status:</span>
                  <span className={`value status-${selectedHospital.status}`}>
                    {selectedHospital.status.toUpperCase()}
                  </span>
                </div>
                <div className="detail-item">
                  <span className="label">Distance:</span>
                  <span className="value">{selectedHospital.distance}</span>
                </div>
                <div className="detail-item">
                  <span className="label">ETA:</span>
                  <span className="value">{selectedHospital.eta}</span>
                </div>
                <div className="detail-item">
                  <span className="label">Contact:</span>
                  <span className="value">{selectedHospital.contact}</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="panel-footer">
            <div className="action-buttons">
              <button className="action-btn primary">
                <FaAmbulance /> Dispatch
              </button>
              <button className="action-btn">
                <FaPhone /> Call
              </button>
            </div>
          </div>
        </div>
      );
    } else {
      return (
        <div className="details-panel empty-details">
          <div className="empty-content">
            <FaMap className="empty-icon" />
            <h3>No Selection</h3>
            <p>Select an ambulance or hospital on the map to view details</p>
          </div>
        </div>
      );
    }
  };

  // Render ambulance list panel
  const renderAmbulanceListPanel = () => (
    <div className="ambulance-list-panel">
      <div className="panel-header">
        <h3>
          <FaAmbulance /> Active Ambulances ({filteredAmbulances.length})
        </h3>
      </div>
      
      <div className="ambulance-list">
        {filteredAmbulances.map(ambulance => (
          <div 
            key={ambulance.id} 
            className={`ambulance-item status-${ambulance.status} ${selectedAmbulance?.id === ambulance.id ? 'selected' : ''}`}
            onClick={() => handleAmbulanceSelect(ambulance)}
          >
            <div className="item-header">
              <div className="ambulance-id">
                {getStatusIcon(ambulance.status)}
                <span>{ambulance.id}</span>
              </div>
              <div className={`status-badge ${getStatusColor(ambulance.status)}`}>
                {ambulance.status}
              </div>
            </div>
            
            <div className="item-body">
              <div className="ambulance-info">
                <div className="info-row">
                  <FaTachometerAlt />
                  <span>{ambulance.speed}</span>
                </div>
                <div className="info-row">
                  <FaClock />
                  <span>{ambulance.eta}</span>
                </div>
                {ambulance.patient && (
                  <div className="info-row">
                    <FaUserMd />
                    <span>{ambulance.patient}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // Render right panel content
  const renderRightPanel = () => (
    <>
      {renderDetailsPanel()}
      {renderAmbulanceListPanel()}
      
      {/* Quick Actions */}
      <div className="quick-actions-panel">
        <div className="panel-header">
          <h3>
            <FaCog /> Quick Actions
          </h3>
        </div>
        
        <div className="action-buttons-grid">
          <button className="action-btn">
            <FaCamera /> Screenshot
          </button>
          <button className="action-btn">
            <FaDownload /> Export
          </button>
          <button className="action-btn">
            <FaPrint /> Print
          </button>
          <button className="action-btn" onClick={() => navigate('/dashboard')}>
            <FaArrowLeft /> Dashboard
          </button>
          <button className="action-btn" onClick={handleRefresh}>
            <FaSync /> Refresh
          </button>
          <button className="action-btn" onClick={toggleFullscreen}>
            {isFullscreen ? <FaCompress /> : <FaExpand />}
            {isFullscreen ? 'Exit FS' : 'Fullscreen'}
          </button>
        </div>
      </div>
    </>
  );

  return (
    <div className={`live-tracking ${isFullscreen ? 'fullscreen' : ''}`} ref={mainContentRef}>
      {/* Header */}
      <header className="tracking-header">
        <div className="header-left">
          <h1>
            <FaMap className="header-icon" />
            Live Tracking
          </h1>
          <div className="breadcrumb">
            Dashboard / Live Tracking • Real-time Ambulance Monitoring
          </div>
        </div>
        
        <div className="header-right">
          <div className="header-controls">
            {!isMobileView && (
              <>
                <button 
                  className={`simulation-btn ${isSimulationActive ? 'active' : ''}`}
                  onClick={() => setIsSimulationActive(!isSimulationActive)}
                >
                  {isSimulationActive ? <FaPause /> : <FaPlay />}
                  Simulation {isSimulationActive ? 'ON' : 'OFF'}
                </button>
                
                <button className="refresh-btn" onClick={handleRefresh}>
                  <FaSync /> Refresh
                </button>
                
                <button className="fullscreen-btn" onClick={toggleFullscreen}>
                  {isFullscreen ? <FaCompress /> : <FaExpand />}
                  {isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
                </button>
                
                <button className="back-btn" onClick={() => navigate('/dashboard')}>
                  ← Back to Dashboard
                </button>
              </>
            )}
            {isMobileView && (
              <button 
                className="mobile-menu-btn"
                onClick={() => setShowMobileMenu(!showMobileMenu)}
              >
                <FaBars />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Statistics Overview */}
      <section className="tracking-stats">
        <div className="stat-card">
          <div className="stat-icon">
            <FaAmbulance />
          </div>
          <div className="stat-content">
            <h3>Active Units</h3>
            <div className="stat-value">{statistics.activeAmbulances}<span className="unit">/{statistics.totalAmbulances}</span></div>
            <div className="stat-detail">
              <span className="detail-high">{ambulances.filter(a => a.status === 'enroute').length} En Route</span>
            </div>
          </div>
        </div>
        
        <div className="stat-card speed">
          <div className="stat-icon">
            <FaTachometerAlt />
          </div>
          <div className="stat-content">
            <h3>Avg. Speed</h3>
            <div className="stat-value">{statistics.averageSpeed}</div>
            <div className="stat-detail">
              <span className="detail-high">Max: 120 km/h</span>
            </div>
          </div>
        </div>
        
        <div className="stat-card distance">
          <div className="stat-icon">
            <FaCompass />
          </div>
          <div className="stat-content">
            <h3>Total Distance</h3>
            <div className="stat-value">{statistics.totalDistance}</div>
            <div className="stat-detail">
              <span className="detail-high">Today: 245 km</span>
            </div>
          </div>
        </div>
        
        <div className="stat-card response">
          <div className="stat-icon">
            <FaStopwatch />
          </div>
          <div className="stat-content">
            <h3>Response Time</h3>
            <div className="stat-value">{statistics.responseTime}</div>
            <div className="stat-detail">
              <span className="detail-high">Target: 7 min</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="tracking-main">
        {/* Left Panel - Map */}
        <div className={`left-panel ${isMobileView && activePanel !== 'map' ? 'hidden' : ''}`}>
          {/* Map Controls */}
          <div className="map-controls-bar">
            <div className="controls-left">
              <div className="search-box">
                <FaSearch />
                <input 
                  type="text" 
                  placeholder="Search ambulances, hospitals..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              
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
                  className={`filter-btn status-enroute ${filterStatus === 'enroute' ? 'active' : ''}`}
                  onClick={() => setFilterStatus('enroute')}
                >
                  En Route
                </button>
              </div>
            </div>
            
            <div className="controls-right">
              <div className="time-range">
                <select 
                  value={timeRange}
                  onChange={(e) => setTimeRange(e.target.value)}
                  className="time-select"
                >
                  <option value="realtime">Real-time</option>
                  <option value="1h">Last 1 Hour</option>
                  <option value="3h">Last 3 Hours</option>
                </select>
              </div>
            </div>
          </div>

          {/* Map Container */}
          <div className="map-section">
            {renderMap()}
          </div>
        </div>

        {/* Right Panel - Controls & Details */}
        {!isMobileView ? (
          <div className="right-panel" ref={rightPanelRef}>
            {renderRightPanel()}
          </div>
        ) : (
          <div className={`right-panel mobile ${activePanel !== 'map' ? 'active' : ''}`} ref={rightPanelRef}>
            {activePanel === 'details' && renderDetailsPanel()}
            {activePanel === 'list' && renderAmbulanceListPanel()}
          </div>
        )}
      </div>

      {/* Mobile Navigation */}
      {isMobileView && <MobileNavigation />}

      {/* Mobile Menu Overlay */}
      {showMobileMenu && (
        <div className="mobile-menu-overlay" onClick={() => setShowMobileMenu(false)}>
          <div className="mobile-menu" onClick={(e) => e.stopPropagation()}>
            <div className="menu-header">
              <h3>Menu</h3>
              <button onClick={() => setShowMobileMenu(false)}>
                <FaTimes />
              </button>
            </div>
            <div className="menu-content">
              <button 
                className="menu-item" 
                onClick={() => {
                  navigate('/dashboard');
                  setShowMobileMenu(false);
                }}
              >
                <FaArrowLeft /> Back to Dashboard
              </button>
              <button 
                className={`menu-item ${isSimulationActive ? 'active' : ''}`}
                onClick={() => {
                  setIsSimulationActive(!isSimulationActive);
                  setShowMobileMenu(false);
                }}
              >
                {isSimulationActive ? <FaPause /> : <FaPlay />}
                {isSimulationActive ? 'Stop Simulation' : 'Start Simulation'}
              </button>
              <button 
                className="menu-item"
                onClick={() => {
                  handleRefresh();
                  setShowMobileMenu(false);
                }}
              >
                <FaSync /> Refresh Data
              </button>
              <button 
                className="menu-item"
                onClick={() => {
                  toggleFullscreen();
                  setShowMobileMenu(false);
                }}
              >
                {isFullscreen ? <FaCompress /> : <FaExpand />}
                {isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
              </button>
              <button className="menu-item">
                <FaCog /> Settings
              </button>
              <button className="menu-item">
                <FaHistory /> History
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Communication Panel */}
      {isCallActive && (
        <div className="communication-panel">
          <div className="comm-header">
            <h4>
              <FaPhone /> Live Communication - {selectedAmbulance?.id || 'Dispatch'}
            </h4>
            <button onClick={() => handleCallAction('end')}>
              <FaTimes />
            </button>
          </div>
          
          <div className="comm-content">
            <div className="audio-visual">
              <div className="video-feed">
                {isVideoActive ? (
                  <div className="video-container">
                    <div className="video-placeholder">
                      <FaVideo />
                      <span>Live Video Feed</span>
                    </div>
                  </div>
                ) : (
                  <div className="audio-only">
                    <FaMicrophone />
                    <span>Audio Call Active</span>
                  </div>
                )}
              </div>
              
              <div className="comm-controls">
                <div className="control-group">
                  <button 
                    className={`control-btn ${isMicMuted ? 'active' : ''}`}
                    onClick={() => handleCallAction('mute')}
                  >
                    {isMicMuted ? <FaMicrophone className="muted" /> : <FaMicrophone />}
                    {isMicMuted ? 'Unmute' : 'Mute'}
                  </button>
                  <button 
                    className={`control-btn ${isAudioMuted ? 'active' : ''}`}
                    onClick={() => handleCallAction('audio')}
                  >
                    {isAudioMuted ? <FaVolumeMute /> : <FaVolumeUp />}
                    {isAudioMuted ? 'Unmute Audio' : 'Mute Audio'}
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

export default LiveTracking;