import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { HttpRequest, HttpResponseInit } from '@azure/functions';
import { PublicUser } from '../types';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret-key';

// JWT token utilities for authentication
export const jwtUtils = {
  // Generate JWT token for authenticated user
  generateToken(user: PublicUser): string {
    return jwt.sign(
      { 
        userId: user.id, 
        email: user.email,
        iat: Math.floor(Date.now() / 1000)
      },
      JWT_SECRET,
      { expiresIn: '7d' } // Token valid for 7 days
    );
  },

  // Verify and decode JWT token
  verifyToken(token: string): { userId: string; email: string } | null {
    try {
      const decoded = jwt.verify(token, JWT_SECRET) as any;
      return {
        userId: decoded.userId,
        email: decoded.email
      };
    } catch (error) {
      return null;
    }
  },

  // Extract token from Authorization header
  extractToken(request: HttpRequest): string | null {
    const authHeader = request.headers.get('Authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return null;
    }
    return authHeader.substring(7); // Remove 'Bearer ' prefix
  }
};

// Password hashing utilities
export const passwordUtils = {
  // Hash password with bcrypt
  async hash(password: string): Promise<string> {
    const saltRounds = 12;
    return bcrypt.hash(password, saltRounds);
  },

  // Verify password against hash
  async verify(password: string, hash: string): Promise<boolean> {
    return bcrypt.compare(password, hash);
  }
};

// HTTP response utilities for consistent API responses
export const responseUtils = {
  // Success response with data
  success<T>(data: T, message?: string): HttpResponseInit {
    return {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization'
      },
      body: JSON.stringify({
        success: true,
        data,
        message
      })
    };
  },

  // Error response
  error(message: string, status = 400): HttpResponseInit {
    return {
      status,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization'
      },
      body: JSON.stringify({
        success: false,
        error: message
      })
    };
  },

  // Handle CORS preflight requests
  cors(): HttpResponseInit {
    return {
      status: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization'
      }
    };
  }
};

// Input validation utilities
export const validationUtils = {
  // Validate email format
  isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  // Validate password strength
  isValidPassword(password: string): boolean {
    return password.length >= 6; // Minimum 6 characters
  },

  // Sanitize string input
  sanitizeString(input: string): string {
    return input.trim().substring(0, 1000); // Trim and limit length
  }
};