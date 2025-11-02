import React, { ReactNode } from 'react';
import { AppHeader } from './AppHeader';
import { AppSidebar } from './AppSidebar';

interface AppLayoutProps {
  children: ReactNode;
}

// Main application layout component
// Provides the overall structure: header + sidebar + content area
// Uses CSS Grid for responsive layout with fixed sidebar and header
export const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  return (
    <div className="h-screen grid grid-rows-[auto_1fr] grid-cols-[auto_1fr] overflow-hidden">
      {/* Header spans full width across both columns */}
      <div className="col-span-2">
        <AppHeader />
      </div>
      
      {/* Sidebar - fixed width, full height */}
      <AppSidebar />
      
      {/* Main content area - scrollable, flexible width */}
      <main className="overflow-auto bg-gray-50">
        <div className="p-6">
          {children}
        </div>
      </main>
    </div>
  );
};