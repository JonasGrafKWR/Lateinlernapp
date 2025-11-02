import { app, HttpRequest, HttpResponseInit, InvocationContext } from '@azure/functions';
import { User } from '../../types';
import { cosmosService } from '../../utils/cosmos';
import { jwtUtils, responseUtils } from '../../utils/auth';

// Get user profile endpoint - requires authentication
// Returns current user profile information without sensitive data
export async function getProfile(request: HttpRequest, context: InvocationContext): Promise<HttpResponseInit> {
  context.log('Get profile request received');

  // Handle CORS preflight
  if (request.method === 'OPTIONS') {
    return responseUtils.cors();
  }

  try {
    // Initialize Cosmos DB connection
    await cosmosService.initialize();

    // Extract and verify JWT token
    const token = jwtUtils.extractToken(request);
    if (!token) {
      return responseUtils.error('Authorization token required', 401);
    }

    const decoded = jwtUtils.verifyToken(token);
    if (!decoded) {
      return responseUtils.error('Invalid or expired token', 401);
    }

    // Get user from database
    const container = cosmosService.getContainer('users');
    const { resource: user } = await container.item(decoded.userId, decoded.userId).read<User>();
    
    if (!user) {
      return responseUtils.error('User not found', 404);
    }

    // Return public user data (exclude password hash)
    const publicUser = {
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

    context.log(`Profile retrieved for user: ${user.email}`);
    return responseUtils.success(publicUser);

  } catch (error: any) {
    context.log('Profile retrieval error:', error);
    return responseUtils.error('Internal server error', 500);
  }
}

app.http('getProfile', {
  methods: ['GET', 'OPTIONS'],
  authLevel: 'anonymous',
  route: 'profile',
  handler: getProfile
});