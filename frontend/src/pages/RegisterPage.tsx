import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Card,
  Text,
  Input,
  Button,
  Field,
  Dropdown,
  Option,
} from '@fluentui/react-components';
import { useAuth } from '../contexts/AuthContext';
import { RegisterData } from '../types';

// Registration page for new users
// Collects user data including class and learning goal level
export const RegisterPage: React.FC = () => {
  const [formData, setFormData] = useState<RegisterData>({
    email: '',
    password: '',
    name: '',
    class: '',
    goalLevel: 'gut',
  });
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (formData.password !== confirmPassword) {
      setError('Passwörter stimmen nicht überein');
      return;
    }

    if (formData.password.length < 6) {
      setError('Passwort muss mindestens 6 Zeichen lang sein');
      return;
    }

    setIsLoading(true);

    try {
      await register(formData);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Registrierung fehlgeschlagen');
    } finally {
      setIsLoading(false);
    }
  };

  const updateFormData = (field: keyof RegisterData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-fluent-primary to-fluent-secondary flex items-center justify-center p-6">
      <Card className="w-full max-w-md p-8">
        <div className="text-center mb-8">
          <Text size={800} weight="bold" className="text-fluent-neutral-dark block mb-2">
            Konto erstellen
          </Text>
          <Text size={400} className="text-gray-600">
            Starte deine Lateinreise
          </Text>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <Text size={300} className="text-red-700">
              {error}
            </Text>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <Field label="Name" required>
            <Input
              value={formData.name}
              onChange={(e) => updateFormData('name', e.target.value)}
              placeholder="Dein Name"
              disabled={isLoading}
            />
          </Field>

          <Field label="E-Mail-Adresse" required>
            <Input
              type="email"
              value={formData.email}
              onChange={(e) => updateFormData('email', e.target.value)}
              placeholder="deine@email.de"
              disabled={isLoading}
            />
          </Field>

          <Field label="Klasse" required>
            <Input
              value={formData.class}
              onChange={(e) => updateFormData('class', e.target.value)}
              placeholder="z.B. 9a, 10b"
              disabled={isLoading}
            />
          </Field>

          <Field label="Lernziel">
            <Dropdown
              value={formData.goalLevel}
              onOptionSelect={(_, data) => updateFormData('goalLevel', data.optionValue as any)}
              disabled={isLoading}
            >
              <Option value="befriedigend">Befriedigend (3)</Option>
              <Option value="gut">Gut (2)</Option>
              <Option value="sehr gut">Sehr gut (1)</Option>
            </Dropdown>
          </Field>

          <Field label="Passwort" required>
            <Input
              type="password"
              value={formData.password}
              onChange={(e) => updateFormData('password', e.target.value)}
              placeholder="Mindestens 6 Zeichen"
              disabled={isLoading}
            />
          </Field>

          <Field label="Passwort bestätigen" required>
            <Input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Passwort wiederholen"
              disabled={isLoading}
            />
          </Field>

          <Button
            type="submit"
            appearance="primary"
            size="large"
            disabled={
              isLoading || 
              !formData.email || 
              !formData.password || 
              !formData.name || 
              !formData.class ||
              formData.password !== confirmPassword
            }
            className="w-full"
          >
            {isLoading ? 'Wird erstellt...' : 'Konto erstellen'}
          </Button>
        </form>

        <div className="mt-6 text-center">
          <Text size={300} className="text-gray-600">
            Bereits ein Konto?{' '}
            <Link to="/login" className="text-fluent-primary hover:underline">
              Jetzt anmelden
            </Link>
          </Text>
        </div>
      </Card>
    </div>
  );
};