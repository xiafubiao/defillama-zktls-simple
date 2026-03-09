/**
 * Step 1: Fetch DeFiLlama yield data via regular HTTPS API
 * 
 * This shows how we normally get data - no cryptographic proof.
 */

import dotenv from 'dotenv';
dotenv.config();

async function fetchDeFiLlamaData() {
  console.log('\n📡 Step 1: Fetching data from DeFiLlama API (HTTPS)');
  console.log('='.repeat(60));
  
  try {
    // Fetch data from DeFiLlama
    const response = await fetch('https://yields.llama.fi/pools');
    const data = await response.json();
    
    // Filter for USDC pools with good TVL
    const usdcPools = data.data
      .filter(pool => 
        pool.symbol?.includes('USDC') && 
        pool.tvlUsd > 100_000_000 && // TVL > $100M
        pool.apy > 0
      )
      .slice(0, 5); // Top 5 pools
    
    console.log('\n✅ Successfully fetched data!\n');
    console.log('📊 Top USDC Yield Pools:\n');
    
    usdcPools.forEach((pool, index) => {
      const apyStr = `${pool.apy.toFixed(2)}%`.padEnd(8);
      const tvlStr = `$${(pool.tvlUsd / 1e9).toFixed(2)}B`;
      console.log(`${index + 1}. ${pool.project.padEnd(20)} | ${pool.chain.padEnd(12)} | APY: ${apyStr} | TVL: ${tvlStr}`);
    });
    
    console.log('\n⚠️  Note: This data is fetched via regular HTTPS.');
    console.log('   There is NO cryptographic proof that this data is authentic.');
    console.log('   The server could have tampered with the APY values!\n');
    
    return usdcPools;
    
  } catch (error) {
    console.error('❌ Error fetching data:', error.message);
    throw error;
  }
}

// Run if executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  fetchDeFiLlamaData();
}

export default fetchDeFiLlamaData;
