import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  BookRegular,
  BookFilled,
  ClockRegular,
  ClockFilled,
  DocumentRegular,
  DocumentFilled,
  ChartMultipleRegular,
  ChartMultipleFilled,
  TrophyRegular,
  TrophyFilled,
  PersonRegular,
  PersonFilled,
} from '@fluentui/react-icons';
import { Text } from '@fluentui/react-components';

// Navigation item configuration
// Each item defines routing, icons, and display text for sidebar navigation
interface NavItem {
  path: string;
  label: string;
  regularIcon: React.ReactElement;
  filledIcon: React.ReactElement;
  description: string;
}

const navigationItems: NavItem[] = [
  {
    path: '/dashboard',
    label: 'Lernen',
    regularIcon: <BookRegular />,
    filledIcon: <BookFilled />,
    description: 'Tägliches Lernen und Übungen',
  },
  {
    path: '/stehgreif',
    label: 'Stehgreif',
    regularIcon: <ClockRegular />,
    filledIcon: <ClockFilled />,
    description: 'Schnelle Tests und Wiederholungen',
  },
  {
    path: '/schulaufgaben',
    label: 'Schulaufgaben',
    regularIcon: <DocumentRegular />,
    filledIcon: <DocumentFilled />,
    description: 'Prüfungsvorbereitung und Examen',
  },
  {
    path: '/statistiken',
    label: 'Statistiken',
    regularIcon: <ChartMultipleRegular />,
    filledIcon: <ChartMultipleFilled />,
    description: 'Fortschritt und Lernanalyse',
  },
  {
    path: '/gamification',
    label: 'Erfolge',
    regularIcon: <TrophyRegular />,
    filledIcon: <TrophyFilled />,
    description: 'Abzeichen und Achievements',
  },
  {
    path: '/profil',
    label: 'Profil',
    regularIcon: <PersonRegular />,
    filledIcon: <PersonFilled />,
    description: 'Einstellungen und Benutzerdaten',
  },
];

// Fixed-width sidebar with vertical navigation
// Uses Fluent UI design principles with active state highlighting
export const AppSidebar: React.FC = () => {
  const location = useLocation();

  return (
    <aside className="w-sidebar bg-fluent-neutral-light border-r border-fluent-neutral h-full flex flex-col shadow-sm">
      {/* Sidebar Header */}
      <div className="p-6 border-b border-fluent-neutral">
        <Text size={500} weight="semibold" className="text-fluent-neutral-dark">
          Navigation
        </Text>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {navigationItems.map((item) => {
            const isActive = location.pathname === item.path;
            
            return (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 group hover:bg-white hover:shadow-sm ${
                      isActive
                        ? 'bg-fluent-primary text-white shadow-md'
                        : 'text-fluent-neutral-dark hover:text-fluent-primary'
                    }`
                  }
                >
                  {/* Icon changes based on active state */}
                  <span className="text-lg">
                    {isActive ? item.filledIcon : item.regularIcon}
                  </span>
                  
                  {/* Navigation Label */}
                  <div className="flex-1">
                    <Text 
                      size={400} 
                      weight={isActive ? 'semibold' : 'regular'}
                      className={isActive ? 'text-white' : undefined}
                    >
                      {item.label}
                    </Text>
                    
                    {/* Description appears on hover for better UX */}
                    <Text 
                      size={200} 
                      className={`${
                        isActive 
                          ? 'text-blue-100' 
                          : 'text-gray-500 group-hover:text-fluent-primary'
                      } opacity-0 group-hover:opacity-100 transition-opacity duration-200`}
                    >
                      {item.description}
                    </Text>
                  </div>
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Sidebar Footer - App Version or Additional Info */}
      <div className="p-4 border-t border-fluent-neutral">
        <Text size={200} className="text-gray-500 text-center block">
          Lateinlernapp v1.0
        </Text>
      </div>
    </aside>
  );
};