# DeFiLlama ZK-TLS Simple Demo 🔐

A simple demo showing how to fetch DeFiLlama yield data with ZK-TLS cryptographic proofs.

## What This Does

This demo compares **two ways** to fetch yield data:

### Method 1: Regular HTTPS API
```
User → HTTPS Request → DeFiLlama API → Response
                          ↓
                    No proof of authenticity
```

### Method 2: ZK-TLS (Zero-Knowledge TLS)
```
User → Primus Network → DeFiLlama API → Response + ZK Proof
                             ↓
                       Cryptographic attestation
                             ↓
                       Verifiable on-chain
```

## Quick Start

### 1. Install Dependencies

```bash
cd defillama-zktls-simple
npm install
```

### 2. Run Step 1: Regular API

```bash
npm run step1
```

**Output:**
```
📡 Step 1: Fetching data from DeFiLlama API (HTTPS)
============================================================

✅ Successfully fetched data!

📊 Top USDC Yield Pools:

1. Maple               | Ethereum     | APY: 4.52%    | TVL: $3.02B
2. Aave v3             | Ethereum     | APY: 1.54%    | TVL: $2.07B
3. Maple               | Ethereum     | APY: 4.16%    | TVL: $1.39B
...

⚠️  Note: This data is fetched via regular HTTPS.
   There is NO cryptographic proof that this data is authentic.
```

### 3. Run Step 2: ZK-TLS with Proof

First, configure your private key:

```bash
cp .env.example .env
# Edit .env and add your PRIVATE_KEY
```

Then run:

```bash
npm run step2
```

**Output:**
```
🔐 Step 2: Fetching data via ZK-TLS (with cryptographic proof)
============================================================

⚙️  Configuration:
   Network: Base Sepolia (Chain ID: 84532)
   RPC: https://sepolia.base.org
   Wallet: 0x8F0D4188...f3be890

📝 Step 2.1: Initializing Primus Network...
✅ Primus Network initialized

📝 Step 2.2: Defining API request to prove...
✅ Request defined:
   URL: https://yields.llama.fi/pools
   Extract: USDC pools from response

📝 Step 2.3: Submitting task...
✅ Task submitted

📝 Step 2.4: Creating ZK-TLS attestation...
✅ Attestation created!
   Task ID: 0x...
   Report TX: 0x...

📝 Step 2.5: Verifying proof (this may take 1-2 minutes)...
✅ Proof verified on-chain!

============================================================
🎉 ATTESTATION GENERATED SUCCESSFULLY!
============================================================

📋 Attestation Details:
   Task ID:     0x1234567890abcdef...
   Report TX:   0xabcdef1234567890...
   Timestamp:   2026-03-09T13:00:00.000Z
   Network:     Base Sepolia
   Data Source: https://yields.llama.fi/pools

🔗 View on BaseScan:
   https://sepolia.basescan.org/tx/0x...

✅ This attestation cryptographically proves that:
   1. The data came from yields.llama.fi
   2. The data was not tampered with
   3. The data is verifiable on-chain
```

### 4. Run Full Demo (Both Steps)

```bash
npm start
```

This runs both steps and shows a comparison table.

## How It Works

### Regular API (Step 1)

1. Send HTTPS GET request to `https://yields.llama.fi/pools`
2. Receive JSON response
3. Filter and display USDC pools
4. **No proof** - data could be tampered with

### ZK-TLS API (Step 2)

1. Initialize Primus Network with wallet
2. Define the API request to prove
3. Submit task to Primus Network
4. Primus Network makes the HTTPS request
5. Generate ZK proof of the TLS connection
6. Extract specified data fields
7. Submit proof to Base chain
8. Verify proof on-chain
9. Return attestation with Task ID and TX hash

## Comparison

| Feature | Regular API | ZK-TLS |
|---------|-------------|--------|
| Data Source | DeFiLlama | DeFiLlama |
| Speed | ~1 second | ~60 seconds |
| Cost | Free | Gas fees |
| Cryptographic Proof | ❌ No | ✅ Yes |
| On-chain Verifiable | ❌ No | ✅ Yes |
| Tamper-proof | ❌ No | ✅ Yes |
| Best For | Display only | Audits, proofs |

## Use Cases

### Regular API
- Displaying yield data on a website
- Quick data analysis
- Prototyping

### ZK-TLS
- Auditing DeFi protocols
- Proving reserve amounts
- Verifying oracle data
- Compliance reporting
- On-chain verification

## Requirements

- Node.js >= 18
- npm
- Base Sepolia ETH (for gas fees)
- Primus Network account

## Configuration

Edit `.env`:

```env
PRIVATE_KEY=your_private_key_here
WALLET_ADDRESS=0x...
CHAIN_ID=84532  # Base Sepolia
RPC_URL=https://sepolia.base.org
```

## Resources

- [Primus Network Docs](https://docs.primuslabs.io/)
- [DeFiLlama API](https://defillama.com/docs/api)
- [Base Sepolia Faucet](https://faucet.base.org/)
- [Base Sepolia Explorer](https://sepolia.basescan.org/)

## License

MIT
