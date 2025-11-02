import { CosmosClient, Container, Database } from '@azure/cosmos';

// Cosmos DB connection and utilities
// Handles database initialization and provides typed container access
class CosmosService {
  private client: CosmosClient;
  private database: Database | null = null;
  private containers: Map<string, Container> = new Map();

  constructor() {
    const connectionString = process.env.COSMOS_CONNECTION_STRING;
    if (!connectionString) {
      throw new Error('COSMOS_CONNECTION_STRING environment variable is required');
    }
    
    this.client = new CosmosClient(connectionString);
  }

  // Initialize database and containers
  async initialize(): Promise<void> {
    const databaseName = process.env.COSMOS_DATABASE_NAME || 'lateinlernapp';
    
    // Create database if it doesn't exist
    const { database } = await this.client.databases.createIfNotExists({
      id: databaseName
    });
    this.database = database;

    // Create containers with appropriate partition keys
    await this.createContainers();
  }

  private async createContainers(): Promise<void> {
    if (!this.database) throw new Error('Database not initialized');

    const containerConfigs = [
      { id: 'users', partitionKey: '/id' },
      { id: 'vocab', partitionKey: '/partitionKey' }, // Book name as partition key
      { id: 'grammar', partitionKey: '/partitionKey' }, // Book name as partition key  
      { id: 'userProgress', partitionKey: '/partitionKey' }, // User ID as partition key
      { id: 'learningPlans', partitionKey: '/partitionKey' }, // User ID as partition key
    ];

    for (const config of containerConfigs) {
      const { container } = await this.database.containers.createIfNotExists({
        id: config.id,
        partitionKey: { paths: [config.partitionKey] }
      });
      this.containers.set(config.id, container);
    }
  }

  // Get typed container access
  getContainer(name: 'users' | 'vocab' | 'grammar' | 'userProgress' | 'learningPlans'): Container {
    const container = this.containers.get(name);
    if (!container) {
      throw new Error(`Container ${name} not found. Make sure initialize() was called.`);
    }
    return container;
  }

  // Helper method for user queries
  async getUserByEmail(email: string) {
    const container = this.getContainer('users');
    const querySpec = {
      query: 'SELECT * FROM c WHERE c.email = @email',
      parameters: [{ name: '@email', value: email }]
    };

    const { resources } = await container.items.query(querySpec).fetchAll();
    return resources.length > 0 ? resources[0] : null;
  }

  // Helper method for user progress queries
  async getUserProgress(userId: string) {
    const container = this.getContainer('userProgress');
    const querySpec = {
      query: 'SELECT * FROM c WHERE c.userId = @userId',
      parameters: [{ name: '@userId', value: userId }]
    };

    const { resources } = await container.items.query(querySpec).fetchAll();
    return resources;
  }

  // Helper method to get weak areas for a user
  async getWeakAreas(userId: string) {
    const container = this.getContainer('userProgress');
    const querySpec = {
      query: 'SELECT * FROM c WHERE c.userId = @userId AND c.isWeak = true',
      parameters: [{ name: '@userId', value: userId }]
    };

    const { resources } = await container.items.query(querySpec).fetchAll();
    return resources;
  }
}

// Singleton instance
export const cosmosService = new CosmosService();