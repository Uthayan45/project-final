// src/components/history/History.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './History.css';
import { 
  FaHistory,
  FaCalendarAlt,
  FaClock,
  FaMapMarkerAlt,
  FaAmbulance,
  FaHospital,
  FaUserMd,
  FaExclamationTriangle,
  FaCheckCircle,
  FaTimesCircle,
  FaChartLine,
  FaFilter,
  FaSearch,
  FaDownload,
  FaPrint,
  FaSync,
  FaChevronRight,
  FaStar,
  FaUsers,
  FaRoute,
  FaFirstAid,
  FaArrowRight,
  FaCalendar,
  FaListUl,
  FaTable,
  FaHome
} from 'react-icons/fa';

const History = () => {
  const navigate = useNavigate();
  
  // State for historical data
  const [timelineEvents, setTimelineEvents] = useState([
    {
      id: 1,
      type: 'critical',
      title: 'Multi-vehicle Accident Response',
      date: 'Today, 14:30',
      location: 'Highway 101, Downtown',
      description: 'Three-vehicle collision with critical injuries. Emergency response initiated within 3 minutes.',
      responseTime: '4.2 min',
      outcome: 'success',
      personnel: ['Michael Rodriguez', 'Dr. Sarah Johnson'],
      tags: ['Accident', 'Critical', 'Multiple Casualties'],
      metrics: { patients: 3, severity: 'High', duration: '45 min' }
    },
    {
      id: 2,
      type: 'success',
      title: 'Cardiac Arrest - Successful Revival',
      date: 'Today, 09:15',
      location: 'Central Business District',
      description: 'CPR initiated within 4 minutes, defibrillator used, patient stabilized en route to hospital.',
      responseTime: '3.8 min',
      outcome: 'success',
      personnel: ['Emily Chen', 'Robert Miller'],
      tags: ['Medical', 'Cardiac', 'Life Saved'],
      metrics: { patients: 1, severity: 'Critical', duration: '28 min' }
    },
    {
      id: 3,
      type: 'warning',
      title: 'Industrial Zone Chemical Exposure',
      date: 'Yesterday, 16:45',
      location: 'Industrial Park East',
      description: 'Chemical spill response with specialized decontamination procedures.',
      responseTime: '5.1 min',
      outcome: 'partial',
      personnel: ['David Wilson', 'HazMat Team'],
      tags: ['Hazardous', 'Chemical', 'Decontamination'],
      metrics: { patients: 2, severity: 'High', duration: '1.2 hrs' }
    },
    {
      id: 4,
      type: 'info',
      title: 'Pediatric Asthma Emergency',
      date: 'Yesterday, 11:20',
      location: 'Sunrise Park Playground',
      description: 'Child stabilized with nebulizer treatment, transported to pediatric specialty hospital.',
      responseTime: '4.5 min',
      outcome: 'success',
      personnel: ['Jennifer Lee', 'Pediatric Team'],
      tags: ['Pediatric', 'Respiratory', 'Special Care'],
      metrics: { patients: 1, severity: 'Medium', duration: '31 min' }
    },
    {
      id: 5,
      type: 'critical',
      title: 'Mass Gathering Heat Exhaustion',
      date: 'Jan 11, 20:30',
      location: 'Convention Center',
      description: 'Multiple heat exhaustion cases during outdoor event. Field triage established.',
      responseTime: '6.2 min',
      outcome: 'success',
      personnel: ['Multiple Teams', 'Event Medics'],
      tags: ['Mass Casualty', 'Heat', 'Triage'],
      metrics: { patients: 5, severity: 'Medium', duration: '52 min' }
    },
    {
      id: 6,
      type: 'warning',
      title: 'Construction Site Fall Injury',
      date: 'Jan 10, 07:45',
      location: 'Northside Construction Site',
      description: 'Construction worker fall from height. Spinal precautions maintained throughout.',
      responseTime: '5.8 min',
      outcome: 'pending',
      personnel: ['Trauma Team', 'Dr. James Wilson'],
      tags: ['Trauma', 'Fall', 'Spinal'],
      metrics: { patients: 1, severity: 'Critical', duration: '38 min' }
    },
    {
      id: 7,
      type: 'success',
      title: 'Senior Living Respiratory Distress',
      date: 'Jan 9, 13:10',
      location: 'Golden Years Senior Home',
      description: 'Elderly patient with COPD exacerbation. Managed with advanced airway support.',
      responseTime: '4.9 min',
      outcome: 'success',
      personnel: ['Geriatric Team', 'Respiratory Tech'],
      tags: ['Geriatric', 'Respiratory', 'COPD'],
      metrics: { patients: 1, severity: 'Medium', duration: '29 min' }
    },
    {
      id: 8,
      type: 'critical',
      title: 'Nightclub District Overdose',
      date: 'Jan 8, 23:45',
      location: 'Club District Downtown',
      description: 'Narcan administered successfully, patient responsive upon hospital arrival.',
      responseTime: '3.5 min',
      outcome: 'success',
      personnel: ['Night Shift Team', 'Toxicology'],
      tags: ['Overdose', 'Night', 'Narcan'],
      metrics: { patients: 1, severity: 'Critical', duration: '26 min' }
    }
  ]);

  // Statistics
  const [stats, setStats] = useState({
    totalResponses: 847,
    avgResponse: '4.8 min',
    successRate: '94.2%',
    criticalCases: 156,
    livesSaved: 732,
    monthlyTrend: '+12%'
  });

  // UI State
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [filterType, setFilterType] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('timeline');

  // Filter events
  const filteredEvents = timelineEvents.filter(event => {
    const matchesType = filterType === 'all' || event.type === filterType;
    const matchesSearch = 
      event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  // Handle back to dashboard
  const handleBackToDashboard = () => {
    navigate('/dashboard');
  };

  return (
    <div className="history-container">
      {/* Header */}
      <header className="history-header">
        <div className="header-content">
          <div className="title-section">
            <div className="breadcrumb">
              <button 
                className="back-btn"
                onClick={handleBackToDashboard}
              >
                <FaHome /> Back to Dashboard
              </button>
              <span> / History & Timeline</span>
            </div>
            <h1><FaHistory /> Emergency Response History</h1>
            <p className="subtitle">Timeline of past incidents and response outcomes</p>
          </div>
          <div className="header-stats">
            <div className="stat-item">
              <div className="stat-value">{stats.totalResponses}</div>
              <div className="stat-label">Total Responses</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">{stats.avgResponse}</div>
              <div className="stat-label">Avg Response Time</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">{stats.successRate}</div>
              <div className="stat-label">Success Rate</div>
            </div>
          </div>
        </div>
      </header>

      {/* Control Bar */}
      <div className="control-bar">
        <div className="search-section">
          <div className="search-box">
            <FaSearch />
            <input 
              type="text" 
              placeholder="Search incidents, locations, outcomes..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="filter-buttons">
            <button 
              className={`filter-btn ${filterType === 'all' ? 'active' : ''}`}
              onClick={() => setFilterType('all')}
            >
              All Events
            </button>
            <button 
              className={`filter-btn critical ${filterType === 'critical' ? 'active' : ''}`}
              onClick={() => setFilterType('critical')}
            >
              Critical
            </button>
            <button 
              className={`filter-btn success ${filterType === 'success' ? 'active' : ''}`}
              onClick={() => setFilterType('success')}
            >
              Successful
            </button>
            <button 
              className={`filter-btn warning ${filterType === 'warning' ? 'active' : ''}`}
              onClick={() => setFilterType('warning')}
            >
              In Progress
            </button>
          </div>
        </div>
        
        <div className="view-controls">
          <button 
            className={`view-btn ${viewMode === 'timeline' ? 'active' : ''}`}
            onClick={() => setViewMode('timeline')}
          >
            <FaListUl /> Timeline View
          </button>
          <button 
            className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => setViewMode('grid')}
          >
            <FaTable /> Grid View
          </button>
          <button className="export-btn">
            <FaDownload /> Export History
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="history-content">
        {/* Left Panel - Timeline View */}
        <div className="timeline-panel">
          <div className="timeline-header">
            <h2><FaClock /> Response Timeline</h2>
            <div className="timeline-stats">
              <span className="stat">{filteredEvents.length} events shown</span>
              <span className="stat">Last 30 days</span>
            </div>
          </div>
          
          <div className="timeline-container">
            {viewMode === 'timeline' ? (
              <div className="timeline">
                {filteredEvents.map((event, index) => (
                  <div 
                    key={event.id}
                    className={`timeline-event ${event.type}`}
                    onClick={() => setSelectedEvent(event)}
                  >
                    <div className="event-marker">
                      <div className="marker-dot"></div>
                      {index < filteredEvents.length - 1 && <div className="timeline-line"></div>}
                    </div>
                    
                    <div className="event-content">
                      <div className="event-header">
                        <h3>{event.title}</h3>
                        <span className="event-time">{event.date}</span>
                      </div>
                      
                      <div className="event-details">
                        <div className="detail-item">
                          <FaMapMarkerAlt />
                          <span>{event.location}</span>
                        </div>
                        <div className="detail-item">
                          <FaClock />
                          <span>Response: {event.responseTime}</span>
                        </div>
                        <div className="detail-item">
                          <FaUsers />
                          <span>{event.personnel.length} personnel</span>
                        </div>
                      </div>
                      
                      <p className="event-description">{event.description}</p>
                      
                      <div className="event-tags">
                        {event.tags.map((tag, idx) => (
                          <span key={idx} className="tag">{tag}</span>
                        ))}
                      </div>
                      
                      <div className="event-metrics">
                        <div className="metric">
                          <div className="metric-label">Patients</div>
                          <div className="metric-value">{event.metrics.patients}</div>
                        </div>
                        <div className="metric">
                          <div className="metric-label">Severity</div>
                          <div className={`metric-value severity-${event.metrics.severity.toLowerCase()}`}>
                            {event.metrics.severity}
                          </div>
                        </div>
                        <div className="metric">
                          <div className="metric-label">Duration</div>
                          <div className="metric-value">{event.metrics.duration}</div>
                        </div>
                      </div>
                      
                      <button className="view-details-btn">
                        View Full Details <FaChevronRight />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              // Grid View
              <div className="events-grid">
                {filteredEvents.map(event => (
                  <div 
                    key={event.id}
                    className={`event-card ${event.type}`}
                    onClick={() => setSelectedEvent(event)}
                  >
                    <div className="card-header">
                      <div className="event-type-icon">
                        {event.type === 'critical' && <FaExclamationTriangle />}
                        {event.type === 'success' && <FaCheckCircle />}
                        {event.type === 'warning' && <FaClock />}
                        {event.type === 'info' && <FaChartLine />}
                      </div>
                      <div className="event-meta">
                        <div className="event-date">{event.date}</div>
                        <div className="event-location">
                          <FaMapMarkerAlt /> {event.location}
                        </div>
                      </div>
                    </div>
                    
                    <div className="card-body">
                      <h3>{event.title}</h3>
                      <p className="event-preview">{event.description.substring(0, 100)}...</p>
                      
                      <div className="event-response">
                        <div className="response-time">
                          <FaClock /> {event.responseTime}
                        </div>
                        <div className={`outcome-badge ${event.outcome}`}>
                          {event.outcome === 'success' ? 'Successful' : 
                           event.outcome === 'partial' ? 'In Progress' : 'Under Review'}
                        </div>
                      </div>
                      
                      <div className="event-tags">
                        {event.tags.slice(0, 2).map((tag, idx) => (
                          <span key={idx} className="tag small">{tag}</span>
                        ))}
                        {event.tags.length > 2 && (
                          <span className="tag small">+{event.tags.length - 2}</span>
                        )}
                      </div>
                    </div>
                    
                    <div className="card-footer">
                      <div className="personnel-count">
                        <FaUsers /> {event.personnel.length} involved
                      </div>
                      <button className="quick-view-btn">
                        <FaArrowRight />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Panel - Statistics & Details */}
        <div className="stats-panel">
          {/* Selected Event Details */}
          {selectedEvent ? (
            <div className="event-detail-panel">
              <div className="detail-header">
                <h3>Incident Details</h3>
                <button className="close-btn" onClick={() => setSelectedEvent(null)}>
                  ×
                </button>
              </div>
              
              <div className="detail-content">
                <div className="detail-section">
                  <div className="detail-title">
                    <h2>{selectedEvent.title}</h2>
                    <div className="detail-meta">
                      <span className="detail-date">{selectedEvent.date}</span>
                      <span className="detail-location">{selectedEvent.location}</span>
                    </div>
                  </div>
                  
                  <div className="detail-description">
                    <p>{selectedEvent.description}</p>
                  </div>
                  
                  <div className="detail-metrics">
                    <div className="metric-card">
                      <div className="metric-icon">
                        <FaClock />
                      </div>
                      <div className="metric-info">
                        <div className="metric-label">Response Time</div>
                        <div className="metric-value">{selectedEvent.responseTime}</div>
                      </div>
                    </div>
                    
                    <div className="metric-card">
                      <div className="metric-icon">
                        <FaFirstAid />
                      </div>
                      <div className="metric-info">
                        <div className="metric-label">Patients</div>
                        <div className="metric-value">{selectedEvent.metrics.patients}</div>
                      </div>
                    </div>
                    
                    <div className="metric-card">
                      <div className="metric-icon">
                        <FaRoute />
                      </div>
                      <div className="metric-info">
                        <div className="metric-label">Total Duration</div>
                        <div className="metric-value">{selectedEvent.metrics.duration}</div>
                      </div>
                    </div>
                    
                    <div className="metric-card">
                      <div className="metric-icon">
                        <FaStar />
                      </div>
                      <div className="metric-info">
                        <div className="metric-label">Outcome</div>
                        <div className={`metric-value outcome-${selectedEvent.outcome}`}>
                          {selectedEvent.outcome === 'success' ? 'Successful' : 
                           selectedEvent.outcome === 'partial' ? 'In Progress' : 'Under Review'}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="detail-section">
                    <h4>Personnel Involved</h4>
                    <div className="personnel-list">
                      {selectedEvent.personnel.map((person, index) => (
                        <div key={index} className="personnel-item">
                          <div className="personnel-avatar">
                            {person.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div className="personnel-info">
                            <div className="personnel-name">{person}</div>
                            <div className="personnel-role">
                              {index === 0 ? 'Lead Responder' : 'Support Staff'}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="detail-section">
                    <h4>Tags & Categories</h4>
                    <div className="tags-container">
                      {selectedEvent.tags.map((tag, index) => (
                        <span key={index} className="detail-tag">{tag}</span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="action-buttons">
                    <button className="action-btn">
                      <FaPrint /> Print Report
                    </button>
                    <button className="action-btn">
                      <FaDownload /> Export Details
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Statistics Panel */
            <div className="statistics-panel">
              <div className="stats-header">
                <h3><FaChartLine /> Performance Statistics</h3>
                <span className="time-period">Last 30 Days</span>
              </div>
              
              <div className="stats-grid">
                <div className="stat-card large">
                  <div className="stat-content">
                    <div className="stat-icon success">
                      <FaCheckCircle />
                    </div>
                    <div className="stat-details">
                      <div className="stat-value">{stats.successRate}</div>
                      <div className="stat-label">Success Rate</div>
                      <div className="stat-trend up">+2.1% from last month</div>
                    </div>
                  </div>
                </div>
                
                <div className="stat-card large">
                  <div className="stat-content">
                    <div className="stat-icon critical">
                      <FaExclamationTriangle />
                    </div>
                    <div className="stat-details">
                      <div className="stat-value">{stats.criticalCases}</div>
                      <div className="stat-label">Critical Cases</div>
                      <div className="stat-trend down">-5% from last month</div>
                    </div>
                  </div>
                </div>
                
                <div className="stat-card large">
                  <div className="stat-content">
                    <div className="stat-icon">
                      <FaUserMd />
                    </div>
                    <div className="stat-details">
                      <div className="stat-value">{stats.livesSaved}</div>
                      <div className="stat-label">Lives Saved</div>
                      <div className="stat-trend up">+42 this month</div>
                    </div>
                  </div>
                </div>
                
                <div className="stat-card large">
                  <div className="stat-content">
                    <div className="stat-icon">
                      <FaAmbulance />
                    </div>
                    <div className="stat-details">
                      <div className="stat-value">{stats.monthlyTrend}</div>
                      <div className="stat-label">Monthly Growth</div>
                      <div className="stat-trend up">Increased activity</div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="time-distribution">
                <h4>Response Time Distribution</h4>
                <div className="distribution-chart">
                  <div className="chart-bar" style={{ width: '40%', backgroundColor: '#10b981' }}>
                    <span className="bar-label">&lt;5 min</span>
                    <span className="bar-value">68%</span>
                  </div>
                  <div className="chart-bar" style={{ width: '35%', backgroundColor: '#f59e0b' }}>
                    <span className="bar-label">5-10 min</span>
                    <span className="bar-value">24%</span>
                  </div>
                  <div className="chart-bar" style={{ width: '25%', backgroundColor: '#ef4444' }}>
                    <span className="bar-label">&gt;10 min</span>
                    <span className="bar-value">8%</span>
                  </div>
                </div>
              </div>
              
              <div className="category-breakdown">
                <h4>Incident Categories</h4>
                <div className="categories-list">
                  <div className="category-item">
                    <div className="category-name">Accidents</div>
                    <div className="category-stats">
                      <div className="category-count">324</div>
                      <div className="category-bar">
                        <div className="bar-fill" style={{ width: '38%' }}></div>
                      </div>
                    </div>
                  </div>
                  <div className="category-item">
                    <div className="category-name">Medical Emergencies</div>
                    <div className="category-stats">
                      <div className="category-count">287</div>
                      <div className="category-bar">
                        <div className="bar-fill" style={{ width: '34%' }}></div>
                      </div>
                    </div>
                  </div>
                  <div className="category-item">
                    <div className="category-name">Trauma</div>
                    <div className="category-stats">
                      <div className="category-count">156</div>
                      <div className="category-bar">
                        <div className="bar-fill" style={{ width: '18%' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default History;