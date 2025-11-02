import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Card,
  Text,
  Input,
  Button,
  Field,
} from '@fluentui/react-components';
import { useAuth } from '../contexts/AuthContext';

// Login page with Fluent UI styling
// Provides email/password authentication with error handling
export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Login fehlgeschlagen');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-fluent-primary to-fluent-secondary flex items-center justify-center p-6">
      <Card className="w-full max-w-md p-8">
        <div className="text-center mb-8">
          <Text size={800} weight="bold" className="text-fluent-neutral-dark block mb-2">
            Lateinlernapp
          </Text>
          <Text size={400} className="text-gray-600">
            Melde dich an, um zu lernen
          </Text>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <Text size={300} className="text-red-700">
              {error}
            </Text>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <Field label="E-Mail-Adresse" required>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="deine@email.de"
              disabled={isLoading}
            />
          </Field>

          <Field label="Passwort" required>
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Passwort eingeben"
              disabled={isLoading}
            />
          </Field>

          <Button
            type="submit"
            appearance="primary"
            size="large"
            disabled={isLoading || !email || !password}
            className="w-full"
          >
            {isLoading ? 'Wird angemeldet...' : 'Anmelden'}
          </Button>
        </form>

        <div className="mt-6 text-center">
          <Text size={300} className="text-gray-600">
            Noch kein Konto?{' '}
            <Link to="/register" className="text-fluent-primary hover:underline">
              Jetzt registrieren
            </Link>
          </Text>
        </div>
      </Card>
    </div>
  );
};