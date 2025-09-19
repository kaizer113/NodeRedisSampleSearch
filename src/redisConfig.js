import dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();

/**
 * Redis configuration management
 * Loads configuration from environment variables with fallback defaults
 */
class RedisConfig {
    constructor() {
        this.host = process.env.REDIS_HOST || 'localhost';
        this.port = parseInt(process.env.REDIS_PORT) || 6379;
        this.username = process.env.REDIS_USERNAME || 'default';
        this.password = process.env.REDIS_PASSWORD || '';
    }

    /**
     * Get Redis connection URL
     * @returns {string} Redis connection URL
     */
    getConnectionUrl() {
        if (this.password) {
            return `redis://${this.username}:${this.password}@${this.host}:${this.port}`;
        }
        return `redis://${this.host}:${this.port}`;
    }

    /**
     * Get Redis connection options object
     * @returns {object} Redis connection options
     */
    getConnectionOptions() {
        return {
            socket: {
                host: this.host,
                port: this.port
            },
            username: this.username,
            password: this.password
        };
    }

    /**
     * Display configuration info (without sensitive data)
     */
    displayInfo() {
        console.log(`Redis Config: ${this.host}:${this.port} (user: ${this.username})`);
    }
}

export default RedisConfig;
