// src/components/settings/SettingsCenter.jsx
import React, { useState, useEffect } from 'react';
import './SettingsCenter.css';
import {
  FaCog,
  FaBell,
  FaMapMarkerAlt,
  FaAmbulance,
  FaHospital,
  FaDatabase,
  FaShieldAlt,
  FaUserShield,
  FaKey,
  FaNetworkWired,
  FaChartLine,
  FaUsers,
  FaSms,
  FaPhoneAlt,
  FaDesktop,
  FaMobileAlt,
  FaSave,
  FaUndo,
  FaCheckCircle,
  FaExclamationTriangle,
  FaEye,
  FaEyeSlash,
  FaSync,
  FaUpload,
  FaDownload,
  FaTrash,
  FaPlus,
  FaEdit,
  FaSearch,
  FaFilter,
  FaHistory,
  FaCode,
  FaPlug,
  FaServer,
  FaCloud,
  FaLock,
  FaUnlock,
  FaPalette,
  FaLanguage,
  FaClock,
  FaCalendarAlt,
  FaGlobe,
  FaQuestionCircle,
  FaCogs,
  FaRegBell,
  FaRegClock,
  FaRegChartBar,
  FaRegUserCircle,
  FaRegMap,
  FaRegHospital,
  FaRegCompass,
  FaRegStar,
  FaRegMoon,
  FaRegSun,
  FaRegCircle,
  FaRegSquare,
  FaRegCheckCircle,
  FaRegTimesCircle,
  FaChevronRight,
  FaChevronDown,
  FaArrowRight,
  FaExternalLinkAlt
} from 'react-icons/fa';

