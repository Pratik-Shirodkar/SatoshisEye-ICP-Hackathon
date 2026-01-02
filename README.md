# 🔍 SatoshisEye ICP - AI Bitcoin Trading Agent

> Multi-Bounty Submission for Zo House Hackathon

## 🎯 Target Bounties

| Bounty | Name | Prize | Status |
|--------|------|-------|--------|
| #1148 | AI Agents for Trading & Web3 Automation | 500 USDC | ✅ |
| #1146 | Build an Onchain AI Agent on ICP | 500 USDC | ✅ |
| #1147 | Secure Multi-Chain AI Agents with ICP | 500 USDC | ✅ |

**Total Potential Prize: 1,500 USDC**

---

## 🚀 Quick Start

### Prerequisites
- [DFINITY SDK](https://internetcomputer.org/install.sh) (dfx)
- Node.js 18+

### Deploy Locally

```bash
# Start local replica
dfx start --background --clean

# Deploy canister
dfx deploy

# Test it
dfx canister call satoshi_agent info
dfx canister call satoshi_agent getAIDecision '(null, 1.0)'
dfx canister call satoshi_agent getOpportunities
dfx canister call satoshi_agent getBTCAddress
```

---

## 📋 Features

### AI Trading Agent (Bounty #1148)
- **Real-time AI decisions**: ROTATE, HOLD, or WAIT recommendations
- **Confidence scoring**: 0-100% based on market analysis
- **Profit optimization**: Detects yield differentials across protocols

### On-Chain AI Agent (Bounty #1146)  
- **Native Motoko canister**: No external dependencies
- **Chain Fusion ready**: BTC address generation demo
- **Audit logging**: Transparent decision tracking

### Secure Multi-Chain (Bounty #1147)
- **Access control**: Per-wallet trading limits
- **Threshold ECDSA**: Bitcoin-compatible signing (demo)
- **Full audit trail**: Every decision logged

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────┐
│              ICP Canister (Motoko)                      │
│                 satoshi_agent                           │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐     │
│  │ AI Trading  │  │   Chain     │  │   Audit     │     │
│  │   Agent     │  │   Fusion    │  │   Logger    │     │
│  └─────────────┘  └─────────────┘  └─────────────┘     │
└─────────────────────────────────────────────────────────┘
           │                 │
           │ HTTPS Outcalls  │ Threshold ECDSA
           ▼                 ▼
    ┌──────────────┐  ┌──────────────┐
    │  SatoshisEye │  │   Bitcoin    │
    │  Backend API │  │   Network    │
    └──────────────┘  └──────────────┘
```

---

## 📁 Project Structure

```
├── dfx.json                    # DFX configuration
├── src/
│   └── satoshi_agent/
│       └── main.mo            # Motoko canister
├── ICP_INTEGRATION.md          # Detailed documentation
└── README.md                   # This file
```

---

## 🔧 API Reference

| Method | Type | Description |
|--------|------|-------------|
| `info` | Query | Canister metadata |
| `health` | Query | Health check |
| `getAIDecision` | Update | AI trading recommendation |
| `getOpportunities` | Update | Restaking opportunities |
| `getBTCAddress` | Update | Chain Fusion BTC address |
| `getAuditLog` | Query | Audit trail entries |
| `setAccessRule` | Update | Set wallet trading limits |
| `setTradingConfig` | Update | Update trading parameters |

---

## 📊 Demo Output

```bash
$ dfx canister call satoshi_agent getAIDecision '(null, 1.0)'

(
  record {
    action = "ROTATE";
    from_protocol = opt "lombard";
    to_protocol = opt "solv";
    amount_btc = 1.0;
    confidence = 0.78;
    reasoning = "Detected profitable rotation: Lombard → Solv. APY: 8.5% → 12.3%. Expected ROI: 2.8%.";
  }
)
```

---

## 🔗 Links

- **Main SatoshisEye Project**: [GitHub](https://github.com/Pratik-Shirodkar/SatoshisEye)
- **Hackathon**: [Zo House Hackathon on DoraHacks](https://dorahacks.io/hackathon/zozozo)

---

## 📄 License

MIT License - SatoshisEye Team
