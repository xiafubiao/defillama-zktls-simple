/**
 * Step 2: Fetch DeFiLlama yield data via ZK-TLS
 * 
 * This shows how to get the SAME data with cryptographic proof!
 */

import { PrimusNetwork } from '@primuslabs/network-core-sdk';
import { ethers } from 'ethers';
import dotenv from 'dotenv';

dotenv.config();

async function fetchWithZKTLS() {
  console.log('\n🔐 Step 2: Fetching data via ZK-TLS (with cryptographic proof)');
  console.log('='.repeat(60));
  
  // Configuration
  const PRIVATE_KEY = process.env.PRIVATE_KEY;
  const WALLET_ADDRESS = process.env.WALLET_ADDRESS || '0x8F0D4188307496926d785fB00E08Ed772f3be890';
  const CHAIN_ID = parseInt(process.env.CHAIN_ID || '84532'); // Base Sepolia
  const RPC_URL = process.env.RPC_URL || 'https://sepolia.base.org';
  
  console.log('\n⚙️  Configuration:');
  console.log(`   Network: Base Sepolia (Chain ID: ${CHAIN_ID})`);
  console.log(`   RPC: ${RPC_URL}`);
  console.log(`   Wallet: ${WALLET_ADDRESS.slice(0, 10)}...${WALLET_ADDRESS.slice(-8)}`);
  
  // Check if private key is configured
  if (!PRIVATE_KEY || PRIVATE_KEY === 'your_private_key_here') {
    console.log('\n⚠️  PRIVATE_KEY not configured!');
    console.log('   To run ZK-TLS proof generation:');
    console.log('   1. Copy .env.example to .env');
    console.log('   2. Add your private key to .env');
    console.log('\n   For demo purposes, we\'ll show the expected flow...\n');
    
    showDemoFlow();
    return;
  }
  
  try {
    // Step 1: Initialize Primus Network
    console.log('\n📝 Step 2.1: Initializing Primus Network...');
    const provider = new ethers.providers.JsonRpcProvider(RPC_URL);
    const wallet = new ethers.Wallet(PRIVATE_KEY, provider);
    const primusNetwork = new PrimusNetwork();
    
    const initResult = await primusNetwork.init(wallet, CHAIN_ID);
    console.log('✅ Primus Network initialized');
    console.log(`   Wallet: ${wallet.address}`);
    
    // Step 2: Define the API request to prove
    console.log('\n📝 Step 2.2: Defining API request to prove...');
    const requests = [
      {
        url: 'https://yields.llama.fi/pools',
        method: 'GET',
        header: {},
        body: '',
      }
    ];
    
    // Define what data to extract and prove
    const responseResolves = [
      [
        {
          keyName: 'usdc_pools',
          parseType: 'json',
          parsePath: '$.data[?(@.symbol=~"USDC")]', // Filter USDC pools
        }
      ]
    ];
    
    console.log('✅ Request defined:');
    console.log(`   URL: ${requests[0].url}`);
    console.log(`   Method: ${requests[0].method}`);
    console.log(`   Extract: USDC pools from response`);
    
    // Step 3: Submit task
    console.log('\n📝 Step 2.3: Submitting task...');
    const submitTaskParams = { address: wallet.address };
    const submitTaskResult = await primusNetwork.submitTask(submitTaskParams);
    console.log('✅ Task submitted');
    console.log(`   Task ID: ${submitTaskResult.taskId}`);
    
    // Step 4: Create attestation (ZK proof)
    console.log('\n📝 Step 2.4: Creating ZK-TLS attestation...');
    const attestParams = {
      ...submitTaskParams,
      ...submitTaskResult,
      requests,
      responseResolves,
    };
    
    const attestResult = await primusNetwork.attest(attestParams);
    console.log('✅ Attestation created!');
    console.log(`   Task ID: ${attestResult[0].taskId}`);
    console.log(`   Report TX: ${attestResult[0].reportTxHash}`);
    
    // Step 5: Verify and poll for result
    console.log('\n📝 Step 2.5: Verifying proof (this may take 1-2 minutes)...');
    const verifyParams = {
      taskId: attestResult[0].taskId,
      reportTxHash: attestResult[0].reportTxHash,
    };
    
    const taskResult = await primusNetwork.verifyAndPollTaskResult(verifyParams);
    console.log('✅ Proof verified on-chain!');
    console.log(`   Status: ${taskResult.status}`);
    
    // Step 6: Display the attestation
    console.log('\n' + '='.repeat(60));
    console.log('🎉 ATTESTATION GENERATED SUCCESSFULLY!');
    console.log('='.repeat(60));
    console.log('\n📋 Attestation Details:');
    console.log(`   Task ID:     ${attestResult[0].taskId}`);
    console.log(`   Report TX:   ${attestResult[0].reportTxHash}`);
    console.log(`   Timestamp:   ${new Date().toISOString()}`);
    console.log(`   Network:     Base Sepolia`);
    console.log(`   Data Source: https://yields.llama.fi/pools`);
    console.log('\n🔗 View on BaseScan:');
    console.log(`   https://sepolia.basescan.org/tx/${attestResult[0].reportTxHash}`);
    console.log('\n✅ This attestation cryptographically proves that:');
    console.log('   1. The data came from yields.llama.fi');
    console.log('   2. The data was not tampered with');
    console.log('   3. The data is verifiable on-chain\n');
    
    return {
      taskId: attestResult[0].taskId,
      reportTxHash: attestResult[0].reportTxHash,
      status: taskResult.status,
      timestamp: new Date().toISOString(),
    };
    
  } catch (error) {
    console.error('\n❌ Error creating ZK-TLS proof:', error.message);
    console.error('   Make sure you have:');
    console.error('   1. Valid PRIVATE_KEY in .env');
    console.error('   2. Sufficient ETH for gas fees');
    console.error('   3. Network connectivity\n');
    throw error;
  }
}

function showDemoFlow() {
  console.log('📋 Expected Flow (when configured):\n');
  console.log('1. Initialize Primus Network with wallet');
  console.log('2. Define API request (https://yields.llama.fi/pools)');
  console.log('3. Submit task to Primus Network');
  console.log('4. Create ZK-TLS attestation');
  console.log('5. Verify proof on-chain');
  console.log('6. Get attestation with Task ID and TX hash\n');
  
  console.log('📋 Attestation Output (example):');
  console.log('='.repeat(60));
  console.log('Task ID:   0x1234567890abcdef...');
  console.log('Report TX: 0xabcdef1234567890...');
  console.log('Status:    VERIFIED');
  console.log('Network:   Base Sepolia');
  console.log('='.repeat(60));
  console.log('\nThis proves the DeFiLlama data is authentic! 🎉\n');
}

// Run if executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  fetchWithZKTLS();
}

export default fetchWithZKTLS;
