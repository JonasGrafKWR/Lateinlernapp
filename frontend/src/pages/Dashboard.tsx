import React from 'react';
import {
  Card,
  Text,
  Button,
  Badge,
  ProgressBar,
  Divider,
} from '@fluentui/react-components';
import {
  BookRegular,
  ClockRegular,
  TrophyRegular,
  FlashRegular,
} from '@fluentui/react-icons';
import { useAuth } from '../contexts/AuthContext';

// Learning Dashboard - main hub for daily learning activities
// Shows user progress, streak, daily plan, and quick action buttons
export const Dashboard: React.FC = () => {
  const { user } = useAuth();

  if (!user) return null;

  // Calculate daily progress (mock data for now - will be replaced with API calls)
  const dailyGoal = 20; // minutes
  const todayProgress = 12; // minutes completed today
  const progressPercentage = (todayProgress / dailyGoal) * 100;

  // Mock data for weakest areas - will come from UserStats API
  const weakAreas = [
    { topic: 'Ablativus Absolutus', strength: 0.45 },
    { topic: 'Partizipien', strength: 0.52 },
    { topic: 'Lektion 15 Vokabeln', strength: 0.38 },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="flex justify-between items-start">
        <div>
          <Text size={700} weight="bold" className="text-fluent-neutral-dark block mb-2">
            Willkommen zurück, {user.name}!
          </Text>
          <Text size={400} className="text-gray-600">
            Bereit für deine heutige Lateinstunde? Du bist auf einem {user.streak}-tägigen Streak! 🔥
          </Text>
        </div>
        
        {/* Daily Streak Badge */}
        <Badge size="large" color="important" className="text-lg px-4 py-2">
          {user.streak} Tage Streak
        </Badge>
      </div>

      {/* Progress Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Today's Progress */}
        <Card className="p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center space-x-3 mb-4">
            <ClockRegular className="text-2xl text-fluent-primary" />
            <Text size={500} weight="semibold">Heutiger Fortschritt</Text>
          </div>
          
          <div className="space-y-3">
            <div className="flex justify-between">
              <Text size={300}>Ziel: {dailyGoal} Minuten</Text>
              <Text size={300} weight="semibold">{todayProgress} / {dailyGoal}</Text>
            </div>
            
            <ProgressBar 
              value={progressPercentage / 100}
              color={progressPercentage >= 100 ? 'success' : 'brand'}
            />
            
            <Text size={200} className="text-gray-600">
              {progressPercentage >= 100 
                ? '🎉 Tagesziel erreicht!' 
                : `Noch ${dailyGoal - todayProgress} Minuten bis zum Ziel`}
            </Text>
          </div>
        </Card>

        {/* Level & XP */}
        <Card className="p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center space-x-3 mb-4">
            <TrophyRegular className="text-2xl text-fluent-primary" />
            <Text size={500} weight="semibold">Level & XP</Text>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <Text size={600} weight="bold">Level {Math.floor(user.xp / 1000) + 1}</Text>
              <Text size={300}>{user.xp} XP</Text>
            </div>
            
            <ProgressBar 
              value={(user.xp % 1000) / 1000}
              color="success"
            />
            
            <Text size={200} className="text-gray-600">
              {1000 - (user.xp % 1000)} XP bis Level {Math.floor(user.xp / 1000) + 2}
            </Text>
          </div>
        </Card>

        {/* Quick Actions */}
        <Card className="p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center space-x-3 mb-4">
            <FlashRegular className="text-2xl text-fluent-primary" />
            <Text size={500} weight="semibold">Schnellstart</Text>
          </div>
          
          <div className="space-y-3">
            <Button 
              appearance="primary" 
              size="large"
              icon={<BookRegular />}
              className="w-full"
            >
              Täglichen Plan starten
            </Button>
            
            <Button 
              appearance="outline" 
              size="medium"
              className="w-full"
            >
              Vokabeln wiederholen
            </Button>
            
            <Button 
              appearance="outline" 
              size="medium"
              className="w-full"
            >
              Schwache Bereiche üben
            </Button>
          </div>
        </Card>
      </div>

      <Divider />

      {/* Weak Areas Section */}
      <div>
        <Text size={600} weight="semibold" className="text-fluent-neutral-dark block mb-4">
          Bereiche zum Verbessern
        </Text>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {weakAreas.map((area, index) => (
            <Card key={index} className="p-4 hover:shadow-md transition-shadow">
              <div className="space-y-2">
                <Text size={400} weight="semibold">{area.topic}</Text>
                <ProgressBar 
                  value={area.strength}
                  color={area.strength < 0.4 ? 'error' : 'warning'}
                />
                <div className="flex justify-between items-center">
                  <Text size={200} className="text-gray-600">
                    Stärke: {Math.round(area.strength * 100)}%
                  </Text>
                  <Button size="small" appearance="outline">
                    Üben
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};