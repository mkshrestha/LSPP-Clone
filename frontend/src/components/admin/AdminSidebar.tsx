import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { authService } from '../../services/authService';

const AdminSidebar: React.FC = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    authService.logout();
    navigate('/login', { replace: true });
  };

  const navItems = [
    { label: 'Dashboard', path: '/admin', icon: 'dashboard', end: true },
    { label: 'Mentors', path: '/admin/mentors', icon: 'school' },
    { label: 'Students', path: '/admin/students', icon: 'group' },
    { label: 'Resources', path: '/admin/resources', icon: 'folder_open' },
    { label: 'Highlights', path: '/admin/highlights', icon: 'gallery_thumbnail' },
    { label: 'Testimonials', path: '/admin/testimonials', icon: 'chat' },
  ];

  return (
    <aside className="w-64 bg-surface-container border-r border-border-subtle min-h-screen flex flex-col justify-between py-6">
      <div>
        <div className="px-6 mb-8 flex items-center gap-3">
          <img src="/images/logo.png" alt="Leapfrog Logo" className="h-10 w-auto" />
          <div className="leading-tight">
            <span className="font-bold text-primary block text-sm">LSPP</span>
            <span className="text-xs text-on-surface-variant">Admin Console</span>
          </div>
        </div>

        <nav className="flex flex-col gap-1 px-4">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-body-md transition-all ${
                  isActive
                    ? 'bg-primary text-white shadow-sm'
                    : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
                }`
              }
            >
              <span className="material-symbols-outlined">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="px-4">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-body-md text-error hover:bg-error-container/20 transition-all"
        >
          <span className="material-symbols-outlined">logout</span>
          Log Out
        </button>
      </div>
    </aside>
  );
};

export default AdminSidebar;
