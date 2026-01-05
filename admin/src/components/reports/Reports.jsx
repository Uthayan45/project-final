// src/components/reports/Reports.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Reports.css';
import { 
  FaChartBar,
  FaFilePdf,
  FaFileExcel,
  FaFileCsv,
  FaDownload,
  FaPrint,
  FaCalendarAlt,
  FaFilter,
  FaSearch,
  FaSync,
  FaChartLine,
  FaChartPie,
  FaUsers,
  FaAmbulance,
  FaHospital,
  FaClock,
  FaStar,
  FaCheckCircle,
  FaExclamationTriangle,
  FaEye,
  FaEdit,
  FaTrash,
  FaShare,
  FaEnvelope,
  FaDatabase,
  FaHome,
  FaChevronRight,
  FaCog,
  FaFileMedical,
  FaHistory,
  FaCalendar,
  FaArrowUp,
  FaArrowDown,
  FaFolder,
  FaFolderOpen
} from 'react-icons/fa';

const Reports = () => {
  const navigate = useNavigate();
  
  // Report categories
  const [categories, setCategories] = useState([
    {
      id: 1,
      name: 'Performance Reports',
      icon: <FaChartLine />,
      count: 24,
      description: 'Response time analysis and performance metrics',
      color: '#3b82f6',
      reports: [
        { id: 'PERF-001', title: 'Monthly Response Time Analysis', date: '2024-02-01', size: '2.4 MB', views: 124 },
        { id: 'PERF-002', title: 'Quarterly Performance Review', date: '2024-01-15', size: '3.1 MB', views: 89 },
        { id: 'PERF-003', title: 'Weekly Dispatch Efficiency', date: '2024-01-08', size: '1.8 MB', views: 156 }
      ]
    },
    {
      id: 2,
      name: 'Hospital Reports',
      icon: <FaHospital />,
      count: 18,
      description: 'Hospital capacity and patient flow analysis',
      color: '#10b981',
      reports: [
        { id: 'HOSP-001', title: 'Hospital Bed Occupancy Report', date: '2024-01-25', size: '4.1 MB', views: 78 },
        { id: 'HOSP-002', title: 'ICU Utilization Analysis', date: '2024-01-18', size: '3.7 MB', views: 92 },
        { id: 'HOSP-003', title: 'Patient Transfer Statistics', date: '2024-01-11', size: '2.9 MB', views: 67 }
      ]
    },
    {
      id: 3,
      name: 'Fleet Reports',
      icon: <FaAmbulance />,
      count: 12,
      description: 'Ambulance deployment and maintenance',
      color: '#f59e0b',
      reports: [
        { id: 'FLEET-001', title: 'Ambulance Utilization Report', date: '2024-01-20', size: '3.2 MB', views: 142 },
        { id: 'FLEET-002', title: 'Maintenance Schedule Analysis', date: '2024-01-13', size: '2.5 MB', views: 87 },
        { id: 'FLEET-003', title: 'Fuel Efficiency Report', date: '2024-01-06', size: '1.9 MB', views: 65 }
      ]
    },
    {
      id: 4,
      name: 'Personnel Reports',
      icon: <FaUsers />,
      count: 15,
      description: 'Staff performance and certification',
      color: '#8b5cf6',
      reports: [
        { id: 'PERS-001', title: 'Staff Performance Review', date: '2024-01-10', size: '2.9 MB', views: 45 },
        { id: 'PERS-002', title: 'Certification Status Report', date: '2024-01-03', size: '1.5 MB', views: 112 },
        { id: 'PERS-003', title: 'Training Completion Report', date: '2023-12-27', size: '2.1 MB', views: 78 }
      ]
    },
    {
      id: 5,
      name: 'Financial Reports',
      icon: <FaFileMedical />,
      count: 8,
      description: 'Budget and expense analysis',
      color: '#ef4444',
      reports: [
        { id: 'FIN-001', title: 'Quarterly Financial Report', date: '2024-01-05', size: '5.3 MB', views: 32 },
        { id: 'FIN-002', title: 'Operational Cost Analysis', date: '2023-12-29', size: '4.8 MB', views: 28 },
        { id: 'FIN-003', title: 'Budget Utilization Report', date: '2023-12-22', size: '3.9 MB', views: 41 }
      ]
    },
    {
      id: 6,
      name: 'Incident Reports',
      icon: <FaExclamationTriangle />,
      count: 32,
      description: 'Detailed incident analysis and reviews',
      color: '#ec4899',
      reports: [
        { id: 'INCID-001', title: 'Critical Incident Review', date: '2024-01-02', size: '3.8 MB', views: 156 },
        { id: 'INCID-002', title: 'Monthly Incident Summary', date: '2023-12-26', size: '4.2 MB', views: 134 },
        { id: 'INCID-003', title: 'Special Case Analysis', date: '2023-12-19', size: '2.7 MB', views: 89 }
      ]
    }
  ]);

  // Recent reports
  const [recentReports, setRecentReports] = useState([
    {
      id: 'REP-001',
      title: 'Annual Statistics Summary 2023',
      category: 'Summary',
      date: '2023-12-28',
      size: '6.2 MB',
      views: 234,
      downloads: 167,
      status: 'published',
      format: 'PDF'
    },
    {
      id: 'REP-002',
      title: 'Emergency Response Time Analysis',
      category: 'Performance',
      date: '2024-01-15',
      size: '1.8 MB',
      views: 178,
      downloads: 112,
      status: 'published',
      format: 'CSV'
    },
    {
      id: 'REP-003',
      title: 'Hospital Network Performance Q4',
      category: 'Hospital',
      date: '2024-01-25',
      size: '4.1 MB',
      views: 89,
      downloads: 56,
      status: 'published',
      format: 'Excel'
    },
    {
      id: 'REP-004',
      title: 'Personnel Quarterly Review',
      category: 'Personnel',
      date: '2024-01-10',
      size: '2.9 MB',
      views: 45,
      downloads: 12,
      status: 'draft',
      format: 'PDF'
    }
  ]);

  // Statistics
  const [stats, setStats] = useState({
    totalReports: 847,
    published: 756,
    drafts: 45,
    avgSize: '3.2 MB',
    totalDownloads: 2457,
    monthlyGrowth: '+8%'
  });

  // UI State
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedCategories, setExpandedCategories] = useState([]);

  // Navigation
  const handleBackToDashboard = () => {
    navigate('/dashboard');
  };

  // Toggle category expansion
  const toggleCategory = (categoryId) => {
    if (expandedCategories.includes(categoryId)) {
      setExpandedCategories(expandedCategories.filter(id => id !== categoryId));
    } else {
      setExpandedCategories([...expandedCategories, categoryId]);
    }
  };

  // Handle report action
  const handleReportAction = (report, action) => {
    switch(action) {
      case 'view':
        alert(`Viewing report: ${report.title}`);
        break;
      case 'download':
        alert(`Downloading: ${report.title}`);
        break;
      case 'print':
        alert(`Printing: ${report.title}`);
        break;
      case 'share':
        alert(`Sharing: ${report.title}`);
        break;
      default:
        break;
    }
  };

  // Generate report
  const generateReport = () => {
    alert('Opening report generator...');
  };

  return (
    <div className="reports-container">
      {/* Header */}
      <header className="reports-header">
        <div className="header-left">
          <div className="page-title">
            <h1><FaChartBar /> Reports Dashboard</h1>
            <div className="breadcrumb">
              <button className="back-btn" onClick={handleBackToDashboard}>
                <FaHome /> Back to Dashboard
              </button>
              <span> / Analytics & Reports</span>
            </div>
          </div>
          <p className="page-description">
            Access and generate comprehensive reports for emergency response analysis and performance tracking
          </p>
        </div>
        
        <div className="header-right">
          <button className="generate-report-btn" onClick={generateReport}>
            <FaChartBar /> Generate Report
          </button>
          <button className="refresh-btn">
            <FaSync /> Refresh
          </button>
        </div>
      </header>

      {/* Statistics Overview */}
      <div className="reports-stats-overview">
        <div className="stat-card">
          <div className="stat-icon total">
            <FaDatabase />
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats.totalReports.toLocaleString()}</div>
            <div className="stat-label">Total Reports</div>
            <div className="stat-trend up">{stats.monthlyGrowth} growth</div>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon published">
            <FaCheckCircle />
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats.published}</div>
            <div className="stat-label">Published</div>
            <div className="stat-trend">{stats.drafts} drafts</div>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon downloads">
            <FaDownload />
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats.totalDownloads.toLocaleString()}</div>
            <div className="stat-label">Total Downloads</div>
            <div className="stat-trend up">+245 this month</div>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon size">
            <FaFilePdf />
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats.avgSize}</div>
            <div className="stat-label">Avg. Report Size</div>
            <div className="stat-trend">2.7 GB total</div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="reports-content">
        {/* Left Panel - Categories */}
        <div className="categories-panel">
          <div className="panel-header">
            <h3><FaFolder /> Report Categories</h3>
            <div className="search-box">
              <FaSearch />
              <input 
                type="text" 
                placeholder="Search categories..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          
          <div className="categories-list">
            {categories.map(category => (
              <div 
                key={category.id}
                className={`category-card ${selectedCategory?.id === category.id ? 'selected' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                <div className="category-header" onClick={() => toggleCategory(category.id)}>
                  <div className="category-icon" style={{ backgroundColor: category.color }}>
                    {category.icon}
                  </div>
                  <div className="category-info">
                    <div className="category-name">{category.name}</div>
                    <div className="category-count">{category.count} reports</div>
                  </div>
                  <div className="expand-icon">
                    {expandedCategories.includes(category.id) ? <FaFolderOpen /> : <FaFolder />}
                  </div>
                </div>
                
                {expandedCategories.includes(category.id) && (
                  <div className="category-reports">
                    <div className="reports-header">
                      <span>Recent Reports</span>
                      <button className="view-all-btn">View All</button>
                    </div>
                    <div className="reports-list">
                      {category.reports.map(report => (
                        <div key={report.id} className="report-item">
                          <div className="report-info">
                            <div className="report-title">{report.title}</div>
                            <div className="report-meta">
                              <span className="report-date">{report.date}</span>
                              <span className="report-size">{report.size}</span>
                              <span className="report-views">{report.views} views</span>
                            </div>
                          </div>
                          <button 
                            className="action-btn small"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleReportAction(report, 'download');
                            }}
                          >
                            <FaDownload />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                <div className="category-description">
                  {category.description}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Panel - Reports */}
        <div className="reports-panel">
          {/* Recent Reports */}
          <div className="recent-reports">
            <div className="section-header">
              <h3><FaHistory /> Recent Reports</h3>
              <div className="section-actions">
                <button className="filter-btn">
                  <FaFilter /> Filter
                </button>
                <button className="export-btn">
                  <FaDownload /> Export All
                </button>
              </div>
            </div>
            
            <div className="reports-table">
              <div className="table-header">
                <div className="header-cell">Report Title</div>
                <div className="header-cell">Category</div>
                <div className="header-cell">Date</div>
                <div className="header-cell">Size</div>
                <div className="header-cell">Status</div>
                <div className="header-cell">Actions</div>
              </div>
              
              <div className="table-body">
                {recentReports.map(report => (
                  <div key={report.id} className="table-row">
                    <div className="table-cell">
                      <div className="report-title-cell">
                        <div className="report-icon">
                          {report.format === 'PDF' ? <FaFilePdf /> : 
                           report.format === 'Excel' ? <FaFileExcel /> : <FaFileCsv />}
                        </div>
                        <div className="report-info">
                          <div className="report-name">{report.title}</div>
                          <div className="report-id">ID: {report.id}</div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="table-cell">
                      <span className={`category-tag ${report.category.toLowerCase()}`}>
                        {report.category}
                      </span>
                    </div>
                    
                    <div className="table-cell">
                      <div className="date-cell">
                        <FaCalendarAlt /> {report.date}
                      </div>
                    </div>
                    
                    <div className="table-cell">
                      <span className="size-badge">{report.size}</span>
                    </div>
                    
                    <div className="table-cell">
                      <span className={`status-badge ${report.status}`}>
                        {report.status === 'published' ? 'Published' : 'Draft'}
                      </span>
                    </div>
                    
                    <div className="table-cell">
                      <div className="action-buttons">
                        <button 
                          className="action-btn"
                          onClick={() => handleReportAction(report, 'view')}
                        >
                          <FaEye />
                        </button>
                        <button 
                          className="action-btn"
                          onClick={() => handleReportAction(report, 'download')}
                        >
                          <FaDownload />
                        </button>
                        <button 
                          className="action-btn"
                          onClick={() => handleReportAction(report, 'print')}
                        >
                          <FaPrint />
                        </button>
                        <button 
                          className="action-btn"
                          onClick={() => handleReportAction(report, 'share')}
                        >
                          <FaShare />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Selected Category Details */}
          {selectedCategory && (
            <div className="category-details">
              <div className="details-header">
                <div className="category-header">
                  <div className="category-icon-large" style={{ backgroundColor: selectedCategory.color }}>
                    {selectedCategory.icon}
                  </div>
                  <div className="category-title">
                    <h3>{selectedCategory.name}</h3>
                    <p className="category-subtitle">{selectedCategory.description}</p>
                  </div>
                </div>
                <div className="category-stats">
                  <div className="stat">
                    <div className="stat-value">{selectedCategory.count}</div>
                    <div className="stat-label">Total Reports</div>
                  </div>
                  <div className="stat">
                    <div className="stat-value">24</div>
                    <div className="stat-label">This Month</div>
                  </div>
                  <div className="stat">
                    <div className="stat-value">89%</div>
                    <div className="stat-label">Completion</div>
                  </div>
                </div>
              </div>
              
              <div className="quick-actions">
                <button className="action-btn primary">
                  <FaFilePdf /> Generate PDF Report
                </button>
                <button className="action-btn">
                  <FaFileExcel /> Export to Excel
                </button>
                <button className="action-btn">
                  <FaChartLine /> View Analytics
                </button>
                <button className="action-btn">
                  <FaEnvelope /> Email Category
                </button>
              </div>
              
              <div className="popular-reports">
                <h4>Most Popular Reports</h4>
                <div className="popular-list">
                  {selectedCategory.reports.map((report, index) => (
                    <div key={report.id} className="popular-item">
                      <div className="popular-rank">{index + 1}</div>
                      <div className="popular-info">
                        <div className="popular-title">{report.title}</div>
                        <div className="popular-meta">
                          <span className="popular-date">{report.date}</span>
                          <span className="popular-views">{report.views} views</span>
                        </div>
                      </div>
                      <button className="download-btn">
                        <FaDownload />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Report Generation Tools */}
          <div className="generation-tools">
            <h3><FaCog /> Report Generation Tools</h3>
            <div className="tools-grid">
              <div className="tool-card">
                <div className="tool-icon">
                  <FaCalendar />
                </div>
                <div className="tool-info">
                  <h4>Schedule Reports</h4>
                  <p>Automate report generation on a schedule</p>
                </div>
                <button className="tool-btn">Configure</button>
              </div>
              
              <div className="tool-card">
                <div className="tool-icon">
                  <FaChartPie />
                </div>
                <div className="tool-info">
                  <h4>Custom Analytics</h4>
                  <p>Create custom analytics dashboards</p>
                </div>
                <button className="tool-btn">Create</button>
              </div>
              
              <div className="tool-card">
                <div className="tool-icon">
                  <FaEnvelope />
                </div>
                <div className="tool-info">
                  <h4>Distribution</h4>
                  <p>Set up automated report distribution</p>
                </div>
                <button className="tool-btn">Setup</button>
              </div>
              
              <div className="tool-card">
                <div className="tool-icon">
                  <FaDatabase />
                </div>
                <div className="tool-info">
                  <h4>Data Sources</h4>
                  <p>Manage and configure data sources</p>
                </div>
                <button className="tool-btn">Manage</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats Footer */}
      <div className="reports-footer">
        <div className="footer-stats">
          <div className="footer-stat">
            <div className="stat-label">Reports Generated Today</div>
            <div className="stat-value">12</div>
          </div>
          <div className="footer-stat">
            <div className="stat-label">Scheduled Reports</div>
            <div className="stat-value">24</div>
          </div>
          <div className="footer-stat">
            <div className="stat-label">Storage Used</div>
            <div className="stat-value">2.7 GB / 10 GB</div>
          </div>
          <div className="footer-stat">
            <div className="stat-label">Report Queue</div>
            <div className="stat-value">3 pending</div>
          </div>
        </div>
        
        <div className="footer-actions">
          <button className="footer-btn">
            <FaCog /> Settings
          </button>
          <button className="footer-btn">
            <FaTrash /> Cleanup
          </button>
          <button className="footer-btn primary">
            <FaChevronRight /> View All Reports
          </button>
        </div>
      </div>
    </div>
  );
};

export default Reports;