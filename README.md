# MCM Node.js Redis Application

This Node.js application demonstrates Redis connectivity with RediSearch functionality for account data management.

## Features

- **Redis Connection**: Secure connection to Redis Cloud with authentication
- **Search Index Management**: Automatic creation and management of RediSearch indexes using Redis client
- **Account Data Storage**: JSON-based storage using proper `redis.json.set()` and `redis.json.get()` methods
- **Full-Text Search**: Comprehensive search functionality using `redis.ft.search()` with field-specific returns
- **Configuration Management**: Environment-based configuration with security best practices
- **Modern Redis Client**: Uses `redis` v4+ with full JSON and search support
- **ES Modules**: Modern JavaScript with ES module syntax
- **Built-in Testing**: Uses Node.js built-in test runner

## Search Index Schema

The application automatically creates a search index `idx:accountStr` with the following schema:

```
FT.CREATE idx:accountStr ON JSON
 PREFIX 1 ssc-dev:accountNumber:
 SCHEMA
    $.consumerId as consumerId TEXT
    $.accountNumber as accountNumber TEXT
    $.last4SSN as last4SSN TEXT
    $.dateOfBirth as dateOfBirth TEXT
    $.lastName as lastName TEXT
    $.platform as platform TAG
    $.delinquencyDate as delinquencyDate TEXT
    $.solDate as solDate TEXT
    $.type as type TAG
    $.consumerState as consumerState TAG
    $.consumerZip as consumerZip TEXT
    $.accountType as accountType TAG
    $.recoveryFlag as recoveryFlag TAG
    $.isEngageAccount as isEngageAccount TAG
```

## Prerequisites

- Node.js 18.0.0 or higher
- Redis server with RediSearch module (Redis Cloud recommended)

## Installation

1. Navigate to the MCM-Node directory:
```bash
cd MCM-Node
```

2. Install dependencies:
```bash
npm install
```

## Configuration

1. Copy `.env.template` to `.env`:
```bash
cp .env.template .env
```

2. Update the `.env` file with your Redis connection details:
```env
REDIS_HOST=your-redis-host.com
REDIS_PORT=6379
REDIS_USERNAME=default
REDIS_PASSWORD=your-password
```

## Running the Application

### Development mode (with auto-restart):
```bash
npm run dev
```

### Production mode:
```bash
npm start
```

The application will:
1. Connect to Redis
2. Check if the search index exists
3. Create the search index if it doesn't exist
4. Store sample account data
5. Demonstrate comprehensive search functionality using `redis.ft.search()`

## Search Functionality

The application demonstrates various search patterns using Redis built-in search methods:

### Search Examples Demonstrated
- **Text field search**: `@lastName:Smith @last4SSN:1234`
- **TAG field search**: `@consumerState:{CA}` (note the curly braces for TAG fields)
- **Platform search**: `@platform:{WEB}`
- **Multiple criteria**: `@type:{CREDIT} @consumerState:{CA}`
- **Field-specific returns**: Returns only specified fields like `accountNumber` and `consumerId`

### Sample Search Queries Demonstrated
- Search by name and SSN: `@lastName:Smith @last4SSN:1234`
- Search by state: `@consumerState:{CA}`
- Search by platform: `@platform:{WEB}`
- Combined criteria: `@type:{CREDIT} @consumerState:{CA}`

### Manual Redis Commands (for reference)
```bash
# Search by last name and SSN with specific field returns
FT.SEARCH idx:accountStr '@lastName:Smith @last4SSN:1234' RETURN 2 accountNumber consumerId

# Search by platform (TAG field)
FT.SEARCH idx:accountStr '@platform:{WEB}' RETURN 3 accountNumber consumerId lastName

# Search by state (TAG field)
FT.SEARCH idx:accountStr '@consumerState:{CA}' RETURN 3 accountNumber lastName platform

# Complex query - credit accounts in California
FT.SEARCH idx:accountStr '@type:{CREDIT} @consumerState:{CA}' RETURN 2 accountNumber consumerId
```

## Testing

Run tests using Node.js built-in test runner:

```bash
npm test
```

## Project Structure

```
MCM-Node/
├── src/
│   ├── app.js                 # Main application entry point
│   ├── redisConfig.js         # Configuration management
│   ├── redisSearchManager.js  # Search index management
│   └── accountData.js         # Account data model with JSON serialization
├── test/
│   ├── app.test.js           # Application tests
│   └── accountData.test.js   # Account data model tests
├── .env                      # Environment configuration (not in git)
├── .env.template            # Configuration template
├── .gitignore               # Git ignore rules
├── package.json             # Node.js project configuration
└── README.md               # This file
```

## Dependencies

- **redis** (^4.6.12) - Redis client with full JSON and search support
- **dotenv** (^16.3.1) - Environment variable management
- **nodemon** (^3.0.2) - Development auto-restart (dev dependency)

## Key Differences from Java Version

- **ES Modules**: Uses modern JavaScript module syntax
- **Environment Variables**: Configuration via `.env` files instead of properties files
- **Built-in Testing**: Uses Node.js native test runner instead of JUnit
- **Async/Await**: Modern asynchronous programming patterns
- **Redis v4 Client**: Latest Redis client with native JSON and search support
- **No Connection Pooling**: Redis client handles connection management internally

## Development

For development with auto-restart on file changes:
```bash
npm run dev
```

This uses Node.js `--watch` flag for automatic restarts when files change.
