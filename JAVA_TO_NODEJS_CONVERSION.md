# Java to Node.js Conversion Guide

This document outlines the conversion of the MCM Java Redis application to Node.js.

## Project Structure Comparison

### Java Project Structure
```
app/
├── src/main/java/mcm/java/
│   ├── App.java
│   ├── RedisConfig.java
│   ├── RedisSearchManager.java
│   └── AccountData.java
├── src/main/resources/
│   ├── redis.properties
│   └── redis.properties.template
└── src/test/java/mcm/java/
    ├── AppTest.java
    └── RedisSearchManagerTest.java
```

### Node.js Project Structure
```
MCM-Node/
├── src/
│   ├── app.js
│   ├── redisConfig.js
│   ├── redisSearchManager.js
│   └── accountData.js
├── test/
│   ├── app.test.js
│   └── accountData.test.js
├── .env
└── .env.template
```

## Key Conversions

### 1. Configuration Management

**Java (Properties-based):**
```java
// RedisConfig.java
Properties properties = new Properties();
properties.load(inputStream);
String host = properties.getProperty("redis.host", "localhost");
```

**Node.js (Environment-based):**
```javascript
// redisConfig.js
import dotenv from 'dotenv';
dotenv.config();
this.host = process.env.REDIS_HOST || 'localhost';
```

### 2. Redis Connection

**Java (JedisPooled):**
```java
try (JedisPooled jedisPooled = new JedisPooled(config.getHost(), config.getPort(), 
                                              config.getUsername(), config.getPassword())) {
    // operations
}
```

**Node.js (Redis v4 Client):**
```javascript
import { createClient } from 'redis';
this.redis = createClient(this.config.getConnectionOptions());
await this.redis.connect();
// operations
await this.redis.quit();
```

### 3. JSON Operations

**Java:**
```java
jedisPooled.jsonSet(account.getRedisKey(), Path2.of("$"), account.toJson());
Object jsonObj = jedisPooled.jsonGet(account.getRedisKey(), Path2.of("$"));
```

**Node.js:**
```javascript
await this.redis.json.set(account.getRedisKey(), '$', account);
const json = await this.redis.json.get(account.getRedisKey(), { path: '$' });
```

### 4. Search Operations

**Java:**
```java
SearchResult result = jedis.ftSearch(
    "idx:accountStr", 
    query,
    FTSearchParams.searchParams().returnFields(returnFields)
);
```

**Node.js:**
```javascript
const result = await this.redis.ft.search('idx:accountStr', query, {
    RETURN: returnFields
});
```

### 5. Search Index Creation

**Java:**
```java
String result = jedis.ftCreate(INDEX_NAME,
    FTCreateParams.createParams()
        .on(IndexDataType.JSON)
        .addPrefix(KEY_PREFIX),
    schema
);
```

**Node.js:**
```javascript
await redis.ft.create(INDEX_NAME, {
    '$.consumerId': { type: 'TEXT', AS: 'consumerId' },
    '$.accountNumber': { type: 'TEXT', AS: 'accountNumber' },
    // ... more fields
}, {
    ON: 'JSON',
    PREFIX: KEY_PREFIX
});
```

### 6. Error Handling

**Java:**
```java
try {
    // operations
} catch (JedisDataException e) {
    if (e.getMessage().contains("Unknown index name")) {
        // handle
    }
}
```

**Node.js:**
```javascript
try {
    // operations
} catch (error) {
    if (error.message && error.message.includes('Unknown index name')) {
        // handle
    }
}
```

### 7. Testing

**Java (JUnit):**
```java
@Test
void shouldReturnGreeting() {
    App app = new App();
    assertEquals("Hello World!", app.getGreeting());
}
```

**Node.js (Built-in Test Runner):**
```javascript
import { test } from 'node:test';
import assert from 'node:assert';

test('should return greeting message', () => {
    const app = new App();
    assert.strictEqual(app.getGreeting(), 'Hello World!');
});
```

## Key Advantages of Node.js Version

### 1. **Simpler Dependency Management**
- No complex build tools (Gradle)
- Direct npm package management
- Faster installation and updates

### 2. **Modern JavaScript Features**
- ES Modules with clean import/export
- Async/await for cleaner asynchronous code
- Native JSON handling without serialization libraries

### 3. **Environment-based Configuration**
- Industry-standard `.env` files
- No need for properties file parsing
- Better integration with deployment tools

### 4. **Built-in Testing**
- No external testing framework needed
- Node.js native test runner
- Simpler test setup and execution

### 5. **Redis Client Advantages**
- Native JSON support without complex object handling
- Cleaner API with promise-based operations
- Automatic connection management

### 6. **Development Experience**
- Hot reload with `--watch` flag
- No compilation step needed
- Faster development cycle

## Performance Considerations

### Memory Usage
- **Java**: Higher memory overhead due to JVM
- **Node.js**: Lower memory footprint for I/O intensive operations

### Startup Time
- **Java**: Slower startup due to JVM initialization
- **Node.js**: Faster startup time

### Concurrency
- **Java**: Thread-based concurrency with connection pooling
- **Node.js**: Event-driven, single-threaded with event loop

## Migration Benefits

1. **Reduced Complexity**: Eliminated complex Java build configuration
2. **Modern Syntax**: ES6+ features and cleaner async handling
3. **Better Redis Integration**: Native JSON and search support
4. **Simplified Testing**: Built-in test runner
5. **Environment Flexibility**: Standard .env configuration
6. **Faster Development**: No compilation, hot reload support

## Functional Equivalence

Both versions provide identical functionality:
- ✅ Redis connection with authentication
- ✅ Search index creation and management
- ✅ JSON document storage and retrieval
- ✅ Full-text search with field-specific returns
- ✅ Comprehensive error handling
- ✅ Unit testing coverage
- ✅ Configuration management
- ✅ Same search query patterns and results
