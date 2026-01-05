// src/components/analytics/AnalyticsCenter.jsx
import React, { useState, useEffect, useRef } from 'react';
import './AnalyticsCenter.css';
import { 
  FaChartLine, 
  FaChartBar, 
  FaChartPie, 
  FaCalendarAlt,
  FaFilter,
  FaDownload,
  FaPrint,
  FaSearch,
  FaClock,
  FaAmbulance,
  FaHospital,
  FaUserMd,
  FaMapMarkerAlt,
  FaExclamationTriangle,
  FaArrowUp,
  FaArrowDown,
  FaSync,
  FaCalendar,
  FaFileExport,
  FaCogs,
  FaInfoCircle,
  FaChevronLeft,
  FaChevronRight,
  FaHome,
  FaBell,
  FaUserCircle,
  FaSignOutAlt
} from 'react-icons/fa';
import { Line, Bar, Pie, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const AnalyticsCenter = () => {
  // State for analytics data
  const [timeRange, setTimeRange] = useState('7d');
  const [selectedMetric, setSelectedMetric] = useState('responseTime');
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [exportFormat, setExportFormat] = useState('pdf');
  
  // Mock analytics data
  const [responseTimeData, setResponseTimeData] = useState({
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Average Response Time (min)',
        data: [9.2, 8.7, 8.1, 7.9, 8.5, 9.1, 8.8],
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        fill: true,
        tension: 0.4
      }
    ]
  });

  const [emergencyTypeData, setEmergencyTypeData] = useState({
    labels: ['Cardiac', 'Trauma', 'Respiratory', 'Neurological', 'Other'],
    datasets: [
      {
        label: 'Emergency Types',
        data: [35, 25, 20, 12, 8],
        backgroundColor: [
          'rgba(239, 68, 68, 0.8)',
          'rgba(249, 115, 22, 0.8)',
          'rgba(59, 130, 246, 0.8)',
          'rgba(139, 92, 246, 0.8)',
          'rgba(75, 85, 99, 0.8)'
        ],
        borderColor: [
          'rgb(239, 68, 68)',
          'rgb(249, 115, 22)',
          'rgb(59, 130, 246)',
          'rgb(139, 92, 246)',
          'rgb(75, 85, 99)'
        ],
        borderWidth: 1
      }
    ]
  });

  const [hospitalPerformanceData, setHospitalPerformanceData] = useState({
    labels: ['City General', 'Metro Medical', 'Unity Specialty', 'Sunrise Health'],
    datasets: [
      {
        label: 'Average Admission Time (min)',
        data: [12, 18, 25, 15],
        backgroundColor: 'rgba(34, 197, 94, 0.8)',
        borderColor: 'rgb(34, 197, 94)',
        borderWidth: 1
      },
      {
        label: 'Patient Satisfaction (%)',
        data: [92, 85, 78, 88],
        backgroundColor: 'rgba(59, 130, 246, 0.8)',
        borderColor: 'rgb(59, 130, 246)',
        borderWidth: 1
      }
    ]
  });

  const [timeOfDayData, setTimeOfDayData] = useState({
    labels: ['00-02', '02-04', '04-06', '06-08', '08-10', '10-12', '12-14', '14-16', '16-18', '18-20', '20-22', '22-24'],
    datasets: [
      {
        label: 'Emergency Calls',
        data: [8, 5, 12, 24, 36, 42, 38, 45, 48, 52, 40, 22],
        backgroundColor: 'rgba(239, 68, 68, 0.6)',
        borderColor: 'rgb(239, 68, 68)',
        borderWidth: 1
      }
    ]
  });

  const [metrics, setMetrics] = useState({
    totalCalls: 1247,
    avgResponseTime: 8.5,
    successRate: 94.2,
    criticalCases: 156,
    avgHospitalAdmission: 14.2,
    peakHour: '18:00-20:00'
  });

  const [trends, setTrends] = useState([
    { id: 1, metric: 'Response Time', value: '-12%', trend: 'down', period: 'vs last month' },
    { id: 2, metric: 'Call Volume', value: '+8%', trend: 'up', period: 'vs last week' },
    { id: 3, metric: 'Success Rate', value: '+2.3%', trend: 'up', period: 'vs last month' },
    { id: 4, metric: 'Critical Cases', value: '-5%', trend: 'down', period: 'vs last week' }
  ]);

  const [reports, setReports] = useState([
    { id: 1, title: 'Weekly Performance Report', date: '2024-01-15', type: 'PDF', size: '2.4 MB' },
    { id: 2, title: 'Monthly Emergency Analysis', date: '2024-01-10', type: 'Excel', size: '4.1 MB' },
    { id: 3, title: 'Hospital Performance Q4 2023', date: '2024-01-05', type: 'PDF', size: '3.2 MB' },
    { id: 4, title: 'Ambulance Fleet Utilization', date: '2024-01-01', type: 'CSV', size: '1.8 MB' },
    { id: 5, title: 'Response Time Analysis', date: '2023-12-28', type: 'PDF', size: '2.9 MB' }
  ]);

  const [predictiveData, setPredictiveData] = useState({
    nextHourCalls: '24-28',
    peakTime: '18:00-20:00',
    recommendedAmbulances: 4,
    highRiskAreas: ['Downtown', 'Northside Mall', 'Industrial Zone']
  });

  // Chart options
  const lineChartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Response Time Trends'
      }
    },
    scales: {
      y: {
        beginAtZero: false,
        min: 5,
        title: {
          display: true,
          text: 'Minutes'
        }
      }
    }
  };

  const barChartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      }
    },
    scales: {
      y: {
        beginAtZero: true
      }
    }
  };

  // Filter data based on time range
  const filterDataByTimeRange = (range) => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      let newLabels, newData;
      
      switch(range) {
        case '24h':
          newLabels = ['00', '04', '08', '12', '16', '20', '24'];
          newData = [8.2, 7.8, 8.5, 9.1, 8.7, 8.9, 8.4];
          break;
        case '7d':
          newLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
          newData = [9.2, 8.7, 8.1, 7.9, 8.5, 9.1, 8.8];
          break;
        case '30d':
          newLabels = ['Week 1', 'Week 2', 'Week 3', 'Week 4'];
          newData = [9.0, 8.5, 8.2, 8.7];
          break;
        default:
          newLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
          newData = [9.2, 8.7, 8.1, 7.9, 8.5, 9.1, 8.8];
      }
      
      setResponseTimeData({
        ...responseTimeData,
        labels: newLabels,
        datasets: [{
          ...responseTimeData.datasets[0],
          data: newData
        }]
      });
      
      setIsLoading(false);
    }, 500);
  };

  // Export report
  const handleExport = () => {
    alert(`Exporting analytics data as ${exportFormat.toUpperCase()}`);
    // In a real app, this would trigger a download
  };

  // Generate report
  const generateReport = () => {
    setIsLoading(true);
    setTimeout(() => {
      const newReport = {
        id: reports.length + 1,
        title: `${timeRange} Analytics Report - ${new Date().toISOString().split('T')[0]}`,
        date: new Date().toISOString().split('T')[0],
        type: exportFormat.toUpperCase(),
        size: `${(Math.random() * 3 + 1).toFixed(1)} MB`
      };
      
      setReports([newReport, ...reports]);
      setIsLoading(false);
      alert(`Report generated successfully: ${newReport.title}`);
    }, 1500);
  };

  // Handle time range change
  useEffect(() => {
    filterDataByTimeRange(timeRange);
  }, [timeRange]);

  return (
    <div className="analytics-container">
      {/* Header */}
      <header className="analytics-header">
        <div className="header-left">
          <div className="page-title">
            <h1><FaChartLine /> Analytics Center</h1>
            <div className="breadcrumb">Dashboard / Analytics Center</div>
          </div>
        </div>
        
        <div className="header-right">
          <div className="time-range-selector">
            <select 
              value={timeRange} 
              onChange={(e) => setTimeRange(e.target.value)}
              className="range-select"
            >
              <option value="24h">Last 24 Hours</option>
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
              <option value="90d">Last 90 Days</option>
            </select>
          </div>
          
          <button className="btn btn-primary" onClick={generateReport} disabled={isLoading}>
            <FaFileExport /> {isLoading ? 'Generating...' : 'Generate Report'}
          </button>
          
          <button className="btn btn-secondary">
            <FaSync /> Refresh Data
          </button>
        </div>
      </header>

      {/* Metrics Overview */}
      <section className="metrics-overview">
        <div className="metric-card">
          <div className="metric-icon" style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)' }}>
            <FaClock />
          </div>
          <div className="metric-content">
            <h3>Avg. Response Time</h3>
            <div className="metric-value">{metrics.avgResponseTime}<span className="unit">min</span></div>
            <div className="metric-trend down">
              <FaArrowDown /> 12% from last month
            </div>
          </div>
        </div>
        
        <div className="metric-card">
          <div className="metric-icon" style={{ backgroundColor: 'rgba(34, 197, 94, 0.1)' }}>
            <FaAmbulance />
          </div>
          <div className="metric-content">
            <h3>Total Calls</h3>
            <div className="metric-value">{metrics.totalCalls.toLocaleString()}</div>
            <div className="metric-trend up">
              <FaArrowUp /> 8% from last week
            </div>
          </div>
        </div>
        
        <div className="metric-card">
          <div className="metric-icon" style={{ backgroundColor: 'rgba(59, 130, 246, 0.1)' }}>
            <FaHospital />
          </div>
          <div className="metric-content">
            <h3>Success Rate</h3>
            <div className="metric-value">{metrics.successRate}%</div>
            <div className="metric-trend up">
              <FaArrowUp /> 2.3% from last month
            </div>
          </div>
        </div>
        
        <div className="metric-card">
          <div className="metric-icon" style={{ backgroundColor: 'rgba(249, 115, 22, 0.1)' }}>
            <FaExclamationTriangle />
          </div>
          <div className="metric-content">
            <h3>Critical Cases</h3>
            <div className="metric-value">{metrics.criticalCases}</div>
            <div className="metric-trend down">
              <FaArrowDown /> 5% from last week
            </div>
          </div>
        </div>
      </section>

      {/* Tabs Navigation */}
      <div className="analytics-tabs">
        <button 
          className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          <FaChartLine /> Overview
        </button>
        <button 
          className={`tab-btn ${activeTab === 'performance' ? 'active' : ''}`}
          onClick={() => setActiveTab('performance')}
        >
          <FaChartBar /> Performance
        </button>
        <button 
          className={`tab-btn ${activeTab === 'reports' ? 'active' : ''}`}
          onClick={() => setActiveTab('reports')}
        >
          <FaFileExport /> Reports
        </button>
        <button 
          className={`tab-btn ${activeTab === 'predictive' ? 'active' : ''}`}
          onClick={() => setActiveTab('predictive')}
        >
          <FaChartPie /> Predictive Analytics
        </button>
      </div>

      {/* Main Content */}
      <div className="analytics-content">
        {activeTab === 'overview' && (
          <div className="overview-grid">
            {/* Response Time Chart */}
            <div className="chart-card full-width">
              <div className="chart-header">
                <h3>Response Time Analysis</h3>
                <div className="chart-actions">
                  <button className="action-btn">
                    <FaDownload />
                  </button>
                  <button className="action-btn">
                    <FaFilter />
                  </button>
                </div>
              </div>
              <div className="chart-container">
                <Line data={responseTimeData} options={lineChartOptions} />
              </div>
            </div>

            {/* Emergency Types */}
            <div className="chart-card">
              <div className="chart-header">
                <h3>Emergency Type Distribution</h3>
                <span className="info-badge">{emergencyTypeData.datasets[0].data.reduce((a, b) => a + b, 0)} cases</span>
              </div>
              <div className="chart-container">
                <Pie data={emergencyTypeData} />
              </div>
            </div>

            {/* Time of Day Analysis */}
            <div className="chart-card">
              <div className="chart-header">
                <h3>Calls by Time of Day</h3>
                <div className="peak-indicator">
                  <FaClock /> Peak: {metrics.peakHour}
                </div>
              </div>
              <div className="chart-container">
                <Bar data={timeOfDayData} options={barChartOptions} />
              </div>
            </div>

            {/* Trends & Insights */}
            <div className="insights-card">
              <div className="insights-header">
                <h3>Key Trends & Insights</h3>
                <FaInfoCircle />
              </div>
              <div className="insights-list">
                {trends.map(trend => (
                  <div key={trend.id} className="insight-item">
                    <div className="insight-metric">{trend.metric}</div>
                    <div className={`insight-value ${trend.trend}`}>
                      {trend.value}
                      {trend.trend === 'up' ? <FaArrowUp /> : <FaArrowDown />}
                    </div>
                    <div className="insight-period">{trend.period}</div>
                  </div>
                ))}
              </div>
              <div className="insights-footer">
                <p>Response times improving despite 8% increase in call volume</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'performance' && (
          <div className="performance-grid">
            {/* Hospital Performance */}
            <div className="chart-card full-width">
              <div className="chart-header">
                <h3>Hospital Performance Comparison</h3>
                <select className="metric-select">
                  <option>Admission Time</option>
                  <option>Patient Satisfaction</option>
                  <option>Readmission Rate</option>
                </select>
              </div>
              <div className="chart-container">
                <Bar 
                  data={hospitalPerformanceData} 
                  options={{
                    ...barChartOptions,
                    scales: {
                      y: {
                        beginAtZero: true,
                        title: {
                          display: true,
                          text: 'Minutes / Percentage'
                        }
                      }
                    }
                  }} 
                />
              </div>
            </div>

            {/* Performance Metrics */}
            <div className="metrics-grid">
              <div className="metric-detail">
                <div className="detail-header">
                  <FaAmbulance />
                  <h4>Ambulance Utilization</h4>
                </div>
                <div className="detail-content">
                  <div className="detail-value">78%</div>
                  <div className="detail-progress">
                    <div className="progress-bar" style={{ width: '78%' }}></div>
                  </div>
                  <div className="detail-label">Optimal range: 70-85%</div>
                </div>
              </div>

              <div className="metric-detail">
                <div className="detail-header">
                  <FaHospital />
                  <h4>Hospital Turnaround</h4>
                </div>
                <div className="detail-content">
                  <div className="detail-value">{metrics.avgHospitalAdmission} min</div>
                  <div className="detail-progress">
                    <div className="progress-bar warning" style={{ width: '65%' }}></div>
                  </div>
                  <div className="detail-label">Target: 12 min</div>
                </div>
              </div>

              <div className="metric-detail">
                <div className="detail-header">
                  <FaUserMd />
                  <h4>Staff Efficiency</h4>
                </div>
                <div className="detail-content">
                  <div className="detail-value">91%</div>
                  <div className="detail-progress">
                    <div className="progress-bar success" style={{ width: '91%' }}></div>
                  </div>
                  <div className="detail-label">Above target (85%)</div>
                </div>
              </div>
            </div>

            {/* Geographic Analysis */}
            <div className="chart-card full-width">
              <div className="chart-header">
                <h3>Geographic Hotspots</h3>
                <div className="map-legend">
                  <span className="legend-item high">High Volume</span>
                  <span className="legend-item medium">Medium Volume</span>
                  <span className="legend-item low">Low Volume</span>
                </div>
              </div>
              <div className="geographic-visualization">
                <div className="map-container">
                  <div className="hotspot" style={{ top: '20%', left: '30%' }}>
                    <div className="hotspot-marker high">Downtown</div>
                    <div className="hotspot-value">142 calls</div>
                  </div>
                  <div className="hotspot" style={{ top: '45%', left: '60%' }}>
                    <div className="hotspot-marker medium">Northside</div>
                    <div className="hotspot-value">87 calls</div>
                  </div>
                  <div className="hotspot" style={{ top: '70%', left: '40%' }}>
                    <div className="hotspot-marker high">Industrial Zone</div>
                    <div className="hotspot-value">128 calls</div>
                  </div>
                  <div className="hotspot" style={{ top: '35%', left: '15%' }}>
                    <div className="hotspot-marker low">Suburbs</div>
                    <div className="hotspot-value">45 calls</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'reports' && (
          <div className="reports-grid">
            {/* Report Generator */}
            <div className="report-generator">
              <div className="generator-header">
                <h3>Generate Custom Report</h3>
                <FaCogs />
              </div>
              <div className="generator-form">
                <div className="form-group">
                  <label>Report Type</label>
                  <select className="form-select" value={exportFormat} onChange={(e) => setExportFormat(e.target.value)}>
                    <option value="pdf">PDF Document</option>
                    <option value="excel">Excel Spreadsheet</option>
                    <option value="csv">CSV Data</option>
                    <option value="json">JSON Data</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label>Time Period</label>
                  <div className="period-selector">
                    <button className={`period-btn ${timeRange === '7d' ? 'active' : ''}`} onClick={() => setTimeRange('7d')}>
                      7 Days
                    </button>
                    <button className={`period-btn ${timeRange === '30d' ? 'active' : ''}`} onClick={() => setTimeRange('30d')}>
                      30 Days
                    </button>
                    <button className={`period-btn ${timeRange === '90d' ? 'active' : ''}`} onClick={() => setTimeRange('90d')}>
                      90 Days
                    </button>
                  </div>
                </div>
                
                <div className="form-group">
                  <label>Include Metrics</label>
                  <div className="metrics-checkboxes">
                    <label className="checkbox-label">
                      <input type="checkbox" defaultChecked /> Response Times
                    </label>
                    <label className="checkbox-label">
                      <input type="checkbox" defaultChecked /> Call Volume
                    </label>
                    <label className="checkbox-label">
                      <input type="checkbox" defaultChecked /> Hospital Performance
                    </label>
                    <label className="checkbox-label">
                      <input type="checkbox" /> Financial Data
                    </label>
                  </div>
                </div>
                
                <div className="form-actions">
                  <button className="btn btn-primary" onClick={generateReport} disabled={isLoading}>
                    {isLoading ? 'Generating...' : 'Generate Report'}
                  </button>
                  <button className="btn btn-secondary" onClick={handleExport}>
                    <FaDownload /> Export
                  </button>
                </div>
              </div>
            </div>

            {/* Report History */}
            <div className="reports-history">
              <div className="history-header">
                <h3>Report History</h3>
                <div className="history-controls">
                  <input type="text" placeholder="Search reports..." className="search-input" />
                  <button className="action-btn">
                    <FaFilter />
                  </button>
                </div>
              </div>
              
              <div className="reports-list">
                {reports.map(report => (
                  <div key={report.id} className="report-item">
                    <div className="report-info">
                      <div className="report-title">{report.title}</div>
                      <div className="report-meta">
                        <span className="report-date">
                          <FaCalendarAlt /> {report.date}
                        </span>
                        <span className="report-type">{report.type}</span>
                        <span className="report-size">{report.size}</span>
                      </div>
                    </div>
                    <div className="report-actions">
                      <button className="action-btn" title="Download">
                        <FaDownload />
                      </button>
                      <button className="action-btn" title="Print">
                        <FaPrint />
                      </button>
                      <button className="action-btn" title="Share">
                        <FaFileExport />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="reports-footer">
                <button className="btn btn-outline">
                  <FaChevronLeft /> Previous
                </button>
                <div className="page-info">Page 1 of 3</div>
                <button className="btn btn-outline">
                  Next <FaChevronRight />
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'predictive' && (
          <div className="predictive-grid">
            {/* Predictive Insights */}
            <div className="predictive-insights">
              <div className="insights-header">
                <h3>Predictive Analytics</h3>
                <span className="live-badge">Live Forecast</span>
              </div>
              
              <div className="prediction-metrics">
                <div className="prediction-card">
                  <div className="prediction-icon">
                    <FaBell />
                  </div>
                  <div className="prediction-content">
                    <div className="prediction-label">Expected Calls (Next Hour)</div>
                    <div className="prediction-value">{predictiveData.nextHourCalls}</div>
                    <div className="prediction-confidence">85% confidence</div>
                  </div>
                </div>
                
                <div className="prediction-card">
                  <div className="prediction-icon">
                    <FaClock />
                  </div>
                  <div className="prediction-content">
                    <div className="prediction-label">Peak Time Today</div>
                    <div className="prediction-value">{predictiveData.peakTime}</div>
                    <div className="prediction-confidence">Based on historical patterns</div>
                  </div>
                </div>
                
                <div className="prediction-card">
                  <div className="prediction-icon">
                    <FaAmbulance />
                  </div>
                  <div className="prediction-content">
                    <div className="prediction-label">Recommended Ambulances</div>
                    <div className="prediction-value">{predictiveData.recommendedAmbulances}</div>
                    <div className="prediction-confidence">To maintain optimal response</div>
                  </div>
                </div>
              </div>
              
              <div className="risk-areas">
                <h4>High-Risk Areas (Next 24h)</h4>
                <div className="risk-list">
                  {predictiveData.highRiskAreas.map((area, index) => (
                    <div key={index} className="risk-item">
                      <div className="risk-marker"></div>
                      <div className="risk-location">{area}</div>
                      <div className="risk-probability">
                        <div className="probability-bar" style={{ width: `${85 - index * 20}%` }}></div>
                        <span>{85 - index * 20}% probability</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Forecast Chart */}
            <div className="forecast-chart">
              <div className="chart-header">
                <h3>Call Volume Forecast</h3>
                <select className="forecast-select">
                  <option>Next 24 Hours</option>
                  <option>Next 7 Days</option>
                  <option>Next 30 Days</option>
                </select>
              </div>
              <div className="chart-container">
                {/* Simulated forecast chart */}
                <div className="forecast-visualization">
                  <div className="forecast-line"></div>
                  <div className="forecast-point" style={{ left: '10%', top: '60%' }}>
                    <div className="point-tooltip">Now: 42 calls</div>
                  </div>
                  <div className="forecast-point predicted" style={{ left: '30%', top: '75%' }}>
                    <div className="point-tooltip">+2h: 48 calls</div>
                  </div>
                  <div className="forecast-point predicted" style={{ left: '50%', top: '85%' }}>
                    <div className="point-tooltip">+6h: 52 calls</div>
                  </div>
                  <div className="forecast-point predicted" style={{ left: '70%', top: '65%' }}>
                    <div className="point-tooltip">+12h: 38 calls</div>
                  </div>
                  <div className="forecast-point predicted" style={{ left: '90%', top: '50%' }}>
                    <div className="point-tooltip">+24h: 28 calls</div>
                  </div>
                </div>
                <div className="forecast-legend">
                  <div className="legend-item">
                    <div className="legend-line actual"></div>
                    <span>Actual</span>
                  </div>
                  <div className="legend-item">
                    <div className="legend-line predicted"></div>
                    <span>Predicted</span>
                  </div>
                  <div className="legend-item">
                    <div className="legend-area"></div>
                    <span>Confidence Interval</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="analytics-footer">
        <div className="footer-left">
          <div className="data-info">
            <span className="data-status">
              <div className="status-dot online"></div>
              Data updated: {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
            <span className="data-source">Source: Dispatch System API v2.4</span>
          </div>
        </div>
        
        <div className="footer-right">
          <button className="btn btn-outline">
            <FaInfoCircle /> About Analytics
          </button>
          <button className="btn btn-outline">
            <FaCogs /> Settings
          </button>
        </div>
      </footer>
    </div>
  );
};

export default AnalyticsCenter;