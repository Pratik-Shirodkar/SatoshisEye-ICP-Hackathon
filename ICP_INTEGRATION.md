# SatoshisEye ICP Integration

> AI-Powered Bitcoin Restaking Agent on Internet Computer

## Multi-Bounty Submission

This integration targets **three ICP bounties** from the Zo House Hackathon:

| Bounty | Name | Prize | Status |
|--------|------|-------|--------|
| #1148 | AI Agents for Trading & Web3 Automation | 500 USDC | ✅ Implemented |
| #1146 | Build an Onchain AI Agent on ICP | 500 USDC | ✅ Implemented |
| #1147 | Secure Multi-Chain AI Agents with ICP | 500 USDC | ✅ Implemented |

**Total Potential Prize: 1,500 USDC**

---

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    ICP Canister Layer                       │
│         satoshi_agent (TypeScript/Azle)                     │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐         │
│  │   Trading   │  │   Chain     │  │   Audit     │         │
│  │   Agent     │  │   Fusion    │  │   Logger    │         │
│  └──────┬──────┘  └──────┬──────┘  └─────────────┘         │
└─────────┼────────────────┼──────────────────────────────────┘
          │                │
          │ HTTPS Outcalls │ Threshold ECDSA
          ▼                ▼
┌─────────────────┐  ┌─────────────────┐
│  SatoshisEye    │  │   Bitcoin       │
│  Backend API    │  │   Network       │
└─────────────────┘  └─────────────────┘
```

---

## Quick Start

### Prerequisites

1. **DFINITY SDK (dfx)**
   ```bash
   sh -ci "$(curl -fsSL https://internetcomputer.org/install.sh)"
   ```

2. **Node.js 18+**

### Local Development

```bash
cd icp

# Install dependencies
npm install

# Start local replica
dfx start --background

# Deploy canister
dfx deploy

# Test the canister
dfx canister call satoshi_agent info
```

### Example Calls

```bash
# Get canister info
dfx canister call satoshi_agent info

# Get AI trading decision
dfx canister call satoshi_agent getAIDecision '(null, 1.0)'

# Get BTC address (Chain Fusion)
dfx canister call satoshi_agent getBTCAddress

# Get restaking opportunities
dfx canister call satoshi_agent getTopOpportunities

# Query AI analyst
dfx canister call satoshi_agent askAI '("What is the risk level of Babylon?")'

# Get audit log
dfx canister call satoshi_agent getAuditLog '(10)'
```

---

## Bounty Requirements Mapping

### Bounty #1148: AI Agents for Trading & Web3 Automation

| Requirement | Implementation |
|-------------|----------------|
| AI-powered trading agent | `trading_agent.ts` - Full decision engine |
| Real AI decision-making logic | Uses AWS Bedrock via SatoshisEye API |
| Chain Fusion for cross-chain | `chain_fusion.ts` - BTC signing |
| DCA/rebalancing capabilities | Arbitrage bot rotation logic |

**Key Endpoint:** `getAIDecision`

### Bounty #1146: Build an Onchain AI Agent on ICP

| Requirement | Implementation |
|-------------|----------------|
| On-chain AI agent | ICP canister with AI logic |
| ElizaOS/LangChain style | REST API integration pattern |
| Chain Fusion feature | Threshold ECDSA for BTC |
| HTTPS Outcalls | External API calls to SatoshisEye |

**Key Endpoint:** `askAI`, `getOpportunities`

### Bounty #1147: Secure Multi-Chain AI Agents with ICP

| Requirement | Implementation |
|-------------|----------------|
| Access control rules | `AccessRule` with wallet limits |
| Threshold cryptography | `sign_with_ecdsa` integration |
| Autonomous trade execution | AI decision + signed tx creation |
| Auditable framework | `getAuditLog` with full history |

**Key Endpoint:** `setAccessRule`, `createSignedRestakingTx`, `getAuditLog`

---

## API Reference

### Query Methods

| Method | Parameters | Returns | Description |
|--------|------------|---------|-------------|
| `info` | - | CanisterInfo | Canister metadata |
| `getTradingConfig` | - | TradingConfig | Current trading settings |
| `getAccessRule` | wallet_address | AccessRule? | Wallet access rules |
| `getAuditLog` | limit | AuditLogEntry[] | Recent audit entries |
| `health` | - | HealthStatus | Health check |

### Update Methods

| Method | Parameters | Returns | Description |
|--------|------------|---------|-------------|
| `getOpportunities` | - | Opportunity[] | Fetch from SatoshisEye |
| `getTopOpportunities` | - | Opportunity[] | Top 5 opportunities |
| `getAIDecision` | wallet?, amount | AIDecision | AI trading decision |
| `askAI` | question | text | Query AI analyst |
| `getBTCAddress` | - | BTCAddress | Chain Fusion BTC address |
| `createSignedRestakingTx` | from, to, amt, addr | SignedTx | Sign with threshold ECDSA |
| `setTradingConfig` | config | TradingConfig | Update trading config |
| `setAccessRule` | rule | bool | Set wallet access rule |

---

## Chain Fusion Details

### Threshold ECDSA

The canister uses ICP's threshold ECDSA to:
1. Generate Bitcoin-compatible public keys
2. Sign transactions without exposing private keys
3. Support multiple derivation paths for different purposes

```typescript
// Derivation paths
TRADING: ['satoshi_eye', 'trading']
RESTAKING: ['satoshi_eye', 'restaking']
COLD_STORAGE: ['satoshi_eye', 'cold']
```

### Security Model

- Private key **never exists in one place**
- Distributed across subnet nodes
- Requires consensus to produce signature
- Fully auditable signing operations

---

## Configuration

### Trading Config

```typescript
{
  max_single_trade_btc: 10.0,    // Max BTC per trade
  min_roi_threshold: 0.5,        // Min 0.5% ROI required
  auto_execute_enabled: false,   // Manual approval required
  require_ai_approval: true,     // AI must approve trades
  allowed_protocols: ['babylon', 'lombard', 'solv', 'pstake', 'bedrock']
}
```

### Access Rules (per wallet)

```typescript
{
  wallet_address: "0x...",
  max_trade_amount_btc: 5.0,
  allowed_protocols: ['babylon', 'lombard'],
  requires_multi_sig: false
}
```

---

## Deployment

### Local Testnet

```bash
dfx start --background
dfx deploy
```

### ICP Mainnet

```bash
# Update key_id in chain_fusion.ts to 'key_1'
# Update API URL in trading_agent.ts to production

dfx deploy --network ic
```

---

## Project Structure

```
icp/
├── dfx.json                         # DFX configuration
├── package.json                     # Dependencies
├── tsconfig.json                    # TypeScript config
└── src/
    └── satoshi_agent/
        ├── index.ts                 # Canister entry point
        ├── trading_agent.ts         # AI trading logic
        ├── chain_fusion.ts          # Threshold ECDSA
        ├── types.ts                 # Type definitions
        └── satoshi_agent.did        # Candid interface
```

---

## License

MIT License - SatoshisEye Team
