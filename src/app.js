import { createClient } from 'redis';
import RedisConfig from './redisConfig.js';
import RedisSearchManager from './redisSearchManager.js';
import AccountData from './accountData.js';

/**
 * Main application class
 */
class App {
    constructor() {
        this.config = new RedisConfig();
        this.redis = null;
    }

    /**
     * Get greeting message
     * @returns {string} Greeting message
     */
    getGreeting() {
        return 'Hello World!';
    }

    /**
     * Main application entry point
     */
    async run() {
        console.log(this.getGreeting());
        
        try {
            await this.connectToRedis();
            await this.demonstrateRedisOperations();
        } catch (error) {
            console.error('Application error:', error.message);
            process.exit(1);
        } finally {
            if (this.redis) {
                await this.redis.quit();
            }
        }
    }

    /**
     * Connect to Redis with configuration
     */
    async connectToRedis() {
        try {
            this.redis = createClient(this.config.getConnectionOptions());
            
            this.redis.on('error', (err) => {
                console.error('Redis Client Error:', err);
            });

            await this.redis.connect();
            
            // Test connection
            const pong = await this.redis.ping();
            console.log('Connected to Redis Cloud!');
            console.log('Redis server info:', pong);
            console.log(`Connected to: ${this.config.host}:${this.config.port}`);
            
        } catch (error) {
            console.error('Failed to connect to Redis:', error.message);
            throw error;
        }
    }

    /**
     * Demonstrate various Redis operations
     */
    async demonstrateRedisOperations() {
        try {
            // Search index management
            console.log('\n--- Search Index Management ---');
            const indexCreated = await RedisSearchManager.ensureSearchIndexExists(this.redis);
            if (indexCreated) {
                console.log('Search index created');
            } else {
                console.log('Search index already existed');
            }

            // Basic Redis operations
            console.log('\n--- Basic Redis Operations ---');
            await this.redis.set('test:key', 'Hello from Redis!');
            const value = await this.redis.get('test:key');
            console.log('Retrieved from Redis:', value);
            
            await this.redis.setEx('test:temp', 10, 'Temporary value');
            console.log('Set temporary key with 10 second expiration');

            // Account data operations
            console.log('\n--- Account Data Example ---');
            await this.demonstrateAccountDataOperations();

        } catch (error) {
            console.error('Error executing Redis operations:', error.message);
            throw error;
        }
    }

    /**
     * Demonstrates storing and searching account data using the search index
     */
    async demonstrateAccountDataOperations() {
        try {
            // Create sample account data
            const account1 = new AccountData(
                'CONS001', 'ACC123456', '1234', '1990-01-15', 'Smith',
                'WEB', '2023-06-01', '2023-07-01', 'CREDIT',
                'CA', '90210', 'PERSONAL', 'Y', 'N'
            );
    
            // Store accounts in Redis as JSON using proper Redis methods
            console.log('Storing account data...');
            await this.redis.json.set(account1.getRedisKey(), '$', account1);
            console.log('Stored 1 account records');

            // Wait a moment for indexing to complete
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            // Demonstrate actual search functionality
            console.log('\n--- Search Examples ---');
            
            // Search for Smith with specific criteria
            console.log('Searching for lastName:Smith with last4SSN:1234...');
            await this.performSearch('@lastName:Smith @last4SSN:1234', ['accountNumber', 'consumerId']);
            
            // Search for accounts in CA state (TAG field syntax)
            console.log('\nSearching for accounts in CA state...');
            await this.performSearch('@consumerState:{CA}', ['accountNumber', 'lastName', 'platform']);
            
            console.log('\nSearching for lastName:LEROY.');
            await this.performSearch('@lastName:LEROY', ['accountNumber', 'lastName']);

            console.log('\nSearching for lastName:LEROY with last4SSN:1234 @dateOfBirth:1945 11 24');
            await this.performSearch('@lastName:LEROY @last4SSN:1234 @dateOfBirth:1945 11 24', ['accountNumber', 'lastName']);
            
            // Retrieve and display stored data using modern Redis JSON methods
            console.log('\n--- Retrieving Stored Data ---');
            const json1 = await this.redis.json.get(account1.getRedisKey(), { path: '$' });

            const retrieved1 = AccountData.fromObject(Array.isArray(json1) ? json1[0] : json1);
            
            console.log('Account 1:', retrieved1.toString());
            
        } catch (error) {
            console.error('Error in account data operations:', error.message);
        }
    }

    /**
     * Performs a search using Redis FT.SEARCH and displays results with specified return fields
     * @param {string} query Search query
     * @param {string[]} returnFields Fields to return
     */
    async performSearch(query, returnFields) {
        try {
            const result = await this.redis.ft.search(RedisSearchManager.INDEX_NAME, query, {
                RETURN: returnFields
            });
            
            console.log(`  Query: ${query}`);
            console.log(`  Total results: ${result.total}`);
            
            if (result.total > 0) {
                console.log('  Results:');
                for (const doc of result.documents) {
                    const fields = returnFields.map(field => {
                        const value = doc.value[field];
                        return `${field}:${value !== undefined ? value : 'null'}`;
                    }).join(', ');
                    console.log(`    ${fields} (key: ${doc.id})`);
                }
            } else {
                console.log('  No results found');
            }
            
        } catch (error) {
            console.log(`  Search error: ${error.message}`);
        }
    }
}

// Run the application if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
    const app = new App();
    app.run();
}

export default App;
