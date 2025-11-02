import { app, HttpRequest, HttpResponseInit, InvocationContext } from '@azure/functions';
import { v4 as uuidv4 } from 'uuid';
import { RegisterRequest, User, PublicUser, AuthResponse } from '../../types';
import { cosmosService } from '../../utils/cosmos';
import { passwordUtils, jwtUtils, responseUtils, validationUtils } from '../../utils/auth';

// User registration endpoint
// Creates new user account with hashed password and returns JWT token
export async function register(request: HttpRequest, context: InvocationContext): Promise<HttpResponseInit> {
  context.log('User registration request received');

  // Handle CORS preflight
  if (request.method === 'OPTIONS') {
    return responseUtils.cors();
  }

  try {
    // Initialize Cosmos DB connection
    await cosmosService.initialize();

    // Parse and validate request body
    const body = await request.json() as RegisterRequest;
    const { email, password, name, class: userClass, goalLevel } = body;

    // Input validation
    if (!email || !password || !name || !userClass || !goalLevel) {
      return responseUtils.error('All fields are required');
    }

    if (!validationUtils.isValidEmail(email)) {
      return responseUtils.error('Invalid email format');
    }

    if (!validationUtils.isValidPassword(password)) {
      return responseUtils.error('Password must be at least 6 characters long');
    }

    // Check if user already exists
    const existingUser = await cosmosService.getUserByEmail(email);
    if (existingUser) {
      return responseUtils.error('User with this email already exists', 409);
    }

    // Hash password
    const passwordHash = await passwordUtils.hash(password);

    // Create new user
    const newUser: User = {
      id: uuidv4(),
      email: validationUtils.sanitizeString(email.toLowerCase()),
      passwordHash,
      name: validationUtils.sanitizeString(name),
      class: validationUtils.sanitizeString(userClass),
      goalLevel,
      xp: 0,
      level: 1,
      streak: 0,
      createdAt: new Date(),
      lastLoginAt: new Date()
    };

    // Save user to Cosmos DB
    const container = cosmosService.getContainer('users');
    await container.items.create(newUser);

    // Create public user object (without password hash)
    const publicUser: PublicUser = {
      id: newUser.id,
      email: newUser.email,
      name: newUser.name,
      class: newUser.class,
      goalLevel: newUser.goalLevel,
      avatarUrl: newUser.avatarUrl,
      xp: newUser.xp,
      level: newUser.level,
      streak: newUser.streak,
      createdAt: newUser.createdAt,
      lastLoginAt: newUser.lastLoginAt
    };

    // Generate JWT token
    const token = jwtUtils.generateToken(publicUser);

    const authResponse: AuthResponse = {
      user: publicUser,
      token
    };

    context.log(`User registered successfully: ${email}`);
    return responseUtils.success(authResponse, 'User registered successfully');

  } catch (error: any) {
    context.log.error('Registration error:', error);
    return responseUtils.error('Internal server error', 500);
  }
}

app.http('register', {
  methods: ['POST', 'OPTIONS'],
  authLevel: 'anonymous',
  route: 'register',
  handler: register
});