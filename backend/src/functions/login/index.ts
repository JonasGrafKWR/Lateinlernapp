import { app, HttpRequest, HttpResponseInit, InvocationContext } from '@azure/functions';
import { LoginRequest, User, PublicUser, AuthResponse } from '../../types';
import { cosmosService } from '../../utils/cosmos';
import { passwordUtils, jwtUtils, responseUtils, validationUtils } from '../../utils/auth';

// User login endpoint
// Authenticates user with email/password and returns JWT token
export async function login(request: HttpRequest, context: InvocationContext): Promise<HttpResponseInit> {
  context.log('User login request received');

  // Handle CORS preflight
  if (request.method === 'OPTIONS') {
    return responseUtils.cors();
  }

  try {
    // Initialize Cosmos DB connection
    await cosmosService.initialize();

    // Parse and validate request body
    const body = await request.json() as LoginRequest;
    const { email, password } = body;

    // Input validation
    if (!email || !password) {
      return responseUtils.error('Email and password are required');
    }

    if (!validationUtils.isValidEmail(email)) {
      return responseUtils.error('Invalid email format');
    }

    // Find user by email
    const user = await cosmosService.getUserByEmail(email.toLowerCase()) as User;
    if (!user) {
      return responseUtils.error('Invalid email or password', 401);
    }

    // Verify password
    const isPasswordValid = await passwordUtils.verify(password, user.passwordHash);
    if (!isPasswordValid) {
      return responseUtils.error('Invalid email or password', 401);
    }

    // Update last login timestamp
    user.lastLoginAt = new Date();
    const container = cosmosService.getContainer('users');
    await container.item(user.id, user.id).replace(user);

    // Create public user object (without password hash)
    const publicUser: PublicUser = {
      id: user.id,
      email: user.email,
      name: user.name,
      class: user.class,
      goalLevel: user.goalLevel,
      avatarUrl: user.avatarUrl,
      xp: user.xp,
      level: user.level,
      streak: user.streak,
      createdAt: user.createdAt,
      lastLoginAt: user.lastLoginAt
    };

    // Generate JWT token
    const token = jwtUtils.generateToken(publicUser);

    const authResponse: AuthResponse = {
      user: publicUser,
      token
    };

    context.log(`User logged in successfully: ${email}`);
    return responseUtils.success(authResponse, 'Login successful');

  } catch (error: any) {
    context.log.error('Login error:', error);
    return responseUtils.error('Internal server error', 500);
  }
}

app.http('login', {
  methods: ['POST', 'OPTIONS'],
  authLevel: 'anonymous',
  route: 'login',
  handler: login
});