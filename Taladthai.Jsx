import React, { useState } from 'react';
import { Button } from './components/ui/button';
import { Switch } from './components/ui/switch';
import { LoginScreen } from './components/LoginScreen';
import { Dashboard } from './components/Dashboard';
import { ChatSection } from './components/ChatSection';
import { UserProfile } from './components/UserProfile';
import { Sidebar } from './components/Sidebar';
import { BottomNavigation } from './components/BottomNavigation';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentView, setCurrentView] = useState('dashboard');
  const [isDarkMode, setIsDarkMode] = useState(false);

  React.useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  if (!isLoggedIn) {
    return <LoginScreen onLogin={() => setIsLoggedIn(true)} />;
  }

  const getHeaderTitle = () => {
    switch (currentView) {
      case 'dashboard':
        return 'หน้าหลัก';
      case 'chat':
        return 'ข้อความ';
      case 'profile':
        return 'โปรไฟล์';
      case 'favorites':
        return 'รายการโปรด';
      case 'inbox':
        return 'กล่องข้อความ';
      case 'trending':
        return 'ข่าวสาร';
      case 'notifications':
        return 'การแจ้งเตือน';
      case 'settings':
        return 'ตั้งค่า';
      default:
        return 'หน้าหลัก';
    }
  };

  return (
    <div className="h-screen flex bg-background text-foreground">
      {/* Sidebar - hidden on mobile */}
      <div className="hidden lg:block">
        <Sidebar currentView={currentView} onViewChange={setCurrentView} />
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header with dark mode toggle */}
        <header className="p-4 border-b border-border flex justify-between items-center">
          <h1 className="text-xl font-medium">
            {getHeaderTitle()}
          </h1>
          <div className="flex items-center gap-2">
            <span className="text-sm">โหมดมืด</span>
            <Switch checked={isDarkMode} onCheckedChange={setIsDarkMode} />
          </div>
        </header>

        {/* Content area */}
        <main className="flex-1 overflow-auto p-4">
          {currentView === 'dashboard' && <Dashboard />}
          {currentView === 'chat' && <ChatSection />}
          {currentView === 'profile' && <UserProfile />}
          {currentView === 'favorites' && <div className="text-center py-8">รายการโปรด - กำลังพัฒนา</div>}
          {currentView === 'inbox' && <div className="text-center py-8">กล่องข้อความ - กำลังพัฒนา</div>}
          {currentView === 'trending' && <div className="text-center py-8">ข่าวสาร - กำลังพัฒนา</div>}
          {currentView === 'notifications' && <div className="text-center py-8">การแจ้งเตือน - กำลังพัฒนา</div>}
          {currentView === 'settings' && <div className="text-center py-8">ตั้งค่า - กำลังพัฒนา</div>}
        </main>

        {/* Bottom navigation - visible on mobile */}
        <div className="lg:hidden">
          <BottomNavigation currentView={currentView} onViewChange={setCurrentView} />
        </div>
      </div>
    </div>
  );
}