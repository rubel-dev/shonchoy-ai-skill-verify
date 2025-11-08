// Mock blockchain service for hackathon - replace with real Hedera Hashgraph later
class BlockchainService {
  constructor() {
    this.transactions = new Map();
  }

  async issueBadge(badgeData) {
    try {
      // Simulate blockchain transaction
      const txHash = '0x' + Math.random().toString(16).substr(2, 64);
      const timestamp = new Date().toISOString();
      
      const transaction = {
        txHash,
        badgeId: badgeData._id,
        userId: badgeData.user,
        skill: badgeData.name,
        level: badgeData.level,
        score: badgeData.score,
        timestamp,
        status: 'confirmed',
        verificationUrl: `https://hashscan.io/testnet/transaction/${txHash}`
      };
      
      this.transactions.set(txHash, transaction);
      
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      return {
        success: true,
        transaction: transaction
      };
    } catch (error) {
      console.error('Blockchain error:', error);
      return {
        success: false,
        error: 'Blockchain transaction failed'
      };
    }
  }

  async verifyTransaction(txHash) {
    // Simulate transaction verification
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const transaction = this.transactions.get(txHash);
    if (transaction) {
      return {
        success: true,
        verified: true,
        transaction
      };
    }
    
    return {
      success: false,
      verified: false,
      error: 'Transaction not found'
    };
  }
}

export default new BlockchainService();