const SettingsCenter = () => {
  // Main state for all settings
  const [settings, setSettings] = useState({
    // System Settings
    system: {
      instanceName: 'SmartDispatch Pro',
      systemId: 'SD-EMS-2024-001',
      version: 'v3.2.1',
      licenseType: 'Enterprise',
      licenseExpiry: '2024-12-31',
      autoBackup: true,
      backupInterval: 24, // hours
      backupRetention: 30, // days
      dataEncryption: true,
      sessionTimeout: 30, // minutes
      maintenanceMode: false,
      apiRateLimit: 100, // requests per minute
      logLevel: 'info',
      auditLogging: true,
      diagnosticTelemetry: true,
    },
    
    // Notification Settings
    notifications: {
      emailNotifications: true,
      emailPriorityLevel: 'high',
      smsNotifications: true,
      smsPriorityLevel: 'critical',
      pushNotifications: true,
      soundAlerts: true,
      desktopNotifications: true,
      notificationVolume: 80,
      criticalAlerts: {
        enabled: true,
        overrideSilent: true,
        repeatCount: 3,
        repeatInterval: 30, // seconds
      },
      alertCategories: {
        emergencyCalls: true,
        ambulanceStatus: true,
        hospitalUpdates: true,
        systemAlerts: true,
        maintenanceAlerts: true,
        weatherAlerts: true,
        trafficAlerts: true,
        personnelUpdates: true,
      },
      quietHours: {
        enabled: false,
        startTime: '22:00',
        endTime: '06:00',
        exceptions: ['Critical', 'High'],
      },
    },
    
    // Dispatch Settings
    dispatch: {
      autoDispatch: true,
      dispatchAlgorithm: 'intelligent',
      responseTimeTarget: 8, // minutes
      maxDispatchRadius: 50, // km
      backupAmbulanceDistance: 5, // km
      dynamicRepositioning: true,
      repositioningInterval: 15, // minutes
      ambulanceTimeout: 45, // minutes
      hospitalRouting: 'optimal',
      trafficWeight: 0.7,
      distanceWeight: 0.3,
      priorityThresholds: {
        critical: 2, // minutes
        high: 5,
        medium: 10,
        low: 15,
      },
      escalationRules: {
        enableEscalation: true,
        escalationDelay: 5, // minutes
        maxEscalationLevel: 3,
        notifySupervisor: true,
        notifyAdministrator: false,
      },
    },
    
    // Map & Location Settings
    maps: {
      defaultMapProvider: 'openstreetmap',
      mapLayers: {
        traffic: true,
        weather: true,
        hospitals: true,
        ambulances: true,
        incidents: true,
        routes: true,
        zones: true,
      },
      refreshRate: 10, // seconds
      autoZoom: true,
      clusterMarkers: true,
      clusterDistance: 50, // pixels
      showHeatmap: true,
      heatmapIntensity: 0.7,
      customMarkers: true,
      mapStyles: [
        { id: 'standard', name: 'Standard', active: true },
        { id: 'dark', name: 'Dark Mode', active: false },
        { id: 'satellite', name: 'Satellite', active: false },
        { id: 'terrain', name: 'Terrain', active: false },
      ],
      geofencing: {
        enabled: true,
        alertOnEnter: true,
        alertOnExit: true,
        zones: [
          { id: 1, name: 'Downtown Core', radius: 5, color: '#ff0000' },
          { id: 2, name: 'Hospital Zone', radius: 3, color: '#00ff00' },
          { id: 3, name: 'Highway Corridor', radius: 10, color: '#0000ff' },
        ],
      },
    },
    
    // Hospital Settings
    hospitals: {
      syncInterval: 15, // minutes
      capacityThresholds: {
        critical: 90,
        warning: 75,
        normal: 50,
      },
      autoAssignment: true,
      fallbackHospitals: [1, 3, 4], // Hospital IDs
      specialtyRouting: true,
      maxDistance: 30, // km
      notifyOnCapacityChange: true,
      capacityChangeThreshold: 10, // percentage
      bedManagement: {
        reserveICU: 2,
        reserveGeneral: 5,
        overflowStrategy: 'redistribute',
      },
    },
    
    // Ambulance Settings
    ambulances: {
      fleetManagement: {
        minAvailable: 3,
        maxConcurrent: 15,
        rotationSchedule: 'balanced',
        maintenanceReminder: 7, // days before due
      },
      equipmentTracking: true,
      equipmentChecks: {
        daily: true,
        preShift: true,
        postShift: true,
      },
      crewRequirements: {
        minCrew: 2,
        maxCrew: 3,
        certificationCheck: true,
        requiredCertifications: ['BLS', 'ALS', 'EMT'],
      },
      statusUpdateInterval: 30, // seconds
      gpsAccuracy: 10, // meters
      telemetryData: {
        speed: true,
        location: true,
        fuel: true,
        temperature: true,
        equipmentStatus: true,
      },
    },
    
    // User & Role Settings
    users: {
      sessionManagement: {
        maxSessions: 3,
        concurrentSessions: true,
        forceLogout: true,
      },
      passwordPolicy: {
        minLength: 12,
        requireUppercase: true,
        requireLowercase: true,
        requireNumbers: true,
        requireSpecial: true,
        expiryDays: 90,
        historySize: 5,
        lockoutAttempts: 5,
        lockoutDuration: 15, // minutes
      },
      twoFactorAuth: {
        enabled: true,
        methods: ['email', 'sms', 'authenticator'],
        defaultMethod: 'authenticator',
      },
      rolePermissions: {
        dispatcher: ['view_calls', 'dispatch', 'view_maps', 'basic_reports'],
        supervisor: ['all_dispatcher', 'manage_users', 'advanced_reports', 'system_config'],
        admin: ['full_access', 'system_settings', 'user_management', 'audit_logs'],
        medic: ['view_assigned', 'update_status', 'patient_info'],
      },
      defaultRoles: {
        newUser: 'dispatcher',
        guest: 'viewer',
      },
    },
    
    // Integration Settings
    integrations: {
      apis: {
        weatherService: {
          enabled: true,
          provider: 'openweathermap',
          updateInterval: 30, // minutes
        },
        trafficService: {
          enabled: true,
          provider: 'google',
          updateInterval: 5, // minutes
        },
        hospitalEHR: {
          enabled: false,
          provider: 'epic',
          syncPatientData: false,
        },
        emergencyServices: {
          enabled: true,
          providers: ['police', 'fire', 'rescue'],
          autoNotify: true,
        },
      },
      webhooks: [
        {
          id: 1,
          name: 'Emergency Alert',
          url: 'https://api.emergency.gov/alerts',
          events: ['critical_call', 'major_incident'],
          active: true,
        },
        {
          id: 2,
          name: 'Hospital Update',
          url: 'https://api.hospitals.net/updates',
          events: ['capacity_change', 'status_change'],
          active: true,
        },
      ],
      externalSystems: {
        cadIntegration: true,
        gisIntegration: true,
        pagingSystem: true,
        radioSystem: false,
      },
    },
    
    // Appearance Settings
    appearance: {
      theme: 'light',
      themes: {
        light: {
          primary: '#2563eb',
          secondary: '#64748b',
          success: '#10b981',
          warning: '#f59e0b',
          danger: '#ef4444',
          info: '#3b82f6',
        },
        dark: {
          primary: '#3b82f6',
          secondary: '#94a3b8',
          success: '#10b981',
          warning: '#f59e0b',
          danger: '#ef4444',
          info: '#3b82f6',
        },
        highContrast: {
          primary: '#000000',
          secondary: '#666666',
          success: '#008000',
          warning: '#ffa500',
          danger: '#ff0000',
          info: '#0000ff',
        },
      },
      layout: {
        sidebarPosition: 'left',
        sidebarCollapsed: false,
        density: 'comfortable', // compact, comfortable, spacious
        animations: true,
        reduceMotion: false,
        fontSize: 16, // px
        fontFamily: 'Inter, system-ui, sans-serif',
      },
      dashboard: {
        defaultView: 'overview',
        refreshInterval: 30, // seconds
        autoRefresh: true,
        widgets: [
          { id: 'stats', name: 'Statistics', enabled: true, position: 1 },
          { id: 'queue', name: 'Dispatch Queue', enabled: true, position: 2 },
          { id: 'fleet', name: 'Ambulance Fleet', enabled: true, position: 3 },
          { id: 'hospitals', name: 'Hospitals', enabled: true, position: 4 },
          { id: 'traffic', name: 'Traffic', enabled: true, position: 5 },
          { id: 'map', name: 'Live Map', enabled: true, position: 6 },
        ],
      },
    },
    
    // Data & Backup Settings
    data: {
      backup: {
        autoBackup: true,
        backupFrequency: 'daily',
        backupTime: '02:00',
        retentionPeriod: 90, // days
        compression: true,
        encryption: true,
        locations: [
          { id: 1, type: 'local', path: '/backups', active: true },
          { id: 2, type: 'cloud', provider: 'aws', active: true },
          { id: 3, type: 'nas', path: 'nas://backup/', active: false },
        ],
      },
      export: {
        formats: ['csv', 'json', 'pdf', 'excel'],
        defaultFormat: 'csv',
        includeSensitive: false,
        exportLocation: 'downloads',
        autoExport: false,
        exportSchedule: 'weekly',
      },
      cleanup: {
        autoCleanup: true,
        keepCallHistory: 365, // days
        keepAuditLogs: 180,
        keepSystemLogs: 90,
        keepTempFiles: 7,
        cleanupSchedule: 'daily',
      },
    },
  });

  const [activeTab, setActiveTab] = useState('system');
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState(null);
  const [showAdvanced, setShowAdvanced] = useState({});
  const [searchTerm, setSearchTerm] = useState('');
  const [configHistory, setConfigHistory] = useState([]);
  const [backupStatus, setBackupStatus] = useState(null);
  const [importFile, setImportFile] = useState(null);

  // Tabs configuration
  const tabs = [
    { id: 'system', name: 'System', icon: <FaCog />, color: '#3b82f6' },
    { id: 'notifications', name: 'Notifications', icon: <FaBell />, color: '#f59e0b' },
    { id: 'dispatch', name: 'Dispatch', icon: <FaAmbulance />, color: '#ef4444' },
    { id: 'maps', name: 'Maps & Location', icon: <FaMapMarkerAlt />, color: '#10b981' },
    { id: 'hospitals', name: 'Hospitals', icon: <FaHospital />, color: '#8b5cf6' },
    { id: 'ambulances', name: 'Ambulances', icon: <FaAmbulance />, color: '#06b6d4' },
    { id: 'users', name: 'Users & Roles', icon: <FaUserShield />, color: '#ec4899' },
    { id: 'integrations', name: 'Integrations', icon: <FaNetworkWired />, color: '#6366f1' },
    { id: 'appearance', name: 'Appearance', icon: <FaPalette />, color: '#f97316' },
    { id: 'data', name: 'Data & Backup', icon: <FaDatabase />, color: '#64748b' },
    { id: 'security', name: 'Security', icon: <FaShieldAlt />, color: '#22c55e' },
  ];

  // Handle setting changes
  const handleSettingChange = (category, path, value) => {
    setSettings(prev => {
      const newSettings = { ...prev };
      const keys = path.split('.');
      let current = newSettings[category];
      
      // Navigate to the nested property
      for (let i = 0; i < keys.length - 1; i++) {
        current = current[keys[i]];
      }
      
      // Set the value
      current[keys[keys.length - 1]] = value;
      
      return newSettings;
    });
    
    // Add to history
    setConfigHistory(prev => [
      {
        timestamp: new Date().toISOString(),
        category,
        path,
        oldValue: getSettingValue(category, path),
        newValue: value,
        user: 'Current User'
      },
      ...prev.slice(0, 9) // Keep only last 10 changes
    ]);
  };

  // Get setting value by path
  const getSettingValue = (category, path) => {
    const keys = path.split('.');
    let current = settings[category];
    
    for (const key of keys) {
      if (current[key] === undefined) return undefined;
      current = current[key];
    }
    
    return current;
  };

  // Save settings
  const saveSettings = async () => {
    setIsSaving(true);
    setSaveStatus('saving');
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Save to localStorage or API
      localStorage.setItem('smartdispatch_settings', JSON.stringify(settings));
      
      setSaveStatus('success');
      setTimeout(() => setSaveStatus(null), 3000);
    } catch (error) {
      setSaveStatus('error');
      console.error('Failed to save settings:', error);
    } finally {
      setIsSaving(false);
    }
  };

  // Reset to defaults
  const resetSettings = () => {
    if (window.confirm('Are you sure you want to reset all settings to defaults? This action cannot be undone.')) {
      const defaults = {
        // ... (same as initial state)
      };
      setSettings(defaults);
      setSaveStatus('reset');
      setTimeout(() => setSaveStatus(null), 3000);
    }
  };

  // Export settings
  const exportSettings = () => {
    const dataStr = JSON.stringify(settings, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `smartdispatch-settings-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  // Import settings
  const importSettings = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const importedSettings = JSON.parse(e.target.result);
        setSettings(importedSettings);
        setSaveStatus('imported');
        setTimeout(() => setSaveStatus(null), 3000);
      } catch (error) {
        alert('Invalid settings file format');
      }
    };
    reader.readAsText(file);
  };

  // Toggle advanced options
  const toggleAdvanced = (section) => {
    setShowAdvanced(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  // Run backup
  const runBackup = async () => {
    setBackupStatus('running');
    // Simulate backup process
    await new Promise(resolve => setTimeout(resolve, 2000));
    setBackupStatus('completed');
    setTimeout(() => setBackupStatus(null), 3000);
  };

  // Render setting controls based on type
  const renderSettingControl = (category, path, label, type = 'text', options = {}) => {
    const value = getSettingValue(category, path);
    
    switch (type) {
      case 'checkbox':
        return (
          <div className="setting-control checkbox">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={value}
                onChange={(e) => handleSettingChange(category, path, e.target.checked)}
              />
              <span className="checkbox-custom"></span>
              <span className="checkbox-text">{label}</span>
            </label>
            {options.description && (
              <div className="setting-description">{options.description}</div>
            )}
          </div>
        );

      case 'select':
        return (
          <div className="setting-control select">
            <label className="select-label">{label}</label>
            <select
              value={value}
              onChange={(e) => handleSettingChange(category, path, e.target.value)}
              className="setting-select"
            >
              {options.options?.map(opt => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            {options.description && (
              <div className="setting-description">{options.description}</div>
            )}
          </div>
        );

      case 'number':
        return (
          <div className="setting-control number">
            <label className="number-label">{label}</label>
            <div className="number-input-group">
              <input
                type="number"
                value={value}
                onChange={(e) => handleSettingChange(category, path, parseFloat(e.target.value))}
                min={options.min}
                max={options.max}
                step={options.step || 1}
                className="setting-input"
              />
              {options.unit && <span className="input-unit">{options.unit}</span>}
            </div>
            {options.description && (
              <div className="setting-description">{options.description}</div>
            )}
          </div>
        );

      case 'range':
        return (
          <div className="setting-control range">
            <label className="range-label">
              {label} <span className="range-value">{value}{options.unit}</span>
            </label>
            <input
              type="range"
              value={value}
              onChange={(e) => handleSettingChange(category, path, parseFloat(e.target.value))}
              min={options.min}
              max={options.max}
              step={options.step || 1}
              className="setting-range"
            />
            <div className="range-labels">
              <span>{options.min}{options.unit}</span>
              <span>{options.max}{options.unit}</span>
            </div>
            {options.description && (
              <div className="setting-description">{options.description}</div>
            )}
          </div>
        );

      case 'color':
        return (
          <div className="setting-control color">
            <label className="color-label">{label}</label>
            <div className="color-input-group">
              <input
                type="color"
                value={value}
                onChange={(e) => handleSettingChange(category, path, e.target.value)}
                className="setting-color"
              />
              <input
                type="text"
                value={value}
                onChange={(e) => handleSettingChange(category, path, e.target.value)}
                className="setting-color-text"
                placeholder="#000000"
              />
            </div>
            {options.description && (
              <div className="setting-description">{options.description}</div>
            )}
          </div>
        );

      case 'time':
        return (
          <div className="setting-control time">
            <label className="time-label">{label}</label>
            <input
              type="time"
              value={value}
              onChange={(e) => handleSettingChange(category, path, e.target.value)}
              className="setting-input"
            />
            {options.description && (
              <div className="setting-description">{options.description}</div>
            )}
          </div>
        );

      default:
        return (
          <div className="setting-control text">
            <label className="text-label">{label}</label>
            <input
              type="text"
              value={value || ''}
              onChange={(e) => handleSettingChange(category, path, e.target.value)}
              className="setting-input"
              placeholder={options.placeholder}
            />
            {options.description && (
              <div className="setting-description">{options.description}</div>
            )}
          </div>
        );
    }
  };

  // Render current tab content
  const renderTabContent = () => {
    switch (activeTab) {
      case 'system':
        return (
          <div className="settings-content">
            <div className="settings-section">
              <h3 className="section-title">
                <FaCog /> System Configuration
              </h3>
              <div className="settings-grid">
                {renderSettingControl('system', 'instanceName', 'Instance Name', 'text', {
                  description: 'Display name for your SmartDispatch instance'
                })}
                {renderSettingControl('system', 'autoBackup', 'Automatic Backup', 'checkbox', {
                  description: 'Automatically backup system data at scheduled intervals'
                })}
                {renderSettingControl('system', 'backupInterval', 'Backup Interval', 'number', {
                  description: 'Hours between automatic backups',
                  min: 1,
                  max: 168,
                  unit: 'hours'
                })}
                {renderSettingControl('system', 'sessionTimeout', 'Session Timeout', 'number', {
                  description: 'Minutes of inactivity before automatic logout',
                  min: 5,
                  max: 240,
                  unit: 'minutes'
                })}
                {renderSettingControl('system', 'logLevel', 'Log Level', 'select', {
                  description: 'Verbosity of system logging',
                  options: [
                    { value: 'debug', label: 'Debug (Most Verbose)' },
                    { value: 'info', label: 'Info (Recommended)' },
                    { value: 'warn', label: 'Warnings Only' },
                    { value: 'error', label: 'Errors Only' }
                  ]
                })}
              </div>
            </div>

            <div className="settings-section">
              <div className="section-header" onClick={() => toggleAdvanced('system_advanced')}>
                <h4 className="section-subtitle">
                  <FaCode /> Advanced System Settings
                  <span className="toggle-icon">
                    {showAdvanced['system_advanced'] ? <FaChevronDown /> : <FaChevronRight />}
                  </span>
                </h4>
              </div>
              {showAdvanced['system_advanced'] && (
                <div className="settings-grid">
                  {renderSettingControl('system', 'apiRateLimit', 'API Rate Limit', 'number', {
                    description: 'Maximum API requests per minute per user',
                    min: 10,
                    max: 1000,
                    unit: 'requests/min'
                  })}
                  {renderSettingControl('system', 'dataEncryption', 'Data Encryption', 'checkbox', {
                    description: 'Encrypt sensitive data at rest'
                  })}
                  {renderSettingControl('system', 'auditLogging', 'Audit Logging', 'checkbox', {
                    description: 'Log all user actions for security auditing'
                  })}
                  {renderSettingControl('system', 'diagnosticTelemetry', 'Diagnostic Telemetry', 'checkbox', {
                    description: 'Send anonymous usage data to improve the system'
                  })}
                </div>
              )}
            </div>

            <div className="system-info-card">
              <h4>System Information</h4>
              <div className="info-grid">
                <div className="info-item">
                  <span className="info-label">Version:</span>
                  <span className="info-value">{settings.system.version}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">License Type:</span>
                  <span className="info-value badge">{settings.system.licenseType}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">License Expiry:</span>
                  <span className="info-value">{settings.system.licenseExpiry}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">System ID:</span>
                  <span className="info-value">{settings.system.systemId}</span>
                </div>
              </div>
            </div>
          </div>
        );

      case 'notifications':
        return (
          <div className="settings-content">
            <div className="settings-section">
              <h3 className="section-title">
                <FaBell /> Notification Channels
              </h3>
              <div className="settings-grid">
                {renderSettingControl('notifications', 'emailNotifications', 'Email Notifications', 'checkbox', {
                  description: 'Send notifications via email'
                })}
                {renderSettingControl('notifications', 'smsNotifications', 'SMS Notifications', 'checkbox', {
                  description: 'Send notifications via SMS'
                })}
                {renderSettingControl('notifications', 'pushNotifications', 'Push Notifications', 'checkbox', {
                  description: 'Send push notifications to mobile devices'
                })}
                {renderSettingControl('notifications', 'soundAlerts', 'Sound Alerts', 'checkbox', {
                  description: 'Play sounds for incoming alerts'
                })}
                {renderSettingControl('notifications', 'notificationVolume', 'Alert Volume', 'range', {
                  description: 'Volume for notification sounds',
                  min: 0,
                  max: 100,
                  unit: '%'
                })}
              </div>
            </div>

            <div className="settings-section">
              <h4 className="section-subtitle">
                <FaRegBell /> Alert Categories
              </h4>
              <div className="category-grid">
                {Object.entries(settings.notifications.alertCategories).map(([key, value]) => (
                  <div key={key} className="category-item">
                    {renderSettingControl('notifications', `alertCategories.${key}`, 
                      key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase()),
                      'checkbox'
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="settings-section">
              <h4 className="section-subtitle">
                <FaRegClock /> Quiet Hours
              </h4>
              <div className="settings-grid">
                {renderSettingControl('notifications', 'quietHours.enabled', 'Enable Quiet Hours', 'checkbox', {
                  description: 'Reduce notifications during specified hours'
                })}
                {renderSettingControl('notifications', 'quietHours.startTime', 'Start Time', 'time')}
                {renderSettingControl('notifications', 'quietHours.endTime', 'End Time', 'time')}
              </div>
            </div>
          </div>
        );

      // Add other tab contents similarly...
      case 'dispatch':
        return (
          <div className="settings-content">
            <div className="settings-section">
              <h3 className="section-title">
                <FaAmbulance /> Dispatch Configuration
              </h3>
              <div className="settings-grid">
                {renderSettingControl('dispatch', 'autoDispatch', 'Auto Dispatch', 'checkbox', {
                  description: 'Automatically assign ambulances to incoming calls'
                })}
                {renderSettingControl('dispatch', 'responseTimeTarget', 'Response Time Target', 'number', {
                  description: 'Target response time in minutes',
                  min: 1,
                  max: 30,
                  unit: 'minutes'
                })}
                {renderSettingControl('dispatch', 'dispatchAlgorithm', 'Dispatch Algorithm', 'select', {
                  description: 'Algorithm used for ambulance assignment',
                  options: [
                    { value: 'nearest', label: 'Nearest Available' },
                    { value: 'fastest', label: 'Fastest ETA' },
                    { value: 'intelligent', label: 'Intelligent (Recommended)' },
                    { value: 'manual', label: 'Manual Only' }
                  ]
                })}
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="settings-content">
            <div className="empty-state">
              <FaCogs className="empty-icon" />
              <h3>Settings Content</h3>
              <p>Configuration options for {activeTab} will appear here.</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="settings-center">
      {/* Header */}
      <div className="settings-header">
        <div className="header-left">
          <h1 className="page-title">
            <FaCogs /> Settings Center
          </h1>
          <p className="page-subtitle">
            Configure and customize your SmartDispatch system
          </p>
        </div>
        <div className="header-right">
          <div className="header-actions">
            <button 
              className="btn btn-secondary" 
              onClick={resetSettings}
              disabled={isSaving}
            >
              <FaUndo /> Reset to Defaults
            </button>
            <button 
              className="btn btn-primary" 
              onClick={saveSettings}
              disabled={isSaving}
            >
              {isSaving ? (
                <>
                  <FaSync className="spin" /> Saving...
                </>
              ) : (
                <>
                  <FaSave /> Save Changes
                </>
              )}
            </button>
          </div>
          {saveStatus && (
            <div className={`save-status ${saveStatus}`}>
              {saveStatus === 'success' && <FaCheckCircle />}
              {saveStatus === 'error' && <FaExclamationTriangle />}
              <span>
                {saveStatus === 'success' && 'Settings saved successfully'}
                {saveStatus === 'error' && 'Failed to save settings'}
                {saveStatus === 'reset' && 'Settings reset to defaults'}
                {saveStatus === 'imported' && 'Settings imported successfully'}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="settings-container">
        {/* Sidebar Tabs */}
        <div className="settings-sidebar">
          <div className="sidebar-search">
            <FaSearch />
            <input
              type="text"
              placeholder="Search settings..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <nav className="settings-nav">
            {tabs.map(tab => (
              <button
                key={tab.id}
                className={`nav-item ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
                style={{ '--tab-color': tab.color }}
              >
                <span className="nav-icon" style={{ color: tab.color }}>
                  {tab.icon}
                </span>
                <span className="nav-text">{tab.name}</span>
                {tab.id === 'notifications' && (
                  <span className="nav-badge">5</span>
                )}
                <FaChevronRight className="nav-chevron" />
              </button>
            ))}
          </nav>

          <div className="sidebar-actions">
            <button className="action-btn" onClick={exportSettings}>
              <FaDownload /> Export Settings
            </button>
            <label className="action-btn import-btn">
              <FaUpload /> Import Settings
              <input
                type="file"
                accept=".json"
                onChange={importSettings}
                hidden
              />
            </label>
            <button className="action-btn" onClick={runBackup}>
              <FaDatabase /> Backup Now
            </button>
          </div>
        </div>

        {/* Settings Content Area */}
        <div className="settings-main">
          {/* Breadcrumb */}
          <div className="settings-breadcrumb">
            <span className="breadcrumb-item">Settings</span>
            <FaChevronRight className="breadcrumb-separator" />
            <span className="breadcrumb-item active">
              {tabs.find(t => t.id === activeTab)?.name}
            </span>
          </div>

          {/* Tab Content */}
          {renderTabContent()}

          {/* Config History */}
          <div className="settings-section history-section">
            <h4 className="section-subtitle">
              <FaHistory /> Recent Configuration Changes
            </h4>
            <div className="history-list">
              {configHistory.slice(0, 5).map((change, index) => (
                <div key={index} className="history-item">
                  <div className="history-time">
                    {new Date(change.timestamp).toLocaleTimeString()}
                  </div>
                  <div className="history-details">
                    <span className="history-category">{change.category}</span>
                    <span className="history-path">{change.path}</span>
                  </div>
                  <div className="history-changes">
                    <span className="old-value">{JSON.stringify(change.oldValue)}</span>
                    <FaArrowRight className="change-arrow" />
                    <span className="new-value">{JSON.stringify(change.newValue)}</span>
                  </div>
                  <div className="history-user">{change.user}</div>
                </div>
              ))}
              {configHistory.length === 0 && (
                <div className="history-empty">No configuration changes yet</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsCenter;