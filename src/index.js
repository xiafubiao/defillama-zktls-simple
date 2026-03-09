/**
 * DeFiLlama ZK-TLS Demo
 * 
 * This demo shows the difference between:
 * 1. Regular HTTPS API calls (no proof)
 * 2. ZK-TLS API calls (with cryptographic proof)
 */

import fetchDeFiLlamaData from './step1-api.js';
import fetchWithZKTLS from './step2-zktls.js';

async function main() {
  console.log('\n' + '═'.repeat(60));
  console.log('🔐 DeFiLlama ZK-TLS Demo');
  console.log('   From Regular API → ZK-TLS with Attestation');
  console.log('═'.repeat(60));
  
  console.log('\nThis demo shows two ways to fetch yield data:\n');
  console.log('📡 Method 1: Regular HTTPS API');
  console.log('   - Fast and simple');
  console.log('   - NO cryptographic proof');
  console.log('   - Data could be tampered with\n');
  
  console.log('🔐 Method 2: ZK-TLS (Zero-Knowledge TLS)');
  console.log('   - Same data, but with proof');
  console.log('   - Cryptographically verifiable');
  console.log('   - Data authenticity guaranteed\n');
  
  console.log('Let\'s compare both methods...\n');
  console.log('═'.repeat(60));
  
  // Step 1: Regular API
  console.log('\n📡 Running Step 1: Regular API Call...\n');
  await fetchDeFiLlamaData();
  
  // Step 2: ZK-TLS
  console.log('\n\n');
  console.log('═'.repeat(60));
  console.log('🔐 Now running Step 2: ZK-TLS with Proof...\n');
  await fetchWithZKTLS();
  
  // Summary
  console.log('\n');
  console.log('═'.repeat(60));
  console.log('📊 Comparison Summary');
  console.log('═'.repeat(60));
  console.log('\n┌─────────────────────┬──────────────────┬──────────────────┐');
  console.log('│ Feature             │ Regular API      │ ZK-TLS           │');
  console.log('├─────────────────────┼──────────────────┼──────────────────┤');
  console.log('│ Data Source         │ DeFiLlama        │ DeFiLlama        │');
  console.log('│ Speed               │ Fast (~1s)       │ Slow (~60s)      │');
  console.log('│ Cost                │ Free             │ Gas fees         │');
  console.log('│ Cryptographic Proof │ ❌ No            │ ✅ Yes           │');
  console.log('│ On-chain Verifiable │ ❌ No            │ ✅ Yes           │');
  console.log('│ Tamper-proof        │ ❌ No            │ ✅ Yes           │');
  console.log('│ Use Case            │ Display only     │ Audits, proofs   │');
  console.log('└─────────────────────┴──────────────────┴──────────────────┘');
  
  console.log('\n💡 Key Takeaway:');
  console.log('   - Use Regular API for fast, cheap data display');
  console.log('   - Use ZK-TLS when you need cryptographic proof\n');
  
  console.log('═'.repeat(60));
  console.log('✅ Demo Complete!\n');
}

// Run
main().catch(console.error);
