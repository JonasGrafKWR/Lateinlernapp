import { app, HttpRequest, HttpResponseInit, InvocationContext } from '@azure/functions';
import { LearningTask } from '../../types';
import { jwtUtils, responseUtils } from '../../utils/auth';

// Get next learning task endpoint - requires authentication
// Returns a learning task based on user progress and spaced repetition algorithm
export async function getNextTask(request: HttpRequest, context: InvocationContext): Promise<HttpResponseInit> {
  context.log('Get next task request received');

  // Handle CORS preflight
  if (request.method === 'OPTIONS') {
    return responseUtils.cors();
  }

  try {
    // Extract and verify JWT token
    const token = jwtUtils.extractToken(request);
    if (!token) {
      return responseUtils.error('Authorization token required', 401);
    }

    const decoded = jwtUtils.verifyToken(token);
    if (!decoded) {
      return responseUtils.error('Invalid or expired token', 401);
    }

    // Mock learning task for now - will be replaced with actual spaced repetition logic
    const mockTask: LearningTask = {
      id: 'task-1',
      type: 'vocab_latin_to_german',
      itemId: 'vocab-1',
      itemType: 'vocab',
      question: 'Übersetze das lateinische Wort: "amare"',
      correctAnswer: 'lieben',
      aiEvaluated: false
    };

    context.log(`Next task generated for user: ${decoded.userId}`);
    return responseUtils.success(mockTask);

  } catch (error: any) {
    context.log('Get next task error:', error);
    return responseUtils.error('Internal server error', 500);
  }
}

app.http('getNextTask', {
  methods: ['GET', 'OPTIONS'],
  authLevel: 'anonymous',
  route: 'next-task',
  handler: getNextTask
});