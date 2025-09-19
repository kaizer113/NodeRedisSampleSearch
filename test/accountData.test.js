import { test, describe } from 'node:test';
import assert from 'node:assert';
import AccountData from '../src/accountData.js';

describe('AccountData', () => {
    const sampleData = {
        consumerId: 'CONS001',
        accountNumber: 'ACC123456',
        last4SSN: '1234',
        dateOfBirth: '1990-01-15',
        lastName: 'Smith',
        platform: 'WEB',
        delinquencyDate: '2023-06-01',
        solDate: '2023-07-01',
        type: 'CREDIT',
        consumerState: 'CA',
        consumerZip: '90210',
        accountType: 'PERSONAL',
        recoveryFlag: 'Y',
        isEngageAccount: 'N'
    };

    test('should create AccountData instance', () => {
        const account = new AccountData(
            sampleData.consumerId,
            sampleData.accountNumber,
            sampleData.last4SSN,
            sampleData.dateOfBirth,
            sampleData.lastName,
            sampleData.platform,
            sampleData.delinquencyDate,
            sampleData.solDate,
            sampleData.type,
            sampleData.consumerState,
            sampleData.consumerZip,
            sampleData.accountType,
            sampleData.recoveryFlag,
            sampleData.isEngageAccount
        );

        assert.strictEqual(account.consumerId, sampleData.consumerId);
        assert.strictEqual(account.accountNumber, sampleData.accountNumber);
        assert.strictEqual(account.lastName, sampleData.lastName);
    });

    test('should generate correct Redis key', () => {
        const account = new AccountData(
            sampleData.consumerId,
            sampleData.accountNumber,
            sampleData.last4SSN,
            sampleData.dateOfBirth,
            sampleData.lastName,
            sampleData.platform,
            sampleData.delinquencyDate,
            sampleData.solDate,
            sampleData.type,
            sampleData.consumerState,
            sampleData.consumerZip,
            sampleData.accountType,
            sampleData.recoveryFlag,
            sampleData.isEngageAccount
        );

        const expectedKey = 'ssc-dev:accountNumber:ACC123456';
        assert.strictEqual(account.getRedisKey(), expectedKey);
    });

    test('should serialize to JSON and deserialize back', () => {
        const account = new AccountData(
            sampleData.consumerId,
            sampleData.accountNumber,
            sampleData.last4SSN,
            sampleData.dateOfBirth,
            sampleData.lastName,
            sampleData.platform,
            sampleData.delinquencyDate,
            sampleData.solDate,
            sampleData.type,
            sampleData.consumerState,
            sampleData.consumerZip,
            sampleData.accountType,
            sampleData.recoveryFlag,
            sampleData.isEngageAccount
        );

        const json = account.toJson();
        const deserialized = AccountData.fromJson(json);

        assert.strictEqual(deserialized.consumerId, account.consumerId);
        assert.strictEqual(deserialized.accountNumber, account.accountNumber);
        assert.strictEqual(deserialized.lastName, account.lastName);
    });

    test('should create from object', () => {
        const account = AccountData.fromObject(sampleData);
        
        assert.strictEqual(account.consumerId, sampleData.consumerId);
        assert.strictEqual(account.accountNumber, sampleData.accountNumber);
        assert.strictEqual(account.lastName, sampleData.lastName);
    });

    test('should handle null input gracefully', () => {
        assert.strictEqual(AccountData.fromJson(null), null);
        assert.strictEqual(AccountData.fromObject(null), null);
    });
});
