// src/components/traffic/TrafficMonitor.jsx
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './TrafficMonitor.css';
import {
  FaTrafficLight,
  FaMapMarkerAlt,
  FaCar,
  FaRoute,
  FaClock,
  FaExclamationTriangle,
  FaSearch,
  FaFilter,
  FaSort,
  FaChartLine,
  FaSync,
  FaPlay,
  FaPause,
  FaExpand,
  FaCompress,
  FaPlus,
  FaMinus,
  FaCrosshairs,
  FaLayerGroup,
  FaEye,
  FaEyeSlash,
  FaBell,
  FaHistory,
  FaCalendarAlt,
  FaDownload,
  FaPrint,
  FaCog,
  FaInfoCircle,
  FaRoad,
  FaTrailer,
//   FaConstruction,
  FaCarCrash,
  FaCloudRain,
  FaSnowflake,
  FaSun,
  FaWind,
  FaMapPin,
  FaArrowUp,
  FaArrowDown,
  FaArrowsAltH,
  FaTimes,
  FaCheck,
  FaRoute as FaRouteIcon,
  FaAmbulance,
  FaHospital,
  FaUserFriends,
  FaDatabase,
  FaChartBar,
  FaTachometerAlt,
  FaGlobeAmericas,
  FaMapMarkedAlt,
  FaStreetView,
  FaSatellite,
  FaThermometerHalf,
  FaUmbrella,
  FaCloud,
  FaBolt,
  FaCarSide
} from 'react-icons/fa';
import { GiPathDistance, GiRoad } from 'react-icons/gi';

