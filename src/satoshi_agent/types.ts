/**
 * SatoshisEye AI Trading Agent - Type Definitions
 * For ICP Chain Fusion and Multi-Bounty Submission
 */

// ============================================
// API Response Types (from SatoshisEye backend)
// ============================================

export interface RestakingOpportunity {
    from_protocol: string;
    to_protocol: string;
    from_name: string;
    to_name: string;
    from_apy: number;
    to_apy: number;
    apy_differential: number;
    amount_btc: number;
    gas_fees: number;
    annual_profit: number;
    net_profit: number;
    roi_percent: number;
    timestamp: string;
}

export interface OpportunitiesResponse {
    opportunities: RestakingOpportunity[];
    top_opportunities: RestakingOpportunity[];
    metrics: {
        total_opportunities: number;
        best_roi: number;
        avg_roi: number;
        total_potential_profit: number;
        protocols_monitored: number;
    };
}

export interface RiskAnalysis {
    chain: string;
    risk_level: 'SAFE' | 'MODERATE' | 'CRITICAL';
    smart_money_btc: number;
    total_staked_btc: number;
    provider_count: number;
}

export interface AIDecision {
    action: 'ROTATE' | 'HOLD' | 'WAIT';
    from_protocol: string | null;
    to_protocol: string | null;
    amount_btc: number;
    confidence: number;
    reasoning: string;
    timestamp: string;
}

// ============================================
// ICP Chain Fusion Types
// ============================================

export interface ECDSAPublicKeyResult {
    public_key: Uint8Array;
    chain_code: Uint8Array;
}

export interface SignWithECDSAResult {
    signature: Uint8Array;
}

export interface BTCAddress {
    address: string;
    derivation_path: string;
    public_key_hex: string;
}

// ============================================
// Audit Log Types (for Bounty #1147)
// ============================================

export interface AuditLogEntry {
    id: string;
    timestamp: string;
    action_type: 'AI_DECISION' | 'TRADE_EXECUTED' | 'SIGNATURE_REQUESTED' | 'ACCESS_GRANTED' | 'ACCESS_DENIED';
    details: string;
    wallet_address: string | null;
    signature_hash: string | null;
    success: boolean;
}

// ============================================
// Access Control Types (for Bounty #1147)
// ============================================

export interface AccessRule {
    wallet_address: string;
    max_trade_amount_btc: number;
    allowed_protocols: string[];
    requires_multi_sig: boolean;
    created_at: string;
}

export interface TradingConfig {
    max_single_trade_btc: number;
    min_roi_threshold: number;
    auto_execute_enabled: boolean;
    require_ai_approval: boolean;
    allowed_protocols: string[];
}
