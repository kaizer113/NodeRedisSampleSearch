/**
 * Account data model with JSON serialization
 * Represents account information stored in Redis
 */
class AccountData {
    constructor(
        consumerId,
        accountNumber,
        last4SSN,
        dateOfBirth,
        lastName,
        platform,
        delinquencyDate,
        solDate,
        type,
        consumerState,
        consumerZip,
        accountType,
        recoveryFlag,
        isEngageAccount
    ) {
        this.consumerId = consumerId;
        this.accountNumber = accountNumber;
        this.last4SSN = last4SSN;
        this.dateOfBirth = dateOfBirth;
        this.lastName = lastName;
        this.platform = platform;
        this.delinquencyDate = delinquencyDate;
        this.solDate = solDate;
        this.type = type;
        this.consumerState = consumerState;
        this.consumerZip = consumerZip;
        this.accountType = accountType;
        this.recoveryFlag = recoveryFlag;
        this.isEngageAccount = isEngageAccount;
    }

    /**
     * Generate Redis key for this account
     * @returns {string} Redis key
     */
    getRedisKey() {
        return `ssc-dev:accountNumber:${this.accountNumber}`;
    }

    /**
     * Convert to JSON string
     * @returns {string} JSON representation
     */
    toJson() {
        return JSON.stringify(this);
    }

    /**
     * Create AccountData from JSON string
     * @param {string} json JSON string
     * @returns {AccountData} AccountData instance
     */
    static fromJson(json) {
        if (!json) return null;
        
        try {
            const data = JSON.parse(json);
            
            // Handle the case where JSON is wrapped in a "map" object from Redis JSON operations
            const actualData = data.map || data;
            
            return new AccountData(
                actualData.consumerId,
                actualData.accountNumber,
                actualData.last4SSN,
                actualData.dateOfBirth,
                actualData.lastName,
                actualData.platform,
                actualData.delinquencyDate,
                actualData.solDate,
                actualData.type,
                actualData.consumerState,
                actualData.consumerZip,
                actualData.accountType,
                actualData.recoveryFlag,
                actualData.isEngageAccount
            );
        } catch (error) {
            console.error('Error parsing JSON:', error);
            return null;
        }
    }

    /**
     * Create AccountData from object
     * @param {object} obj Plain object
     * @returns {AccountData} AccountData instance
     */
    static fromObject(obj) {
        if (!obj) return null;
        
        return new AccountData(
            obj.consumerId,
            obj.accountNumber,
            obj.last4SSN,
            obj.dateOfBirth,
            obj.lastName,
            obj.platform,
            obj.delinquencyDate,
            obj.solDate,
            obj.type,
            obj.consumerState,
            obj.consumerZip,
            obj.accountType,
            obj.recoveryFlag,
            obj.isEngageAccount
        );
    }

    /**
     * String representation for display
     * @returns {string} String representation
     */
    toString() {
        return `AccountData{consumerId='${this.consumerId}', accountNumber='${this.accountNumber}', lastName='${this.lastName}', platform='${this.platform}', type='${this.type}', consumerState='${this.consumerState}'}`;
    }
}

export default AccountData;
