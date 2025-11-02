import React from 'react';
import {
  Button,
  Avatar,
  Menu,
  MenuTrigger,
  MenuPopover,
  MenuList,
  MenuItem,
  Badge,
  Text,
} from '@fluentui/react-components';
import {
  PersonRegular,
  SettingsRegular,
  SignOutRegular,
  ChevronDownRegular,
} from '@fluentui/react-icons';
import { useAuth } from '../contexts/AuthContext';

// Top navigation header with gradient background
// Shows user avatar, level indicator, and provides access to profile/settings
export const AppHeader: React.FC = () => {
  const { user, logout } = useAuth();

  // Calculate user level from XP (simple formula: level = floor(xp / 1000) + 1)
  // This creates a sense of progression and achievement
  const currentLevel = user ? Math.floor(user.xp / 1000) + 1 : 1;
  const xpInCurrentLevel = user ? user.xp % 1000 : 0;
  const progressToNextLevel = (xpInCurrentLevel / 1000) * 100;

  const handleLogout = () => {
    logout();
  };

  return (
    <header 
      className="h-header bg-gradient-to-r from-fluent-primary to-fluent-secondary 
                 flex items-center justify-between px-6 shadow-md z-10"
    >
      {/* App Title and Current Context */}
      <div className="flex items-center space-x-4">
        <Text size={600} className="text-white font-semibold">
          Lateinlernapp
        </Text>
        {user && (
          <Text size={300} className="text-blue-100">
            Klasse {user.class} • Ziel: {user.goalLevel}
          </Text>
        )}
      </div>

      {/* User Status and Controls */}
      <div className="flex items-center space-x-4">
        {/* Level Progress Indicator */}
        {user && (
          <div className="flex items-center space-x-3 bg-white/20 rounded-lg px-3 py-2">
            <div className="text-center">
              <Text size={200} className="text-white/80 block">Level</Text>
              <Badge size="large" color="brand" className="bg-white text-fluent-primary">
                {currentLevel}
              </Badge>
            </div>
            <div className="w-24 bg-white/30 rounded-full h-2">
              <div 
                className="bg-white rounded-full h-2 transition-all duration-300"
                style={{ width: `${progressToNextLevel}%` }}
              />
            </div>
            <div className="text-center">
              <Text size={200} className="text-white/80 block">XP</Text>
              <Text size={300} className="text-white font-medium">
                {user.xp}
              </Text>
            </div>
          </div>
        )}

        {/* User Menu */}
        {user && (
          <Menu>
            <MenuTrigger disableButtonEnhancement>
              <Button 
                appearance="subtle" 
                icon={<ChevronDownRegular />}
                iconPosition="after"
                className="text-white hover:bg-white/20"
              >
                <div className="flex items-center space-x-2">
                  <Avatar 
                    name={user.name}
                    image={{ src: user.avatarUrl }}
                    size={32}
                  />
                  <Text className="text-white">{user.name}</Text>
                </div>
              </Button>
            </MenuTrigger>
            <MenuPopover>
              <MenuList>
                <MenuItem icon={<PersonRegular />}>
                  Profil bearbeiten
                </MenuItem>
                <MenuItem icon={<SettingsRegular />}>
                  Einstellungen
                </MenuItem>
                <MenuItem icon={<SignOutRegular />} onClick={handleLogout}>
                  Abmelden
                </MenuItem>
              </MenuList>
            </MenuPopover>
          </Menu>
        )}
      </div>
    </header>
  );
};