const TrafficMonitor = () => {
  const navigate = useNavigate();
  const simulationRef = useRef(null);
  
  // Traffic Data State
  const [trafficData, setTrafficData] = useState([
    {
      id: 1,
      route: "Highway 101",
      segment: "Downtown Expressway",
      status: "heavy",
      color: "red",
      speed: "20 km/h",
      delay: "15 min",
      distance: "8.2 km",
      incidents: 3,
      congestion: "85%",
      travelTime: "25 min",
      normalTime: "10 min",
      coordinates: [
        { lat: 12.9716, lng: 77.5946 },
        { lat: 12.9784, lng: 77.6408 }
      ],
      alerts: ["Accident", "Construction", "Lane Closure"],
      lastUpdated: "2023-10-15T14:30:00",
      weather: "Rain",
      temperature: "22°C"
    },
    {
      id: 2,
      route: "Main Street",
      segment: "Central Business District",
      status: "moderate",
      color: "orange",
      speed: "40 km/h",
      delay: "8 min",
      distance: "5.4 km",
      incidents: 1,
      congestion: "65%",
      travelTime: "15 min",
      normalTime: "7 min",
      coordinates: [
        { lat: 13.0827, lng: 80.2707 },
        { lat: 13.0524, lng: 80.2508 }
      ],
      alerts: ["Traffic Signal Outage"],
      lastUpdated: "2023-10-15T14:25:00",
      weather: "Cloudy",
      temperature: "24°C"
    },
    {
      id: 3,
      route: "River Road",
      segment: "Eastside Parkway",
      status: "light",
      color: "green",
      speed: "60 km/h",
      delay: "3 min",
      distance: "12.8 km",
      incidents: 0,
      congestion: "25%",
      travelTime: "18 min",
      normalTime: "15 min",
      coordinates: [
        { lat: 12.9352, lng: 77.6245 },
        { lat: 12.9123, lng: 77.6012 }
      ],
      alerts: [],
      lastUpdated: "2023-10-15T14:20:00",
      weather: "Clear",
      temperature: "26°C"
    },
    {
      id: 4,
      route: "Park Avenue",
      segment: "Westend Corridor",
      status: "moderate",
      color: "orange",
      speed: "35 km/h",
      delay: "10 min",
      distance: "6.7 km",
      incidents: 2,
      congestion: "70%",
      travelTime: "20 min",
      normalTime: "10 min",
      coordinates: [
        { lat: 12.9456, lng: 77.6289 },
        { lat: 12.9654, lng: 77.6357 }
      ],
      alerts: ["Road Work", "Detour"],
      lastUpdated: "2023-10-15T14:15:00",
      weather: "Partly Cloudy",
      temperature: "23°C"
    },
    {
      id: 5,
      route: "Industrial Highway",
      segment: "North Industrial Zone",
      status: "severe",
      color: "purple",
      speed: "15 km/h",
      delay: "25 min",
      distance: "15.3 km",
      incidents: 4,
      congestion: "95%",
      travelTime: "45 min",
      normalTime: "20 min",
      coordinates: [
        { lat: 12.9856, lng: 77.6456 },
        { lat: 13.0154, lng: 77.6857 }
      ],
      alerts: ["Major Accident", "Multiple Closures", "Emergency Services"],
      lastUpdated: "2023-10-15T14:10:00",
      weather: "Fog",
      temperature: "20°C"
    },
    {
      id: 6,
      route: "University Boulevard",
      segment: "Campus District",
      status: "light",
      color: "green",
      speed: "55 km/h",
      delay: "2 min",
      distance: "4.8 km",
      incidents: 0,
      congestion: "30%",
      travelTime: "8 min",
      normalTime: "6 min",
      coordinates: [
        { lat: 12.9256, lng: 77.5989 },
        { lat: 12.9354, lng: 77.6157 }
      ],
      alerts: [],
      lastUpdated: "2023-10-15T14:05:00",
      weather: "Clear",
      temperature: "25°C"
    },
    {
      id: 7,
      route: "Coastal Expressway",
      segment: "Beachfront Route",
      status: "moderate",
      color: "orange",
      speed: "45 km/h",
      delay: "6 min",
      distance: "22.5 km",
      incidents: 1,
      congestion: "60%",
      travelTime: "35 min",
      normalTime: "29 min",
      coordinates: [
        { lat: 12.9056, lng: 77.5789 },
        { lat: 12.8554, lng: 77.5257 }
      ],
      alerts: ["Tourist Traffic"],
      lastUpdated: "2023-10-15T14:00:00",
      weather: "Sunny",
      temperature: "28°C"
    },
    {
      id: 8,
      route: "Metro Ring Road",
      segment: "Circular Route",
      status: "heavy",
      color: "red",
      speed: "25 km/h",
      delay: "18 min",
      distance: "32.8 km",
      incidents: 3,
      congestion: "80%",
      travelTime: "55 min",
      normalTime: "37 min",
      coordinates: [
        { lat: 12.9456, lng: 77.6289 },
        { lat: 12.9654, lng: 77.6857 },
        { lat: 13.0054, lng: 77.6957 },
        { lat: 13.0254, lng: 77.6557 }
      ],
      alerts: ["Rush Hour", "Multiple Incidents"],
      lastUpdated: "2023-10-15T13:55:00",
      weather: "Clear",
      temperature: "27°C"
    }
  ]);

  // UI State
  const [selectedRoute, setSelectedRoute] = useState(null);
  const [viewMode, setViewMode] = useState('map'); // map, list, analytics
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('delay');
  const [sortOrder, setSortOrder] = useState('desc');
  const [isSimulationActive, setIsSimulationActive] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [mapZoom, setMapZoom] = useState(12);
  const [showIncidents, setShowIncidents] = useState(true);
  const [showWeather, setShowWeather] = useState(true);
  const [showRoutes, setShowRoutes] = useState(true);
  const [showLegend, setShowLegend] = useState(true);
  const [selectedTime, setSelectedTime] = useState('live'); // live, 1h, 3h, 6h, 12h, 24h
  const [routeDetailsExpanded, setRouteDetailsExpanded] = useState(null);

  // Statistics
  const [statistics, setStatistics] = useState({
    totalRoutes: 0,
    averageSpeed: "0 km/h",
    totalDelay: "0 min",
    incidentCount: 0,
    congestionLevel: "0%"
  });

  // Route Optimization
  const [optimalRoutes, setOptimalRoutes] = useState([
    {
      id: 1,
      from: "Downtown",
      to: "City Hospital",
      currentRoute: "Highway 101",
      optimalRoute: "River Road",
      timeSaved: "7 min",
      distance: "8.2 km",
      reason: "Accident on Highway 101"
    },
    {
      id: 2,
      from: "Northside",
      to: "Metro Medical",
      currentRoute: "Park Avenue",
      optimalRoute: "University Blvd",
      timeSaved: "5 min",
      distance: "6.5 km",
      reason: "Construction delays"
    },
    {
      id: 3,
      from: "East End",
      to: "Unity Hospital",
      currentRoute: "Industrial Highway",
      optimalRoute: "Coastal Expressway",
      timeSaved: "15 min",
      distance: "18.3 km",
      reason: "Severe congestion"
    }
  ]);

  // Traffic Alerts
  const [trafficAlerts, setTrafficAlerts] = useState([
    {
      id: 1,
      type: "accident",
      severity: "high",
      location: "Highway 101, Mile Marker 12",
      description: "Multi-vehicle collision, 2 lanes blocked",
      time: "14:25",
      impact: "Major delays expected"
    },
    {
      id: 2,
      type: "construction",
      severity: "medium",
      location: "Park Avenue & 5th Street",
      description: "Road work, single lane open",
      time: "13:45",
      impact: "Minor delays"
    },
    {
      id: 3,
      type: "weather",
      severity: "low",
      location: "Coastal Expressway",
      description: "Reduced visibility due to fog",
      time: "14:10",
      impact: "Drive with caution"
    },
    {
      id: 4,
      type: "event",
      severity: "medium",
      location: "University Boulevard",
      description: "Sports event traffic",
      time: "15:00",
      impact: "Increased traffic volume"
    }
  ]);

  // Weather Data
  const [weatherData, setWeatherData] = useState([
    {
      area: "Downtown",
      condition: "Rain",
      temperature: "22°C",
      visibility: "3 km",
      wind: "15 km/h",
      icon: <FaCloudRain />
    },
    {
      area: "Northside",
      condition: "Cloudy",
      temperature: "24°C",
      visibility: "5 km",
      wind: "10 km/h",
      icon: <FaCloud />
    },
    {
      area: "East End",
      condition: "Clear",
      temperature: "26°C",
      visibility: "10 km",
      wind: "8 km/h",
      icon: <FaSun />
    },
    {
      area: "Westend",
      condition: "Partly Cloudy",
      temperature: "23°C",
      visibility: "8 km",
      wind: "12 km/h",
      icon: <FaCloud />
    }
  ]);

  // Calculate statistics
  useEffect(() => {
    const stats = {
      totalRoutes: trafficData.length,
      averageSpeed: `${Math.round(trafficData.reduce((sum, route) => {
        const speed = parseInt(route.speed) || 0;
        return sum + speed;
      }, 0) / trafficData.length)} km/h`,
      totalDelay: `${trafficData.reduce((sum, route) => {
        const delay = parseInt(route.delay) || 0;
        return sum + delay;
      }, 0)} min`,
      incidentCount: trafficData.reduce((sum, route) => sum + route.incidents, 0),
      congestionLevel: `${Math.round(trafficData.reduce((sum, route) => {
        const congestion = parseInt(route.congestion) || 0;
        return sum + congestion;
      }, 0) / trafficData.length)}%`
    };
    setStatistics(stats);
  }, [trafficData]);

  // Simulation effect
  useEffect(() => {
    if (isSimulationActive) {
      simulationRef.current = setInterval(() => {
        setTrafficData(prev => prev.map(route => {
          // Randomly change traffic conditions
          const shouldUpdate = Math.random() > 0.7;
          if (!shouldUpdate) return route;
          
          const statuses = ["light", "moderate", "heavy", "severe"];
          const colors = ["green", "orange", "red", "purple"];
          const speeds = ["60", "45", "30", "15", "5"];
          const delays = ["2", "8", "15", "25", "40"];
          const congestions = ["25", "50", "75", "90"];
          
          const randomIndex = Math.floor(Math.random() * 4);
          const speedIndex = Math.floor(Math.random() * speeds.length);
          const delayIndex = Math.floor(Math.random() * delays.length);
          const congestionIndex = Math.floor(Math.random() * congestions.length);
          
          return {
            ...route,
            status: statuses[randomIndex],
            color: colors[randomIndex],
            speed: `${speeds[speedIndex]} km/h`,
            delay: `${delays[delayIndex]} min`,
            congestion: `${congestions[congestionIndex]}%`,
            travelTime: `${parseInt(route.normalTime) + parseInt(delays[delayIndex])} min`,
            lastUpdated: new Date().toISOString(),
            incidents: Math.random() > 0.8 ? route.incidents + 1 : route.incidents
          };
        }));
        
        // Occasionally add new alerts
        if (Math.random() > 0.9) {
          const alertTypes = ["accident", "construction", "weather", "event"];
          const severities = ["low", "medium", "high"];
          const locations = ["Highway 101", "Main Street", "River Road", "Park Avenue", "Industrial Highway"];
          
          const newAlert = {
            id: trafficAlerts.length + 1,
            type: alertTypes[Math.floor(Math.random() * alertTypes.length)],
            severity: severities[Math.floor(Math.random() * severities.length)],
            location: `${locations[Math.floor(Math.random() * locations.length)]}, Mile Marker ${Math.floor(Math.random() * 30) + 1}`,
            description: "Simulated traffic incident",
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            impact: "Simulated impact on traffic"
          };
          
          setTrafficAlerts(prev => [newAlert, ...prev.slice(0, 9)]);
        }
      }, 5000); // Update every 5 seconds
    } else {
      clearInterval(simulationRef.current);
    }
    
    return () => clearInterval(simulationRef.current);
  }, [isSimulationActive, trafficAlerts.length]);

  // Filter and sort traffic data
  const filteredTrafficData = trafficData
    .filter(route => {
      if (filterStatus !== 'all' && route.status !== filterStatus) return false;
      if (searchQuery && !route.route.toLowerCase().includes(searchQuery.toLowerCase()) &&
          !route.segment.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }
      return true;
    })
    .sort((a, b) => {
      let aValue, bValue;
      
      switch(sortBy) {
        case 'route':
          aValue = a.route;
          bValue = b.route;
          break;
        case 'speed':
          aValue = parseInt(a.speed);
          bValue = parseInt(b.speed);
          break;
        case 'delay':
          aValue = parseInt(a.delay);
          bValue = parseInt(b.delay);
          break;
        case 'congestion':
          aValue = parseInt(a.congestion);
          bValue = parseInt(b.congestion);
          break;
        default:
          aValue = parseInt(a.delay);
          bValue = parseInt(b.delay);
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

  // Get status icon
  const getStatusIcon = (status) => {
    switch(status) {
      case 'light': return <FaTrafficLight className="text-green-500" />;
      case 'moderate': return <FaTrafficLight className="text-yellow-500" />;
      case 'heavy': return <FaTrafficLight className="text-red-500" />;
      case 'severe': return <FaTrafficLight className="text-purple-500" />;
      default: return <FaTrafficLight />;
    }
  };

  // Get alert icon
  const getAlertIcon = (type) => {
    switch(type) {
      case 'accident': return <FaCarCrash className="text-red-500" />;
    //   case 'construction': return <FaConstruction className="text-orange-500" />;
      case 'weather': return <FaCloudRain className="text-blue-500" />;
      case 'event': return <FaUserFriends className="text-purple-500" />;
      default: return <FaExclamationTriangle />;
    }
  };

  // Get severity color
  const getSeverityColor = (severity) => {
    switch(severity) {
      case 'low': return 'success';
      case 'medium': return 'warning';
      case 'high': return 'danger';
      default: return 'info';
    }
  };

  // Handle refresh
  const handleRefresh = () => {
    setIsRefreshing(true);
    // Simulate API call
    setTimeout(() => {
      setIsRefreshing(false);
      // Update last updated times
      setTrafficData(prev => prev.map(route => ({
        ...route,
        lastUpdated: new Date().toISOString()
      })));
    }, 1000);
  };

  // Handle route selection
  const handleRouteSelect = (route) => {
    setSelectedRoute(route);
  };

  // Toggle route details
  const toggleRouteDetails = (routeId) => {
    setRouteDetailsExpanded(routeDetailsExpanded === routeId ? null : routeId);
  };

  // Calculate time saved percentage
  const calculateTimeSaved = (currentTime, optimalTime) => {
    const current = parseInt(currentTime);
    const optimal = parseInt(optimalTime);
    if (current <= optimal) return "0%";
    return `${Math.round(((current - optimal) / current) * 100)}%`;
  };

  // Render traffic map
  const renderTrafficMap = () => {
    return (
      <div className="traffic-map">
        <div className="map-container">
          <div className="simulated-map">
            {/* Simulated roads */}
            {trafficData.map(route => (
              <div 
                key={route.id}
                className={`map-route ${route.status}`}
                style={{
                  top: `${20 + Math.random() * 60}%`,
                  left: `${10 + Math.random() * 80}%`,
                  width: `${30 + Math.random() * 50}%`,
                  transform: `rotate(${Math.random() * 45 - 22.5}deg)`
                }}
              >
                <div className="route-overlay">
                  <div className="route-info">
                    <div className="route-name">{route.route}</div>
                    <div className="route-speed">{route.speed}</div>
                    <div className="route-delay">Delay: {route.delay}</div>
                  </div>
                </div>
              </div>
            ))}
            
            {/* Traffic incidents */}
            {showIncidents && trafficData
              .filter(route => route.incidents > 0)
              .map(route => (
                <div 
                  key={`incident-${route.id}`}
                  className="map-incident"
                  style={{
                    top: `${30 + Math.random() * 40}%`,
                    left: `${15 + Math.random() * 70}%`
                  }}
                >
                  <FaCarCrash />
                  <div className="incident-tooltip">
                    {route.alerts.join(', ')}
                  </div>
                </div>
              ))
            }
            
            {/* Weather conditions */}
            {showWeather && weatherData.map((weather, index) => (
              <div 
                key={index}
                className="map-weather"
                style={{
                  top: `${15 + Math.random() * 70}%`,
                  left: `${10 + Math.random() * 80}%`
                }}
              >
                {weather.icon}
                <div className="weather-tooltip">
                  {weather.area}: {weather.condition} {weather.temperature}
                </div>
              </div>
            ))}
            
            {/* Hospital markers */}
            <div className="map-hospital" style={{ top: '25%', left: '35%' }}>
              <FaHospital />
              <div className="marker-label">City Hospital</div>
            </div>
            <div className="map-hospital" style={{ top: '65%', left: '75%' }}>
              <FaHospital />
              <div className="marker-label">Metro Medical</div>
            </div>
            
            {/* Ambulance markers */}
            <div className="map-ambulance moving" style={{ top: '45%', left: '50%' }}>
              <FaAmbulance />
              <div className="marker-label">AMB-101</div>
              <div className="pulse-ring"></div>
            </div>
          </div>
          
          {/* Map controls */}
          <div className="map-controls-overlay">
            <div className="zoom-controls">
              <button onClick={() => setMapZoom(prev => Math.min(prev + 1, 20))}>
                <FaPlus />
              </button>
              <button onClick={() => setMapZoom(prev => Math.max(prev - 1, 1))}>
                <FaMinus />
              </button>
              <button>
                <FaCrosshairs />
              </button>
            </div>
            
            {/* Layer controls */}
            <div className="layer-controls">
              <button 
                className={`layer-btn ${showIncidents ? 'active' : ''}`}
                onClick={() => setShowIncidents(!showIncidents)}
              >
                <FaCarCrash /> Incidents
              </button>
              <button 
                className={`layer-btn ${showWeather ? 'active' : ''}`}
                onClick={() => setShowWeather(!showWeather)}
              >
                <FaCloud /> Weather
              </button>
              <button 
                className={`layer-btn ${showRoutes ? 'active' : ''}`}
                onClick={() => setShowRoutes(!showRoutes)}
              >
                <FaRoute /> Routes
              </button>
            </div>
            
            {/* Legend */}
            {showLegend && (
              <div className="map-legend">
                <h4>Traffic Legend</h4>
                <div className="legend-items">
                  <div className="legend-item">
                    <div className="legend-color light"></div>
                    <span>Light Traffic</span>
                  </div>
                  <div className="legend-item">
                    <div className="legend-color moderate"></div>
                    <span>Moderate Traffic</span>
                  </div>
                  <div className="legend-item">
                    <div className="legend-color heavy"></div>
                    <span>Heavy Traffic</span>
                  </div>
                  <div className="legend-item">
                    <div className="legend-color severe"></div>
                    <span>Severe Traffic</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="traffic-monitor">
      {/* Header */}
      <header className="traffic-header">
        <div className="header-left">
          <h1>
            <FaTrafficLight className="header-icon" />
            Traffic Monitor
          </h1>
          <div className="breadcrumb">
            Dashboard / Traffic Monitor • Real-time Traffic Analytics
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
              className="refresh-btn"
              onClick={handleRefresh}
              disabled={isRefreshing}
            >
              <FaSync className={isRefreshing ? 'spinning' : ''} />
              {isRefreshing ? 'Refreshing...' : 'Refresh'}
            </button>
            
            <div className="time-selector">
              <select 
                value={selectedTime}
                onChange={(e) => setSelectedTime(e.target.value)}
                className="time-select"
              >
                <option value="live">Live</option>
                <option value="1h">Last 1 Hour</option>
                <option value="3h">Last 3 Hours</option>
                <option value="6h">Last 6 Hours</option>
                <option value="12h">Last 12 Hours</option>
                <option value="24h">Last 24 Hours</option>
              </select>
            </div>
            
            <button className="back-btn" onClick={() => navigate('/dashboard')}>
              ← Back to Dashboard
            </button>
          </div>
        </div>
      </header>

      {/* Statistics Overview */}
      <section className="traffic-stats">
        <div className="stat-card">
          <div className="stat-icon">
            <FaRoad />
          </div>
          <div className="stat-content">
            <h3>Active Routes</h3>
            <div className="stat-value">{statistics.totalRoutes}</div>
            <div className="stat-detail">
              <span className="detail-high">{trafficData.filter(r => r.status === 'heavy' || r.status === 'severe').length} Congested</span>
              <span className="trend up">Monitoring</span>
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
              <span className="detail-high">Target: 40 km/h</span>
              <span className="trend down">-8 km/h</span>
            </div>
          </div>
        </div>
        
        <div className="stat-card delay">
          <div className="stat-icon">
            <FaClock />
          </div>
          <div className="stat-content">
            <h3>Total Delay</h3>
            <div className="stat-value">{statistics.totalDelay}</div>
            <div className="stat-detail">
              <span className="detail-high">Affected Routes: {trafficData.filter(r => parseInt(r.delay) > 5).length}</span>
              <span className="trend up">+12 min</span>
            </div>
          </div>
        </div>
        
        <div className="stat-card incidents">
          <div className="stat-icon">
            <FaExclamationTriangle />
          </div>
          <div className="stat-content">
            <h3>Active Incidents</h3>
            <div className="stat-value">{statistics.incidentCount}</div>
            <div className="stat-detail">
              <span className="detail-high">High Priority: {trafficAlerts.filter(a => a.severity === 'high').length}</span>
              <span className="trend stable">Watching</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="traffic-main">
        {/* Left Panel - Traffic Map & Alerts */}
        <div className="left-panel">
          {/* Map View Toggle */}
          <div className="view-toggle">
            <button 
              className={`view-btn ${viewMode === 'map' ? 'active' : ''}`}
              onClick={() => setViewMode('map')}
            >
              <FaMapMarkedAlt /> Map View
            </button>
            <button 
              className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
              onClick={() => setViewMode('list')}
            >
              <FaList /> List View
            </button>
            <button 
              className={`view-btn ${viewMode === 'analytics' ? 'active' : ''}`}
              onClick={() => setViewMode('analytics')}
            >
              <FaChartLine /> Analytics
            </button>
          </div>

          {/* Traffic Map */}
          <div className="traffic-map-section">
            <div className="section-header">
              <h3><FaGlobeAmericas /> Live Traffic Map</h3>
              <div className="map-stats">
                <div className="map-stat">
                  <span className="label">Zoom:</span>
                  <span className="value">{mapZoom}x</span>
                </div>
                <div className="map-stat">
                  <span className="label">Last Update:</span>
                  <span className="value">{formatTime(new Date().toISOString())}</span>
                </div>
              </div>
            </div>
            {renderTrafficMap()}
          </div>

          {/* Traffic Alerts */}
          <div className="traffic-alerts-section">
            <div className="section-header">
              <h3><FaBell /> Active Traffic Alerts</h3>
              <span className="badge">{trafficAlerts.length}</span>
            </div>
            
            <div className="alerts-list">
              {trafficAlerts.map(alert => (
                <div key={alert.id} className={`alert-card severity-${alert.severity}`}>
                  <div className="alert-header">
                    <div className="alert-type">
                      {getAlertIcon(alert.type)}
                      <span className="type-text">{alert.type.toUpperCase()}</span>
                    </div>
                    <div className={`severity-badge ${getSeverityColor(alert.severity)}`}>
                      {alert.severity.toUpperCase()}
                    </div>
                  </div>
                  
                  <div className="alert-body">
                    <div className="alert-location">
                      <FaMapMarkerAlt />
                      <span>{alert.location}</span>
                    </div>
                    <div className="alert-description">
                      {alert.description}
                    </div>
                    <div className="alert-impact">
                      <FaExclamationTriangle />
                      <span>{alert.impact}</span>
                    </div>
                  </div>
                  
                  <div className="alert-footer">
                    <div className="alert-time">
                      <FaClock />
                      <span>{alert.time}</span>
                    </div>
                    <div className="alert-actions">
                      <button className="action-btn small">
                        <FaEye /> View
                      </button>
                      <button className="action-btn small">
                        <FaRoute /> Route
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Panel - Traffic Data & Controls */}
        <div className="right-panel">
          {/* Filters & Controls */}
          <div className="control-panel">
            <div className="control-section">
              <h4><FaFilter /> Filter Traffic Data</h4>
              
              <div className="search-box">
                <FaSearch />
                <input 
                  type="text" 
                  placeholder="Search routes, segments..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              
              <div className="filter-group">
                <div className="filter-options">
                  <button 
                    className={`filter-btn ${filterStatus === 'all' ? 'active' : ''}`}
                    onClick={() => setFilterStatus('all')}
                  >
                    All
                  </button>
                  <button 
                    className={`filter-btn status-light ${filterStatus === 'light' ? 'active' : ''}`}
                    onClick={() => setFilterStatus('light')}
                  >
                    Light
                  </button>
                  <button 
                    className={`filter-btn status-moderate ${filterStatus === 'moderate' ? 'active' : ''}`}
                    onClick={() => setFilterStatus('moderate')}
                  >
                    Moderate
                  </button>
                  <button 
                    className={`filter-btn status-heavy ${filterStatus === 'heavy' ? 'active' : ''}`}
                    onClick={() => setFilterStatus('heavy')}
                  >
                    Heavy
                  </button>
                  <button 
                    className={`filter-btn status-severe ${filterStatus === 'severe' ? 'active' : ''}`}
                    onClick={() => setFilterStatus('severe')}
                  >
                    Severe
                  </button>
                </div>
              </div>
              
              <div className="sort-controls">
                <select 
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="sort-select"
                >
                  <option value="delay">Delay (High to Low)</option>
                  <option value="speed">Speed (Low to High)</option>
                  <option value="congestion">Congestion (High to Low)</option>
                  <option value="route">Route Name</option>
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
            
            <div className="control-section">
              <h4><FaCog /> Map Controls</h4>
              <div className="control-buttons">
                <button 
                  className={`control-btn ${showLegend ? 'active' : ''}`}
                  onClick={() => setShowLegend(!showLegend)}
                >
                  <FaEye /> Legend
                </button>
                <button className="control-btn">
                  <FaSatellite /> Satellite
                </button>
                <button className="control-btn">
                  <FaStreetView /> Street View
                </button>
              </div>
            </div>
          </div>

          {/* Traffic Routes List */}
          <div className="traffic-routes-section">
            <div className="section-header">
              <h3><FaRouteIcon /> Traffic Routes</h3>
              <div className="route-stats">
                <span className="stat">{filteredTrafficData.length} routes</span>
                <span className="stat">{filteredTrafficData.filter(r => r.status === 'light' || r.status === 'moderate').length} clear</span>
              </div>
            </div>
            
            <div className="routes-list">
              {filteredTrafficData.map(route => (
                <div 
                  key={route.id} 
                  className={`route-card status-${route.status}`}
                  onClick={() => handleRouteSelect(route)}
                >
                  <div className="route-header">
                    <div className="route-info">
                      <h4>{route.route}</h4>
                      <div className="route-segment">{route.segment}</div>
                    </div>
                    <div className="route-status">
                      {getStatusIcon(route.status)}
                      <span className={`status-text ${route.color}`}>
                        {route.status.toUpperCase()}
                      </span>
                    </div>
                  </div>
                  
                  <div className="route-metrics">
                    <div className="metric">
                      <div className="metric-label">Speed</div>
                      <div className="metric-value">{route.speed}</div>
                    </div>
                    <div className="metric">
                      <div className="metric-label">Delay</div>
                      <div className={`metric-value ${parseInt(route.delay) > 10 ? 'high' : 'low'}`}>
                        {route.delay}
                      </div>
                    </div>
                    <div className="metric">
                      <div className="metric-label">Congestion</div>
                      <div className="metric-value">{route.congestion}</div>
                    </div>
                  </div>
                  
                  <div className="route-details">
                    <div className="detail">
                      <FaClock />
                      <span>Travel: {route.travelTime} (Normally: {route.normalTime})</span>
                    </div>
                    <div className="detail">
                      <GiPathDistance />
                      <span>Distance: {route.distance}</span>
                    </div>
                    {route.incidents > 0 && (
                      <div className="detail">
                        <FaExclamationTriangle />
                        <span>{route.incidents} incident(s)</span>
                      </div>
                    )}
                  </div>
                  
                  {route.alerts.length > 0 && (
                    <div className="route-alerts">
                      {route.alerts.map((alert, index) => (
                        <span key={index} className="alert-tag">
                          {alert}
                        </span>
                      ))}
                    </div>
                  )}
                  
                  <div className="route-footer">
                    <div className="last-updated">
                      Updated: {formatTime(route.lastUpdated)}
                    </div>
                    <div className="route-actions">
                      <button 
                        className="action-btn small"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleRouteDetails(route.id);
                        }}
                      >
                        {routeDetailsExpanded === route.id ? 'Hide' : 'Show'} Details
                      </button>
                      <button className="action-btn small">
                        <FaCar /> Navigate
                      </button>
                    </div>
                  </div>
                  
                  {/* Expanded Route Details */}
                  {routeDetailsExpanded === route.id && (
                    <div className="route-expanded">
                      <div className="expanded-section">
                        <h5>Alerts & Incidents</h5>
                        <div className="incidents-list">
                          {route.alerts.length > 0 ? (
                            route.alerts.map((alert, index) => (
                              <div key={index} className="incident-item">
                                <FaExclamationTriangle />
                                <span>{alert}</span>
                              </div>
                            ))
                          ) : (
                            <div className="no-incidents">No active incidents</div>
                          )}
                        </div>
                      </div>
                      
                      <div className="expanded-section">
                        <h5>Weather Conditions</h5>
                        <div className="weather-info">
                          <div className="weather-item">
                            <FaThermometerHalf />
                            <span>Temperature: {route.temperature}</span>
                          </div>
                          <div className="weather-item">
                            {route.weather === 'Rain' && <FaCloudRain />}
                            {route.weather === 'Clear' && <FaSun />}
                            {route.weather === 'Cloudy' && <FaCloud />}
                            {route.weather === 'Fog' && <FaCloud />}
                            {route.weather === 'Partly Cloudy' && <FaCloud />}
                            <span>Weather: {route.weather}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="expanded-section">
                        <h5>Route Analysis</h5>
                        <div className="analysis">
                          <div className="analysis-item">
                            <span className="label">Delay Impact:</span>
                            <span className="value">{calculateTimeSaved(route.travelTime, route.normalTime)} slower than normal</span>
                          </div>
                          <div className="analysis-item">
                            <span className="label">Recommended Action:</span>
                            <span className="value">
                              {route.status === 'severe' || route.status === 'heavy' 
                                ? 'Consider alternative route' 
                                : 'Route is acceptable'}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Route Optimization */}
          <div className="optimization-section">
            <div className="section-header">
              <h3><FaRoute /> Route Optimization</h3>
              <div className="optimization-stats">
                <span className="stat">{optimalRoutes.length} optimized</span>
                <span className="stat">
                  {optimalRoutes.reduce((sum, route) => sum + parseInt(route.timeSaved), 0)} min saved
                </span>
              </div>
            </div>
            
            <div className="optimization-list">
              {optimalRoutes.map(optimization => (
                <div key={optimization.id} className="optimization-card">
                  <div className="optimization-header">
                    <div className="route-from-to">
                      <span className="from">{optimization.from}</span>
                      <FaArrowRight className="arrow" />
                      <span className="to">{optimization.to}</span>
                    </div>
                    <div className="time-saved">
                      <FaClock />
                      <span className="saved">{optimization.timeSaved} saved</span>
                    </div>
                  </div>
                  
                  <div className="optimization-body">
                    <div className="route-comparison">
                      <div className="current-route">
                        <div className="route-label">Current Route</div>
                        <div className="route-name">{optimization.currentRoute}</div>
                      </div>
                      <FaArrowRight className="arrow-icon" />
                      <div className="optimal-route">
                        <div className="route-label">Recommended</div>
                        <div className="route-name optimal">{optimization.optimalRoute}</div>
                      </div>
                    </div>
                    
                    <div className="optimization-details">
                      <div className="detail">
                        <GiPathDistance />
                        <span>Distance: {optimization.distance}</span>
                      </div>
                      <div className="detail">
                        <FaInfoCircle />
                        <span>Reason: {optimization.reason}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="optimization-footer">
                    <button className="action-btn small primary">
                      <FaCheck /> Apply Route
                    </button>
                    <button className="action-btn small">
                      <FaMapMarkerAlt /> View on Map
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Selected Route Details Panel */}
      {selectedRoute && (
        <div className="selected-route-panel">
          <div className="panel-header">
            <h3>
              <FaRoute /> {selectedRoute.route} - Traffic Details
            </h3>
            <div className="panel-controls">
              <button onClick={() => setSelectedRoute(null)}>×</button>
            </div>
          </div>
          
          <div className="panel-content">
            <div className="route-overview">
              <div className="overview-section">
                <h4>Route Information</h4>
                <div className="info-grid">
                  <div className="info-item">
                    <span className="label">Segment:</span>
                    <span className="value">{selectedRoute.segment}</span>
                  </div>
                  <div className="info-item">
                    <span className="label">Status:</span>
                    <span className={`value status-${selectedRoute.status}`}>
                      {selectedRoute.status.toUpperCase()}
                    </span>
                  </div>
                  <div className="info-item">
                    <span className="label">Current Speed:</span>
                    <span className="value">{selectedRoute.speed}</span>
                  </div>
                  <div className="info-item">
                    <span className="label">Delay:</span>
                    <span className="value">{selectedRoute.delay}</span>
                  </div>
                  <div className="info-item">
                    <span className="label">Congestion Level:</span>
                    <span className="value">{selectedRoute.congestion}</span>
                  </div>
                  <div className="info-item">
                    <span className="label">Travel Time:</span>
                    <span className="value">{selectedRoute.travelTime}</span>
                  </div>
                </div>
              </div>
              
              <div className="overview-section">
                <h4>Traffic Analysis</h4>
                <div className="analysis-chart">
                  <div className="chart-item">
                    <div className="chart-label">Normal Time</div>
                    <div className="chart-bar">
                      <div 
                        className="chart-fill normal"
                        style={{ width: '100%' }}
                      ></div>
                    </div>
                    <div className="chart-value">{selectedRoute.normalTime}</div>
                  </div>
                  <div className="chart-item">
                    <div className="chart-label">Current Time</div>
                    <div className="chart-bar">
                      <div 
                        className={`chart-fill ${selectedRoute.status}`}
                        style={{ 
                          width: `${(parseInt(selectedRoute.travelTime) / parseInt(selectedRoute.normalTime)) * 100}%`,
                          maxWidth: '100%'
                        }}
                      ></div>
                    </div>
                    <div className="chart-value">{selectedRoute.travelTime}</div>
                  </div>
                </div>
                <div className="time-difference">
                  <FaClock />
                  <span>
                    {parseInt(selectedRoute.travelTime) - parseInt(selectedRoute.normalTime)} minutes slower than normal
                  </span>
                </div>
              </div>
            </div>
            
            <div className="route-actions-panel">
              <div className="action-group">
                <h4>Route Actions</h4>
                <button className="action-btn primary">
                  <FaRoute /> Find Alternative Route
                </button>
                <button className="action-btn">
                  <FaAmbulance /> Dispatch Ambulance
                </button>
                <button className="action-btn">
                  <FaBell /> Set Traffic Alert
                </button>
                <button className="action-btn">
                  <FaDownload /> Export Data
                </button>
              </div>
              
              <div className="action-group">
                <h4>Quick Navigation</h4>
                <div className="navigation-options">
                  <button className="nav-btn">
                    <FaHospital /> To Hospital
                  </button>
                  <button className="nav-btn">
                    <FaCar /> To Incident
                  </button>
                  <button className="nav-btn">
                    <FaMapMarkerAlt /> To Location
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

// Helper component for arrow icon
const FaArrowRight = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 16 16" width="16" height="16">
    <path fillRule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z"/>
  </svg>
);

// Helper component for list icon
const FaList = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 16 16" width="16" height="16">
    <path fillRule="evenodd" d="M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5zm0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5zm0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5z"/>
  </svg>
);

export default TrafficMonitor;