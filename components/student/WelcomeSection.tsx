"use client";

import { getUser, User } from "@/server-actions/auth";
import { useEffect, useState, useRef } from "react";
import { Bell } from "lucide-react";

export default function WelcomeSection() {
  const [user, setUser] = useState<User | null>(null);
  const [notificationCount, setNotificationCount] = useState(1);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const fetchUser = async () => {
      const user = await getUser();
      setUser(user);
    };
    fetchUser();
    
    // TODO: Fetch notifications from teacher
    // For now, setting a placeholder count
    setNotificationCount(1);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    if (isDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isDropdownOpen]);
  
  const handleNotificationClick = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };
  
  return (
    <div className="mb-8">
      <div 
        className="rounded-lg p-8" 
        style={{ 
          backgroundColor: '#873b6f',
          opacity: 1,
          border: 'none',
          outline: 'none',
          boxShadow: 'none'
        }}
      >
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold mb-2" style={{ color: '#ffffff' }}>
              مرحباً بك {user?.name || ''}!
            </h2>
            <p className="text-lg" style={{ color: '#ffffff' }}>
              كل درس تتقنه اليوم هو استثمار في مستقبلك. واصل التعلم، فالتقدم يبدأ من هنا!
            </p>
          </div>
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={handleNotificationClick}
              className="relative p-3 rounded-full hover:bg-white/10 transition-colors duration-300"
              aria-label="الإشعارات"
            >
              <Bell 
                className={`w-6 h-6 text-white ${notificationCount > 0 ? 'animate-shake' : ''}`}
                style={{
                  animation: notificationCount > 0 ? 'shake 3s ease-in-out infinite' : 'none'
                }}
              />
              {notificationCount > 0 && (
                <span 
                  className="absolute -top-1 -right-1 w-5 h-5 text-xs font-bold rounded-full flex items-center justify-center"
                  style={{ backgroundColor: '#fda04a', color: '#000000' }}
                >
                  {notificationCount > 9 ? '9+' : notificationCount}
                </span>
              )}
            </button>
            
            {/* Dropdown */}
            {isDropdownOpen && (
              <div className="absolute left-0 top-full mt-2 w-80 bg-white rounded-lg shadow-xl border border-gray-200 z-50 max-h-96 overflow-y-auto">
                <div className="p-4">
                  <h3 className="text-lg font-bold text-gray-800 mb-3">الإشعارات</h3>
                  <div className="space-y-2">
                    {notificationCount > 0 ? (
                      <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                        <p className="text-sm text-gray-700">
                          لديك إشعار جديد من المدرس
                        </p>
                        <p className="text-xs text-gray-500 mt-1">منذ ساعة</p>
                      </div>
                    ) : (
                      <p className="text-sm text-gray-500 text-center py-4">
                        لا توجد إشعارات جديدة
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <style jsx>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0) rotate(0deg); }
          25% { transform: translateX(-2px) rotate(-3deg); }
          50% { transform: translateX(0) rotate(0deg); }
          75% { transform: translateX(2px) rotate(3deg); }
        }
      `}</style>
    </div>
  );
}
