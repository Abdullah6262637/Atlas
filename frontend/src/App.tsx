import React, { useState, useEffect } from 'react';
import { 
  Home, 
  Compass, 
  Bookmark, 
  Grid, 
  Settings, 
  Search, 
  Sparkles, 
  Eye, 
  Moon, 
  Plus,
  TrendingUp, 
  Heart, 
  ChevronDown, 
  CloudSun,
  Zap,
  ArrowLeft,
  RefreshCw,
  Lock,
  Globe,
  ChevronRight,
  ChevronLeft,
  Shield,
  Cpu,
  Trash2,
  Check,
  Wifi
} from 'lucide-react';
import logoImg from './logo.png';

// Window state interface
declare global {
  interface Window {
    electronAPI?: {
      minimize: () => Promise<void>;
      maximize: () => Promise<void>;
      close: () => Promise<void>;
    };
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'discover' | 'collections' | 'tools' | 'settings'>('home');
  const [isUiVisible, setIsUiVisible] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Search & Navigation States
  const [currentView, setCurrentView] = useState<'home' | 'search-results' | 'webpage'>('home');
  const [activeQuery, setActiveQuery] = useState<string>('');
  const [activeWebpage, setActiveWebpage] = useState<{ title: string, url: string, snippet: string } | null>(null);
  const [activeGoogleTab, setActiveGoogleTab] = useState<'all' | 'images' | 'news' | 'videos'>('all');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);

  // Settings Persistent States (Linked with localStorage)
  const [searchEngine, setSearchEngine] = useState<string>(() => localStorage.getItem('atlas_search_engine') || 'google');
  const [wallpaperType, setWallpaperType] = useState<string>(() => localStorage.getItem('atlas_wallpaper_type') || 'landscape');
  const [language, setLanguage] = useState<string>(() => localStorage.getItem('atlas_language') || 'tr');
  const [adBlockLevel, setAdBlockLevel] = useState<number>(() => Number(localStorage.getItem('atlas_adblock_level') || '1'));
  const [httpsOnly, setHttpsOnly] = useState<boolean>(() => localStorage.getItem('atlas_https_only') !== 'false');
  const [devMode, setDevMode] = useState<boolean>(() => localStorage.getItem('atlas_dev_mode') === 'true');
  const [fontSize, setFontSize] = useState<string>(() => localStorage.getItem('atlas_font_size') || 'medium');
  const [interfaceSpacing, setInterfaceSpacing] = useState<string>(() => localStorage.getItem('atlas_interface_spacing') || 'compact');
  
  // Focus States for Autocomplete Dropdowns
  const [isSearchFocused, setIsSearchFocused] = useState<boolean>(false);
  const [isCentralSearchFocused, setIsCentralSearchFocused] = useState<boolean>(false);
  
  // Settings inner sub-navigation state
  const [activeSettingsSubTab, setActiveSettingsSubTab] = useState<'general' | 'privacy' | 'core'>('general');
  const [clearingCache, setClearingCache] = useState<boolean>(false);
  const [cacheCleared, setCacheCleared] = useState<boolean>(false);
  const [pingStatus, setPingStatus] = useState<string | null>(null);
  const [pinging, setPinging] = useState<boolean>(false);

  // Save settings updates to localStorage
  useEffect(() => {
    localStorage.setItem('atlas_search_engine', searchEngine);
  }, [searchEngine]);

  useEffect(() => {
    localStorage.setItem('atlas_wallpaper_type', wallpaperType);
  }, [wallpaperType]);

  useEffect(() => {
    localStorage.setItem('atlas_language', language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem('atlas_adblock_level', String(adBlockLevel));
  }, [adBlockLevel]);

  useEffect(() => {
    localStorage.setItem('atlas_https_only', String(httpsOnly));
  }, [httpsOnly]);

  useEffect(() => {
    localStorage.setItem('atlas_dev_mode', String(devMode));
  }, [devMode]);

  useEffect(() => {
    localStorage.setItem('atlas_font_size', fontSize);
  }, [fontSize]);

  useEffect(() => {
    localStorage.setItem('atlas_interface_spacing', interfaceSpacing);
  }, [interfaceSpacing]);

  // Backend Communication State
  const [backendData, setBackendData] = useState<{
    message: string;
    rust_engine: {
      active: boolean;
      demo_calculation: string;
      accelerator: string;
    };
  } | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch backend "Merhaba" and Rust result
  useEffect(() => {
    const fetchBackendData = async () => {
      try {
        setLoading(true);
        const response = await fetch('http://127.0.0.1:8000/api/hello');
        if (!response.ok) throw new Error('API server returned an error');
        const data = await response.json();
        setBackendData(data);
        setError(null);
      } catch (err: any) {
        console.error('Failed to contact Python backend:', err);
        setError('Python Backend Bağlantı Hatası');
      } finally {
        setLoading(false);
      }
    };

    fetchBackendData();
    const interval = setInterval(fetchBackendData, 5000);
    return () => clearInterval(interval);
  }, []);

  // Ping test function to check server latency
  const handlePingTest = async () => {
    setPinging(true);
    setPingStatus(null);
    const startTime = performance.now();
    try {
      const response = await fetch('http://127.0.0.1:8000/api/hello');
      if (response.ok) {
        const endTime = performance.now();
        const duration = Math.round(endTime - startTime);
        setPingStatus(`${duration} ms`);
      } else {
        setPingStatus('Bağlantı Hatası');
      }
    } catch {
      setPingStatus('Sunucu Çevrimdışı');
    } finally {
      setPinging(false);
    }
  };

  // Simulate Cache and History Clearing
  const handleClearCache = () => {
    setClearingCache(true);
    setCacheCleared(false);
    setTimeout(() => {
      setClearingCache(false);
      setCacheCleared(true);
      setTimeout(() => setCacheCleared(false), 3000);
    }, 1500);
  };

  // Search execution trigger
  const handleSearch = (query: string) => {
    if (!query.trim()) return;
    setActiveQuery(query);
    setCurrentView('search-results');
    setActiveTab('home'); // keep sidebar state aligned
    setIsSidebarCollapsed(true); // Automatically collapse sidebar on search
  };

  // Simulated browser page navigation
  const handleOpenPage = (title: string, url: string, snippet: string) => {
    setActiveWebpage({ title, url, snippet });
    setCurrentView('webpage');
    setIsSidebarCollapsed(true); // Collapse sidebar completely for full screen webpage view
  };

  // Custom Window Controls
  const handleMinimize = () => {
    window.electronAPI?.minimize();
  };

  const handleMaximize = () => {
    window.electronAPI?.maximize();
  };

  const handleClose = () => {
    window.electronAPI?.close();
  };

  // Generate dynamic search results based on active query (Google-like format)
  const mockResults = activeQuery ? [
    {
      meta: "Vikipedi",
      title: `${activeQuery.charAt(0).toUpperCase() + activeQuery.slice(1)} - Vikipedi Özgür Ansiklopedi`,
      url: `https://tr.wikipedia.org > wiki > ${encodeURIComponent(activeQuery)}`,
      snippet: `${activeQuery.charAt(0).toUpperCase() + activeQuery.slice(1)}, tarih boyunca farklı kültürlerde ve bilimsel disiplinlerde geniş biçimde ele alınmış evrensel bir kavramdır. Vikipedi maddesinde bu konunun kökeni, tarihsel gelişimi, yapısal analizi ve günümüzdeki yeri hakkında objektif, bağımsız akademik kaynaklara dayanan detaylı verilere erişebilirsiniz.`
    },
    {
      meta: "Atlas Akademi",
      title: `${activeQuery.charAt(0).toUpperCase() + activeQuery.slice(1)} Nedir? Nasıl Başlanır ve Öğrenilir?`,
      url: `https://www.atlasrehber.com > egitim > ${encodeURIComponent(activeQuery)}`,
      snippet: `Yeni başlayanlar ve kendisini geliştirmek isteyen profesyoneller için özel olarak hazırladığımız bu kapsamlı ${activeQuery} rehberinde; temel adımlar, sık yapılan hatalar, sektör uzmanlarının altın tavsiyeleri ve sıfırdan uzmanlığa giden yol haritasını bulacaksınız.`
    },
    {
      meta: "Atlas Haber",
      title: `${activeQuery.charAt(0).toUpperCase() + activeQuery.slice(1)} Sektöründeki Son Gelişmeler, Trend Raporu`,
      url: `https://www.atlashaber.com > teknoloji > ${encodeURIComponent(activeQuery)}`,
      snippet: `Küresel ölçekte bu hafta öne çıkan gelişmeler, ${activeQuery} üzerine yayınlanan en son bağımsız araştırma raporları ve uzmanların 2026-2030 yılları için öngördüğü en büyük 5 teknolojik inovasyon analizi şimdi platformumuzda.`
    }
  ] : [];

  // Determine App background style dynamically
  const getAppBgClass = () => {
    if (currentView !== 'home') return 'bg-results-active';
    if (wallpaperType === 'solid-gray') return 'bg-solid-gray';
    if (wallpaperType === 'solid-dark') return 'bg-solid-dark';
    return 'bg-home-active';
  };

  return (
    <div 
      className={`app-container ${getAppBgClass()} spacing-${interfaceSpacing} font-${fontSize}`}
    >
      {/* Electron Titlebar Drag Region */}
      <div className="titlebar-drag-region" />

      {/* 1. LEFT SIDEBAR CONTAINER */}
      {isUiVisible && (
        <div className="sidebar-container">
          <aside className={`sidebar ${isSidebarCollapsed ? 'collapsed' : ''}`}>
            {/* Top: Logo */}
            <div className="logo-section no-drag">
              <div className="logo-container">
                <img src={logoImg} alt="Atlas Logo" style={{ width: '28px', height: '28px', objectFit: 'contain', borderRadius: '6px' }} />
                <span className="logo-text">ATLAS</span>
              </div>

              {/* Navigation Menu */}
              <nav className="nav-menu">
                <button 
                  onClick={() => { setActiveTab('home'); setCurrentView('home'); setIsSidebarCollapsed(false); }}
                  className={`nav-item ${activeTab === 'home' && currentView === 'home' ? 'active' : ''}`}
                >
                  <Home size={18} />
                  Ana Sayfa
                </button>
                <button 
                  onClick={() => { setActiveTab('discover'); setCurrentView('home'); }}
                  className={`nav-item ${activeTab === 'discover' ? 'active' : ''}`}
                >
                  <Compass size={18} />
                  Keşfet
                </button>
                <button 
                  onClick={() => { setActiveTab('collections'); setCurrentView('home'); }}
                  className={`nav-item ${activeTab === 'collections' ? 'active' : ''}`}
                >
                  <Bookmark size={18} />
                  Koleksiyonlar
                </button>
                <button 
                  onClick={() => { setActiveTab('tools'); setCurrentView('home'); }}
                  className={`nav-item ${activeTab === 'tools' ? 'active' : ''}`}
                >
                  <Grid size={18} />
                  Araçlar
                </button>
                <button 
                  onClick={() => { setActiveTab('settings'); setCurrentView('home'); }}
                  className={`nav-item ${activeTab === 'settings' ? 'active' : ''}`}
                >
                  <Settings size={18} />
                  Ayarlar
                </button>
              </nav>
            </div>

            {/* Bottom Sidebar: Profile and Weather */}
            <div className="bottom-section no-drag">
              {/* Profile Card */}
              <div className="profile-card">
                <div className="profile-avatar">A</div>
                <div className="profile-info">
                  <span className="profile-greet">{language === 'tr' ? 'Merhaba,' : 'Hello,'}</span>
                  <span className="profile-name">Atlas Kullanıcısı</span>
                  <span className="profile-badge">{language === 'tr' ? 'Premium Üye' : 'Premium Member'}</span>
                </div>
              </div>

              {/* Weather Card */}
              <div className="weather-card">
                <div className="weather-icon-wrapper">
                  <CloudSun size={20} />
                </div>
                <div className="weather-info">
                  <span className="weather-temp">24°C</span>
                  <span className="weather-city">İstanbul, Türkiye</span>
                </div>
              </div>
            </div>
          </aside>

          {/* Floating Sidebar Toggle Button (Visible only in search/webpage view) */}
          {currentView !== 'home' && (
            <button 
              onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
              className={`sidebar-toggle-btn no-drag ${!isSidebarCollapsed ? 'sidebar-open' : ''}`}
              title={isSidebarCollapsed ? "Menüyü Göster" : "Menüyü Gizle"}
            >
              {isSidebarCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
            </button>
          )}
        </div>
      )}

      {/* 2. MAIN CONTENT AREA */}
      <main className={`main-content ${currentView !== 'home' ? 'bg-results-active' : ''}`}>
        {/* Top Unified Header Bar (Always Visible!) */}
        <header className="header-bar">
          <div style={{ width: '80px' }} />

          {currentView !== 'webpage' ? (
            /* BROWSER BAR: Search & Address (Home & Search Results View) */
            <div className="address-bar no-drag" style={{ position: 'relative' }}>
              <div className="search-icon-left">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
              </div>
              <input 
                type="text" 
                placeholder={language === 'tr' ? "Atlas ile web'de arayın..." : "Search the web with Atlas..."}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setTimeout(() => setIsSearchFocused(false), 150)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    handleSearch(searchQuery);
                  }
                }}
                className="address-input"
              />

              {/* Top Autocomplete Suggestion Dropdown */}
              {isSearchFocused && searchQuery.trim() !== '' && (
                <div className="search-suggestions-dropdown">
                  <div 
                    className="suggestion-item" 
                    onMouseDown={() => handleSearch(searchQuery)}
                  >
                    <span className="suggestion-icon"><Search size={14} /></span>
                    <span><strong>{searchQuery}</strong> - {language === 'tr' ? 'Google ile Ara' : 'Search with Google'}</span>
                  </div>
                  <div 
                    className="suggestion-item" 
                    onMouseDown={() => handleOpenPage(`${searchQuery.charAt(0).toUpperCase() + searchQuery.slice(1)} - Vikipedi`, `https://tr.wikipedia.org > wiki > ${encodeURIComponent(searchQuery)}`, `${searchQuery} hakkında Wikipedia detaylı ansiklopedik bilgisi.`)}
                  >
                    <span className="suggestion-icon"><Globe size={14} /></span>
                    <span>{language === 'tr' ? 'Vikipedi maddesini aç' : 'Open Wikipedia page'}: <em>{searchQuery}</em></span>
                  </div>
                  <div 
                    className="suggestion-item" 
                    onMouseDown={() => handleOpenPage(`${searchQuery} - Atlas Akademi`, `https://www.atlasrehber.com > egitim > ${encodeURIComponent(searchQuery)}`, `${searchQuery} eğitim kılavuzu ve teknik detaylar.`)}
                  >
                    <span className="suggestion-icon"><Zap size={14} /></span>
                    <span>{language === 'tr' ? 'Atlas Akademi Rehberinde ara' : 'Search in Atlas Akademi'}</span>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* WEBPAGE BAR: Integrated navigation controls (Active Webpage View) */
            activeWebpage && (
              <div className="webpage-toolbar-content no-drag" style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '12px' }}>
                <button 
                  onClick={() => setCurrentView('search-results')}
                  className="webpage-nav-btn"
                  title="Arama Sonuçlarına Dön"
                >
                  <ArrowLeft size={16} />
                </button>
                <button className="webpage-nav-btn" title="Yenile">
                  <RefreshCw size={14} />
                </button>
                <div className="webpage-address-indicator">
                  <Lock size={12} style={{ color: '#10b981', marginRight: '6px' }} />
                  <span style={{ color: '#10b981', fontWeight: 500, marginRight: '4px' }}>https:</span>
                  <span>{activeWebpage.url.replace('https://', '').replace(/ > /g, '/')}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', color: 'var(--text-secondary)', marginRight: '16px' }}>
                  <Globe size={14} />
                  <span>Atlas Güvenli Okuma Modu</span>
                </div>
              </div>
            )
          )}

          {/* Top Right: Custom Window Controls */}
          <div className="window-controls no-drag">
            <button onClick={handleMinimize} className="control-btn">&mdash;</button>
            <button onClick={handleMaximize} className="control-btn">&#9634;</button>
            <button onClick={handleClose} className="control-btn control-close">&times;</button>
          </div>
        </header>

        {/* Dynamic Display Router with Staggered Transition Wrappers */}
        <div className={`center-display ${currentView !== 'home' ? 'full-size' : ''}`}>
          
          {/* VIEW A: HOME DASHBOARD SCREEN */}
          <div className={`home-view-wrapper ${currentView !== 'home' || activeTab !== 'home' ? 'hidden' : ''}`}>
            {/* Central Greetings and Core Search */}
            <div className="greeting-section no-drag">
              {/* GREETING TEXT */}
              <div className="greeting-header">
                <h1 className="greeting-title">
                  {language === 'tr' ? 'İyi günler' : 'Good day'}<span style={{ color: 'var(--accent-gold)' }}>.</span>
                </h1>
                <p className="greeting-subtitle">
                  {language === 'tr' ? 'Bugün ne keşfetmek istersin?' : 'What would you like to discover today?'}
                </p>
              </div>

              {/* Central Search Address Capsule */}
              <div className="central-search" style={{ position: 'relative' }}>
                <div style={{ color: 'var(--text-hint)', marginRight: '16px', display: 'flex', alignItems: 'center' }}>
                  <Search size={18} />
                </div>
                <input 
                  type="text" 
                  placeholder={language === 'tr' ? "Web'de özgürce arayın..." : "Search freely on the web..."}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setIsCentralSearchFocused(true)}
                  onBlur={() => setTimeout(() => setIsCentralSearchFocused(false), 150)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      handleSearch(searchQuery);
                    }
                  }}
                  className="central-search-input"
                />
                <div className="badge-logo" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                  <img src={logoImg} alt="A" style={{ width: '16px', height: '16px', objectFit: 'contain' }} />
                </div>

                {/* Central Autocomplete Suggestion Dropdown */}
                {isCentralSearchFocused && searchQuery.trim() !== '' && (
                  <div className="search-suggestions-dropdown">
                    <div 
                      className="suggestion-item" 
                      onMouseDown={() => handleSearch(searchQuery)}
                    >
                      <span className="suggestion-icon"><Search size={14} /></span>
                      <span><strong>{searchQuery}</strong> - {language === 'tr' ? 'Google ile Ara' : 'Search with Google'}</span>
                    </div>
                    <div 
                      className="suggestion-item" 
                      onMouseDown={() => handleOpenPage(`${searchQuery.charAt(0).toUpperCase() + searchQuery.slice(1)} - Vikipedi`, `https://tr.wikipedia.org > wiki > ${encodeURIComponent(searchQuery)}`, `${searchQuery} hakkında Wikipedia detaylı ansiklopedik bilgisi.`)}
                    >
                      <span className="suggestion-icon"><Globe size={14} /></span>
                      <span>{language === 'tr' ? 'Vikipedi maddesini aç' : 'Open Wikipedia page'}: <em>{searchQuery}</em></span>
                    </div>
                    <div 
                      className="suggestion-item" 
                      onMouseDown={() => handleOpenPage(`${searchQuery} - Atlas Akademi`, `https://www.atlasrehber.com > egitim > ${encodeURIComponent(searchQuery)}`, `${searchQuery} eğitim kılavuzu ve teknik detaylar.`)}
                    >
                      <span className="suggestion-icon"><Zap size={14} /></span>
                      <span>{language === 'tr' ? 'Atlas Akademi Rehberinde ara' : 'Search in Atlas Akademi'}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Speed Dial Icons */}
              <div className="speed-dial">
                {[
                  { name: 'YouTube', color: '#ff0000', label: 'YouTube', icon: 'https://cdn.pixabay.com/photo/2016/11/19/03/08/youtube-1837872_1280.png' },
                  { name: 'X', color: '#000000', label: 'X', icon: 'https://abs.twimg.com/responsive-web/client-web-legacy/icon-ios.b1cf72a9.png' },
                  { name: 'GitHub', color: '#181717', label: 'GitHub', icon: 'https://github.githubassets.com/favicons/favicon.png' },
                  { name: 'Dribbble', color: '#ea4c89', label: 'Dribbble', icon: 'https://cdn-icons-png.flaticon.com/512/3670/3670059.png' },
                  { name: 'Notion', color: '#000000', label: 'Notion', icon: 'https://www.notion.so/images/logo-ios.png' },
                ].map((site) => (
                  <a 
                    key={site.name} 
                    href="#"
                    className="speed-tile"
                  >
                    <div className="tile-icon-wrapper">
                      <img src={site.icon} alt={site.name} className="tile-icon" onError={(e) => {
                        (e.target as HTMLElement).style.display = 'none';
                      }} />
                    </div>
                    <span className="tile-label">{site.label}</span>
                  </a>
                ))}
                <button className="speed-tile add-tile-btn">
                  <Plus size={20} />
                  <span className="tile-label">{language === 'tr' ? 'Ekle' : 'Add'}</span>
                </button>
              </div>

              {/* Bottom Summary Card ("Günün Özeti") */}
              <div className="summary-card">
                <div className="summary-header">
                  <div className="summary-title-wrapper">
                    <Bookmark size={15} />
                    <span>{language === 'tr' ? 'Günün Özeti' : 'Daily Summary'}</span>
                  </div>
                  <button className="summary-more">&bull;&bull;&bull;</button>
                </div>
                <ul className="summary-list">
                  <li className="summary-item" style={{ paddingLeft: '8px' }}>
                    {language === 'tr' ? 'Teknoloji dünyasındaki önemli gelişmeler' : 'Key developments in tech world'}
                  </li>
                  <li className="summary-item" style={{ paddingLeft: '8px' }}>
                    {language === 'tr' ? 'İlham verici tasarıma sahip projeler' : 'Projects with inspiring designs'}
                  </li>
                  <li className="summary-item" style={{ paddingLeft: '8px' }}>
                    {language === 'tr' ? 'Kişiselleştirilmiş içerik ve gündem önerileri' : 'Personalized news and feed suggestions'}
                  </li>
                </ul>
                <div className="summary-footer">
                  <ChevronDown size={16} style={{ animation: 'bounce 1s infinite' }} />
                </div>
              </div>
            </div>
          </div>

          {/* VIEW B: GOOGLE-LIKE STRUCTURAL SEARCH RESULTS PAGE */}
          <div className={`results-view-wrapper ${currentView === 'search-results' ? 'active' : ''}`}>
            <div className="google-results-container no-drag">
              {/* Google Results Navigation Header */}
              <div className="google-results-header">
                <button 
                  onClick={() => { setCurrentView('home'); setSearchQuery(''); setIsSidebarCollapsed(false); }}
                  className="google-back-btn"
                >
                  <ArrowLeft size={14} />
                  {language === 'tr' ? 'Ana Sayfa' : 'Home'}
                </button>
                
                {/* Minimalist Google-like Filter Tabs */}
                <div className="google-tabs">
                  <span 
                    onClick={() => setActiveGoogleTab('all')}
                    className={`google-tab ${activeGoogleTab === 'all' ? 'active' : ''}`}
                  >
                    {language === 'tr' ? 'Tümü' : 'All'}
                  </span>
                  <span 
                    onClick={() => setActiveGoogleTab('images')}
                    className={`google-tab ${activeGoogleTab === 'images' ? 'active' : ''}`}
                  >
                    {language === 'tr' ? 'Görseller' : 'Images'}
                  </span>
                  <span 
                    onClick={() => setActiveGoogleTab('news')}
                    className={`google-tab ${activeGoogleTab === 'news' ? 'active' : ''}`}
                  >
                    {language === 'tr' ? 'Haberler' : 'News'}
                  </span>
                  <span 
                    onClick={() => setActiveGoogleTab('videos')}
                    className={`google-tab ${activeGoogleTab === 'videos' ? 'active' : ''}`}
                  >
                    {language === 'tr' ? 'Videolar' : 'Videos'}
                  </span>
                </div>
              </div>

              {/* Main vertical results list */}
              <div className="google-results-layout">
                <span className="google-meta-count">
                  {language === 'tr' 
                    ? `Yaklaşık 3 sonuç bulundu (0,24 saniye)` 
                    : `About 3 results found (0.24 seconds)`}
                </span>

                {mockResults.map((result, idx) => (
                  <div 
                    key={idx}
                    onClick={() => handleOpenPage(result.title, result.url, result.snippet)}
                    className="google-result-item"
                  >
                    {/* Site breadcrumbs */}
                    <div className="google-result-path">
                      <span>{result.url.split(' > ')[0]}</span>
                      <span>&rsaquo;</span>
                      <span style={{ color: 'var(--text-secondary)' }}>{result.url.split(' > ').slice(1).join(' > ')}</span>
                    </div>

                    {/* Result link title */}
                    <span className="google-result-title">
                      {result.title}
                    </span>

                    {/* Description snippet */}
                    <p className="google-result-snippet">{result.snippet}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* VIEW C: SIMULATED WEBPAGE VIEW (HIGH FIDELITY WEB INTERFACE - TAM EKRAN) */}
          <div className={`webpage-view-wrapper ${currentView === 'webpage' && activeWebpage ? 'active' : ''}`}>
            {activeWebpage && (
              <div className="webpage-view no-drag">
                {/* Simulated Browser Webpage Container */}
                <div className="webpage-frame">
                  {/* Simulated Content Router (Wikipedia, News, Doc Portal depending on URL) */}
                  <div className="webpage-content">
                    
                    {/* WIKIPEDIA MOCK LAYOUT */}
                    {activeWebpage.url.includes('wikipedia.org') && (
                      <div className="wiki-layout">
                        {/* Wiki Left navigation */}
                        <div className="wiki-sidebar">
                          <div className="wiki-sidebar-logo">
                            <span style={{ fontSize: '18px' }}>W</span>
                            <span style={{ fontSize: '10px', color: '#555', marginLeft: '2px' }}>Vikipedi</span>
                          </div>
                          <ul className="wiki-sidebar-links">
                            <li><a href="#" onClick={(e) => e.preventDefault()}>Ana Sayfa</a></li>
                            <li><a href="#" onClick={(e) => e.preventDefault()}>Hakkımızda</a></li>
                            <li><a href="#" onClick={(e) => e.preventDefault()}>Rastgele Madde</a></li>
                            <li><a href="#" onClick={(e) => e.preventDefault()}>Katılım Yapın</a></li>
                            <li><a href="#" onClick={(e) => e.preventDefault()}>Bağış Yapın</a></li>
                          </ul>
                        </div>
                        {/* Wiki Main body */}
                        <div className="wiki-main">
                          <div className="wiki-header-container">
                            <h2 className="wiki-title-text">{activeWebpage.title.split(' - ')[0]}</h2>
                            <span style={{ fontSize: '11.5px', color: '#555' }}>Vikipedi, özgür ansiklopedi</span>
                          </div>
                          <div className="wiki-article-body">
                            <div className="wiki-article-text">
                              <p><strong>{activeQuery.charAt(0).toUpperCase() + activeQuery.slice(1)}</strong>, {activeWebpage.snippet}</p>
                              <p>Bu kavram, disiplinler arası bir niteliğe sahip olup; tarih boyunca matematikçiler, mühendisler, dilbilimciler ve felsefeciler tarafından yoğun biçimde araştırılmıştır. Teknolojideki hızlı değişimler ile birlikte, bu alandaki araştırmalar ve yatırımlar son yıllarda katlanarak artmıştır.</p>
                              <p>Modern çağda, bu kavrama dair teorik altyapının iş pratiklerine entegrasyonu tamamlanmış olup; bir sonraki evrede tamamen otonom ve akıllı karar destek sistemlerinin geliştirilmesi hedeflenmektedir. Bu doğrultuda veri güvenliği, etik standartlar ve sürdürülebilirlik en çok tartışılan konular arasında yer almaktadır.</p>
                            </div>
                            {/* Wiki Right Infobox */}
                            <div className="wiki-infobox">
                              <div className="wiki-infobox-header">{activeQuery.charAt(0).toUpperCase() + activeQuery.slice(1)}</div>
                              <table className="wiki-infobox-table">
                               <tbody>
                                 <tr>
                                   <th>Konu Sınıfı:</th>
                                   <td>Genel Terim</td>
                                 </tr>
                                 <tr>
                                   <th>Tür:</th>
                                   <td>Ansiklopedik Madde</td>
                                 </tr>
                                 <tr>
                                   <th>Dil:</th>
                                   <td>Türkçe (TR)</td>
                                 </tr>
                                 <tr>
                                   <th>Kaynak Güvenliği:</th>
                                   <td>Yüksek (Akademik)</td>
                                 </tr>
                               </tbody>
                              </table>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* ATLAS HABER (PORTAL MOCK LAYOUT) */}
                    {activeWebpage.url.includes('atlashaber.com') && (
                      <div className="news-layout">
                        {/* News Header Navbar */}
                        <div className="news-navbar">
                          <span className="news-logo">ATLAS HABER</span>
                          <div className="news-nav-links">
                            <span>Manşet</span>
                            <span>Teknoloji</span>
                            <span>Bilim</span>
                            <span>Gelecek</span>
                          </div>
                        </div>
                        {/* News Container */}
                        <div className="news-container">
                          <div className="news-main-col">
                            <span className="news-article-category">Teknoloji & İnovasyon</span>
                            <h2 className="news-article-title">{activeWebpage.title}</h2>
                            <div className="news-meta">
                              <span>Yazar: Atlas Editör Grubu</span>
                              <span style={{ margin: '0 8px' }}>|</span>
                              <span>Yayınlanma Tarihi: Bugün</span>
                            </div>
                            <div className="news-body-content">
                              <p><strong>ATLAS TEKNOLOJİ SERVİSİ</strong> — {activeWebpage.snippet}</p>
                              <p>Son dönemde yapılan araştırmalara göre, bu daldaki teknolojik inovasyonlar iş dünyasındaki eski alışkanlıkları tamamen değiştiriyor. Sektör temsilcilerinin katıldığı son zirvelerde, bu dönüşümün kaçınılmaz olduğu ve önümüzdeki beş yıl içinde tüm süreçlerin bu sisteme uyum sağlayacağı belirtildi.</p>
                              <p>Özellikle yapay zeka hızlandırıcıları, yerel işlem birimleri ve yeni veri depolama standartlarının devreye girmesiyle birlikte, sistemlerin işlem yeteneği on katına çıktı. Bu durum, yeni girişimlerin (startup) ve büyük teknoloji şirketlerinin pazar payı rekabetinde en önemli belirleyici haline geldi.</p>
                            </div>
                          </div>
                          {/* News Right Column Sidebar */}
                          <div className="news-sidebar-col">
                            <div className="news-widget-card">
                              <h4 className="news-widget-title">En Çok Okunanlar</h4>
                              <ul className="news-list-mini">
                                <li className="news-list-item-mini">1. Yapay Zekada 2026 Trendleri</li>
                                <li className="news-list-item-mini">2. Rust ile Masaüstü Mimarileri</li>
                                <li className="news-list-item-mini">3. Atlas Web Motoru İncelemesi</li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* ATLAS REHBER (DOCUMENTATION MOCK LAYOUT) */}
                    {activeWebpage.url.includes('atlasrehber.com') && (
                      <div className="doc-layout">
                        {/* Doc Sidebar */}
                        <div className="doc-sidebar">
                          <span className="doc-sidebar-title">Geliştirici Rehberi</span>
                          <ul className="doc-sidebar-links">
                            <li className="active">1. Giriş ve Temeller</li>
                            <li>2. Kurulum Adımları</li>
                            <li>3. Gelişmiş Özellikler</li>
                            <li>4. Hata Çözümleri</li>
                          </ul>
                        </div>
                        {/* Doc Main Content */}
                        <div className="doc-main">
                          <div className="doc-breadcrumbs">Rehber &rsaquo; Eğitim &rsaquo; Başlangıç</div>
                          <h2 className="doc-header">{activeWebpage.title.split(' | ')[0]}</h2>
                          <div className="doc-body">
                            <p><strong>Atlas Akademi Ders Notları:</strong> {activeWebpage.snippet}</p>
                            <p>Bu eğitim modülünde, teorik bilgileri pratiğe dökmenizi sağlayacak kod blokları ve canlı test senaryoları tasarladık. Aşağıdaki terminal kod şablonunu inceleyerek sisteminize entegre edebilirsiniz:</p>
                            <div className="doc-code-block">
                              {`// Projeyi başlatmak için aşağıdaki adımları uygulayın:\n$ cd atlas-browser/frontend\n$ npm install\n$ npm run dev\n\n// Arama tetikleyici modülünü import edin:\nimport { handleSearch } from './App';\nconst query = "${activeQuery}";\nhandleSearch(query);`}
                            </div>
                            <p>Sistemin kurulumunu tamamladıktan sonra, performansı doğrulamak için backend ile kurulan WebSocket bağlantısının loglarını izleyebilirsiniz. Herhangi bir sorunda "Hata Çözümleri" sekmesini incelemeyi unutmayın.</p>
                          </div>
                        </div>
                      </div>
                    )}

                  </div>
                </div>
              </div>
            )}
          </div>

          {/* VIEW D: SETTINGS TAB SCREEN (COMPREHENSIVE & INTERACTIVE SETTINGS VIEW) */}
          <div className={`settings-view-wrapper ${activeTab === 'settings' && currentView === 'home' ? 'active' : ''}`}>
            {/* Left Internal Sidebar for Settings */}
            <div className="settings-nav">
              <span className="settings-nav-title">{language === 'tr' ? 'AYARLAR' : 'SETTINGS'}</span>
              <button 
                onClick={() => setActiveSettingsSubTab('general')}
                className={`settings-nav-item ${activeSettingsSubTab === 'general' ? 'active' : ''}`}
              >
                <Settings size={15} />
                {language === 'tr' ? 'Genel' : 'General'}
              </button>
              <button 
                onClick={() => setActiveSettingsSubTab('privacy')}
                className={`settings-nav-item ${activeSettingsSubTab === 'privacy' ? 'active' : ''}`}
              >
                <Shield size={15} />
                {language === 'tr' ? 'Gizlilik & Güvenlik' : 'Privacy & Security'}
              </button>
              <button 
                onClick={() => setActiveSettingsSubTab('core')}
                className={`settings-nav-item ${activeSettingsSubTab === 'core' ? 'active' : ''}`}
              >
                <Cpu size={15} />
                {language === 'tr' ? 'Performans & Çekirdek' : 'Core & Performance'}
              </button>
            </div>

            {/* Right Settings Panel Content */}
            <div className="settings-content">
              {/* SUB TAB 1: GENERAL */}
              {activeSettingsSubTab === 'general' && (
                <div className="settings-grid">
                  <h3 className="settings-section-title">{language === 'tr' ? 'Genel Ayarlar' : 'General Settings'}</h3>
                  
                  {/* Row: Search Engine */}
                  <div className="settings-row">
                    <div className="settings-label-col">
                      <span className="settings-row-title">{language === 'tr' ? 'Arama Motoru Seçimi' : 'Search Engine Preference'}</span>
                      <span className="settings-row-desc">{language === 'tr' ? 'Arama satırında yapılan aramaların hangi servis üzerinden sorgulanacağını belirler.' : 'Configures which default service is used to parse address searches.'}</span>
                    </div>
                    <select 
                      value={searchEngine}
                      onChange={(e) => setSearchEngine(e.target.value)}
                      className="settings-select"
                    >
                      <option value="google">Google Search</option>
                      <option value="bing">Microsoft Bing</option>
                      <option value="atlas-ai">Atlas AI Hybrid Engine</option>
                    </select>
                  </div>

                  {/* Row: Wallpaper background style */}
                  <div className="settings-row">
                    <div className="settings-label-col">
                      <span className="settings-row-title">{language === 'tr' ? 'Ana Ekran Duvar Kağıdı' : 'Homepage Wallpaper'}</span>
                      <span className="settings-row-desc">{language === 'tr' ? 'Ana ekranın arka planında gösterilecek görsel stilini değiştirin (Hemen yansır!).' : 'Adjust default wallpaper theme instantly on home panel.'}</span>
                    </div>
                    <select 
                      value={wallpaperType}
                      onChange={(e) => setWallpaperType(e.target.value)}
                      className="settings-select"
                    >
                      <option value="landscape">{language === 'tr' ? 'Doğal Göller Manzarası' : 'Mountain Lakes Landscape'}</option>
                      <option value="solid-gray">{language === 'tr' ? 'Düz Minimalist Gri' : 'Solid Slate Gray'}</option>
                      <option value="solid-dark">{language === 'tr' ? 'Gece Modu Koyu' : 'Night Mode Dark'}</option>
                    </select>
                  </div>

                  {/* Row: Font Size */}
                  <div className="settings-row">
                    <div className="settings-label-col">
                      <span className="settings-row-title">{language === 'tr' ? 'Arayüz Yazı Boyutu' : 'Interface Font Size'}</span>
                      <span className="settings-row-desc">{language === 'tr' ? 'Uygulama genelindeki metinlerin ve başlıkların boyutunu ayarlar.' : 'Configures the text scale across the application layout.'}</span>
                    </div>
                    <select 
                      value={fontSize}
                      onChange={(e) => setFontSize(e.target.value)}
                      className="settings-select"
                    >
                      <option value="small">{language === 'tr' ? 'Küçük' : 'Small'}</option>
                      <option value="medium">{language === 'tr' ? 'Orta' : 'Medium'}</option>
                      <option value="large">{language === 'tr' ? 'Büyük' : 'Large'}</option>
                    </select>
                  </div>

                  {/* Row: Component Spacing */}
                  <div className="settings-row">
                    <div className="settings-label-col">
                      <span className="settings-row-title">{language === 'tr' ? 'Bileşen Aralıkları' : 'Component Spacing'}</span>
                      <span className="settings-row-desc">{language === 'tr' ? 'Menülerin, butonların ve kartların arasındaki yerleşim sıklığını ayarlar.' : 'Configures padding and gap densities between items.'}</span>
                    </div>
                    <select 
                      value={interfaceSpacing}
                      onChange={(e) => setInterfaceSpacing(e.target.value)}
                      className="settings-select"
                    >
                      <option value="compact">{language === 'tr' ? 'Sıkışık' : 'Compact'}</option>
                      <option value="cozy">{language === 'tr' ? 'Dengeli' : 'Cozy'}</option>
                      <option value="spacious">{language === 'tr' ? 'Geniş' : 'Spacious'}</option>
                    </select>
                  </div>

                  {/* Row: Language */}
                  <div className="settings-row">
                    <div className="settings-label-col">
                      <span className="settings-row-title">{language === 'tr' ? 'Uygulama Dili' : 'Application Language'}</span>
                      <span className="settings-row-desc">{language === 'tr' ? 'Atlas arayüzünün dil seçeneğini değiştirir.' : 'Adjust localization settings for interface.'}</span>
                    </div>
                    <select 
                      value={language}
                      onChange={(e) => setLanguage(e.target.value)}
                      className="settings-select"
                    >
                      <option value="tr">Türkçe</option>
                      <option value="en">English</option>
                    </select>
                  </div>
                </div>
              )}

              {/* SUB TAB 2: PRIVACY */}
              {activeSettingsSubTab === 'privacy' && (
                <div className="settings-grid">
                  <h3 className="settings-section-title">{language === 'tr' ? 'Gizlilik & Güvenlik' : 'Privacy & Security'}</h3>

                  {/* Row: AdBlock level slider */}
                  <div className="settings-row">
                    <div className="settings-label-col">
                      <span className="settings-row-title">{language === 'tr' ? 'Atlas AdBlock™ Seviyesi' : 'Atlas AdBlock™ Filtering'}</span>
                      <span className="settings-row-desc">{language === 'tr' ? 'Web sayfalarındaki reklamları ve izleyicileri engelleme yoğunluğunu ayarlar.' : 'Configure density filter level for ad block lists.'}</span>
                    </div>
                    <div className="settings-slider-group">
                      <input 
                        type="range" 
                        min="0" 
                        max="2" 
                        value={adBlockLevel}
                        onChange={(e) => setAdBlockLevel(Number(e.target.value))}
                        className="settings-slider"
                      />
                      <span className="settings-slider-label">
                        {adBlockLevel === 0 && (language === 'tr' ? 'Kapalı' : 'Disabled')}
                        {adBlockLevel === 1 && (language === 'tr' ? 'Standart' : 'Standard')}
                        {adBlockLevel === 2 && (language === 'tr' ? 'Ultra-Zen' : 'Ultra-Zen')}
                      </span>
                    </div>
                  </div>

                  {/* Row: HTTPS only */}
                  <div className="settings-row">
                    <div className="settings-label-col">
                      <span className="settings-row-title">{language === 'tr' ? 'Her Zaman HTTPS Kullan' : 'Always HTTPS Connection'}</span>
                      <span className="settings-row-desc">{language === 'tr' ? 'Tüm web sitesi bağlantılarını otomatik olarak şifreli HTTPS sürümüne yükseltir.' : 'Automatically upgrade website endpoints to encrypted HTTPS protocol.'}</span>
                    </div>
                    <button 
                      onClick={() => setHttpsOnly(!httpsOnly)}
                      className={`settings-btn ${httpsOnly ? 'settings-badge-success' : ''}`}
                      style={{ border: '1px solid var(--border-color)', fontWeight: 600 }}
                    >
                      {httpsOnly ? (language === 'tr' ? 'Aktif' : 'Enabled') : (language === 'tr' ? 'Pasif' : 'Disabled')}
                    </button>
                  </div>

                  {/* Row: Clear History & Cache */}
                  <div className="settings-row">
                    <div className="settings-label-col">
                      <span className="settings-row-title">{language === 'tr' ? 'Tarayıcı Geçmişi ve Önbelleği Temizle' : 'Clear Browser Cache & History'}</span>
                      <span className="settings-row-desc">{language === 'tr' ? 'Local storage, önbellek dosyalarını ve simüle edilmiş çerezleri temizler.' : 'Wipes local storage data cache and simulated cookies.'}</span>
                    </div>
                    <button 
                      onClick={handleClearCache}
                      className="settings-btn settings-btn-danger"
                      disabled={clearingCache}
                    >
                      <Trash2 size={14} />
                      {clearingCache 
                        ? (language === 'tr' ? 'Temizleniyor...' : 'Clearing...') 
                        : cacheCleared 
                          ? (language === 'tr' ? 'Temizlendi!' : 'Cleared!') 
                          : (language === 'tr' ? 'Verileri Temizle' : 'Wipe Data')}
                    </button>
                  </div>
                </div>
              )}

              {/* SUB TAB 3: PERFORMANCE & CORE */}
              {activeSettingsSubTab === 'core' && (
                <div className="settings-grid">
                  <h3 className="settings-section-title">{language === 'tr' ? 'Performans & Çekirdek Motoru' : 'Core & Performance'}</h3>

                  {/* Row: FastAPI connection check and ping latency test */}
                  <div className="settings-row">
                    <div className="settings-label-col">
                      <span className="settings-row-title">{language === 'tr' ? 'Daemon Sunucu Bağlantısı (FastAPI)' : 'FastAPI Daemon Connection'}</span>
                      <span className="settings-row-desc">{language === 'tr' ? 'Arka planda çalışan Python daemon sunucusuyla olan bağlantı gecikmesini test eder.' : 'Ping check for local python background service latency.'}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      {pingStatus && (
                        <span className={`settings-badge ${pingStatus.includes('ms') ? 'settings-badge-success' : 'settings-badge-warning'}`}>
                          {pingStatus}
                        </span>
                      )}
                      <button 
                        onClick={handlePingTest}
                        className="settings-btn"
                        disabled={pinging}
                      >
                        <Wifi size={14} />
                        {pinging ? (language === 'tr' ? 'Bağlanıyor...' : 'Testing...') : (language === 'tr' ? 'Hız Testi Yap' : 'Ping Daemon')}
                      </button>
                    </div>
                  </div>

                  {/* Row: Rust compilation module checks */}
                  <div className="settings-row">
                    <div className="settings-label-col">
                      <span className="settings-row-title">{language === 'tr' ? 'Rust PyO3 Derleme Modülü Hızı' : 'Rust PyO3 Compilation Engine'}</span>
                      <span className="settings-row-desc">{language === 'tr' ? 'Rust ile derlenmiş yerel kütüphanenin python tarafında aktif olup olmadığını kontrol eder.' : 'Verifies if compiled high-performance Rust library core is loaded.'}</span>
                    </div>
                    <span className={`settings-badge ${backendData && backendData.rust_engine.active ? 'settings-badge-success' : 'settings-badge-warning'}`}>
                      {backendData && backendData.rust_engine.active 
                        ? (language === 'tr' ? 'Aktif (C-Speed Hızlandırılmış)' : 'Active (C-Speed Accelerated)') 
                        : (language === 'tr' ? 'Pasif (Simüle Emülatör)' : 'Passive (Simulated Emulator)')}
                    </span>
                  </div>

                  {/* Row: Dev Mode Console shortcuts */}
                  <div className="settings-row">
                    <div className="settings-label-col">
                      <span className="settings-row-title">{language === 'tr' ? 'Geliştirici Arayüz Modu' : 'Developer Console Access'}</span>
                      <span className="settings-row-desc">{language === 'tr' ? 'Tarayıcı geliştirici paneli kısayollarını ve detaylı WebSocket log ekranını açar.' : 'Toggle hotkey features for developer shell inspector logs.'}</span>
                    </div>
                    <button 
                      onClick={() => setDevMode(!devMode)}
                      className={`settings-btn ${devMode ? 'settings-badge-success' : ''}`}
                      style={{ border: '1px solid var(--border-color)', fontWeight: 600 }}
                    >
                      {devMode ? (language === 'tr' ? 'Açık' : 'ON') : (language === 'tr' ? 'Kapalı' : 'OFF')}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* VIEW E: DISCOVER TAB PLACEHOLDER */}
          <div className={`settings-view-wrapper ${activeTab === 'discover' && currentView === 'home' ? 'active' : ''}`} style={{ justifyContent: 'center', alignItems: 'center', flexDirection: 'column', gap: '16px' }}>
            <Compass size={48} style={{ color: 'var(--accent-gold)' }} />
            <h3 style={{ fontStyle: 'Outfit', fontWeight: 600, fontSize: '18px' }}>{language === 'tr' ? 'Keşfet Paneli' : 'Discover Dashboard'}</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '13.5px', maxWidth: '360px', textAlign: 'center' }}>
              {language === 'tr' ? 'Sizin için özelleştirilmiş, trend olan projeler ve teknoloji makaleleri yakında burada yayınlanacak.' : 'Curated trending developer projects and tech feeds will soon be published here.'}
            </p>
          </div>

          {/* VIEW F: COLLECTIONS TAB PLACEHOLDER */}
          <div className={`settings-view-wrapper ${activeTab === 'collections' && currentView === 'home' ? 'active' : ''}`} style={{ justifyContent: 'center', alignItems: 'center', flexDirection: 'column', gap: '16px' }}>
            <Bookmark size={48} style={{ color: 'var(--accent-gold)' }} />
            <h3 style={{ fontStyle: 'Outfit', fontWeight: 600, fontSize: '18px' }}>{language === 'tr' ? 'Koleksiyonlarım' : 'My Collections'}</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '13.5px', maxWidth: '360px', textAlign: 'center' }}>
              {language === 'tr' ? 'Kaydettiğiniz web sayfaları, sık kullanılan rehberler ve okuma listeleriniz bu panelde depolanır.' : 'Saved webpage articles, developer references, and custom bookmarks are stored here.'}
            </p>
          </div>

          {/* VIEW G: TOOLS TAB PLACEHOLDER */}
          <div className={`settings-view-wrapper ${activeTab === 'tools' && currentView === 'home' ? 'active' : ''}`} style={{ justifyContent: 'center', alignItems: 'center', flexDirection: 'column', gap: '16px' }}>
            <Grid size={48} style={{ color: 'var(--accent-gold)' }} />
            <h3 style={{ fontStyle: 'Outfit', fontWeight: 600, fontSize: '18px' }}>{language === 'tr' ? 'Geliştirici Araçları' : 'Developer Toolset'}</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '13.5px', maxWidth: '360px', textAlign: 'center' }}>
              {language === 'tr' ? 'Atlas entegre ağ analizörleri, hızlı JSON formatlayıcı ve performans test kiti yakında hizmetinizde.' : 'Atlas integrated networking tools, syntax formatters, and benchmark testkits coming soon.'}
            </p>
          </div>

          {/* Floating Actions Panel (Bottom Right) */}
          {currentView === 'home' && (
            <div className="floating-actions no-drag">
              <button className="action-btn">
                <Sparkles size={18} />
              </button>
              <button 
                onClick={() => setIsUiVisible(!isUiVisible)}
                className="action-btn"
              >
                <Eye size={18} />
              </button>
              <button className="action-btn">
                <Moon size={18} />
              </button>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}
