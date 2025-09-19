import { test, describe } from 'node:test';
import assert from 'node:assert';
import App from '../src/app.js';

describe('App', () => {
    test('should return greeting message', () => {
        const app = new App();
        const greeting = app.getGreeting();
        assert.strictEqual(greeting, 'Hello World!');
    });

    test('should create app instance', () => {
        const app = new App();
        assert.ok(app instanceof App);
        assert.ok(app.config);
    });
});
