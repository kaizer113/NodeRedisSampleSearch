/**
 * Redis Search Index Management
 * Handles creation and management of RediSearch indexes using Redis client
 */
class RedisSearchManager {
    static INDEX_NAME = 'idx:accountStr';
    static KEY_PREFIX = 'ssc-dev:accountNumber:';

    /**
     * Ensure the search index exists, create if it doesn't
     * @param {RedisClientType} redis Redis client
     * @returns {Promise<boolean>} true if index was created, false if it already existed
     */
    static async ensureSearchIndexExists(redis) {
        try {
            // Check if index exists by trying to get info about it
            await redis.ft.info(this.INDEX_NAME);
            console.log(`Search index '${this.INDEX_NAME}' already exists`);
            return false;
        } catch (error) {
            // Index doesn't exist if we get an error, so create it
            if (error.message && error.message.includes('Unknown index name')) {
                return await this.createSearchIndex(redis);
            } else {
                console.error('Error checking search index:', error.message);
                throw error;
            }
        }
    }

    /**
     * Create the search index with the specified schema
     * @param {RedisClientType} redis Redis client
     * @returns {Promise<boolean>} true if successful
     */
    static async createSearchIndex(redis) {
        try {
            console.log(`Creating search index '${this.INDEX_NAME}'...`);
            
            // Create the index using Redis FT.CREATE command
            await redis.ft.create(this.INDEX_NAME, {
                '$.consumerId': {
                    type: 'TEXT',
                    AS: 'consumerId'
                },
                '$.accountNumber': {
                    type: 'TEXT',
                    AS: 'accountNumber'
                },
                '$.last4SSN': {
                    type: 'TEXT',
                    AS: 'last4SSN'
                },
                '$.dateOfBirth': {
                    type: 'TEXT',
                    AS: 'dateOfBirth'
                },
                '$.lastName': {
                    type: 'TEXT',
                    AS: 'lastName'
                },
                '$.platform': {
                    type: 'TAG',
                    AS: 'platform'
                },
                '$.delinquencyDate': {
                    type: 'TEXT',
                    AS: 'delinquencyDate'
                },
                '$.solDate': {
                    type: 'TEXT',
                    AS: 'solDate'
                },
                '$.type': {
                    type: 'TAG',
                    AS: 'type'
                },
                '$.consumerState': {
                    type: 'TAG',
                    AS: 'consumerState'
                },
                '$.consumerZip': {
                    type: 'TEXT',
                    AS: 'consumerZip'
                },
                '$.accountType': {
                    type: 'TAG',
                    AS: 'accountType'
                },
                '$.recoveryFlag': {
                    type: 'TAG',
                    AS: 'recoveryFlag'
                },
                '$.isEngageAccount': {
                    type: 'TAG',
                    AS: 'isEngageAccount'
                }
            }, {
                ON: 'JSON',
                PREFIX: this.KEY_PREFIX
            });

            console.log(`Search index '${this.INDEX_NAME}' created successfully`);
            
            // Wait a moment for indexing to complete
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            return true;
        } catch (error) {
            console.error('Error creating search index:', error.message);
            throw error;
        }
    }

    /**
     * Drop the search index (for testing/cleanup)
     * @param {RedisClientType} redis Redis client
     * @returns {Promise<boolean>} true if successful
     */
    static async dropSearchIndex(redis) {
        try {
            await redis.ft.dropIndex(this.INDEX_NAME);
            console.log(`Search index '${this.INDEX_NAME}' dropped successfully`);
            return true;
        } catch (error) {
            if (error.message && error.message.includes('Unknown index name')) {
                console.log(`Search index '${this.INDEX_NAME}' does not exist`);
                return true;
            }
            console.error('Error dropping search index:', error.message);
            throw error;
        }
    }
}

export default RedisSearchManager;
