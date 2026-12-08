/**
 * ORYN Asset Configuration & Mapping
 * Defines Case A (NVIDIA listed equity vs. tokenized stock) and Case B (Gold spot vs. gold-backed token).
 */

export interface AssetInstrument {
  id: string;
  name: string;
  symbol: string;
  type: 'underlying_equity' | 'tokenized_equity' | 'commodity_reference' | 'tokenized_commodity';
  coingeckoId: string;
  quoteCurrency: string;
  baseUnit: string;
  issuer?: string;
  network?: string;
  contractAddress?: string;
  marketVenue?: string;
}

export interface AssetCase {
  caseId: 'case_a_nvidia' | 'case_b_gold';
  title: string;
  description: string;
  underlyingReference: AssetInstrument;
  tokenizedInstrument: AssetInstrument;
}

export const ASSET_CASES: Record<'case_a_nvidia' | 'case_b_gold', AssetCase> = {
  case_a_nvidia: {
    caseId: 'case_a_nvidia',
    title: 'NVIDIA Tokenized Stock Case',
    description: 'Monitors NVIDIA Corporation listed common stock (NVDA) alongside a selected tokenized NVIDIA-stock representation.',
    underlyingReference: {
      id: 'nvda_equity',
      name: 'NVIDIA Corporation Common Stock',
      symbol: 'NVDA',
      type: 'underlying_equity',
      coingeckoId: 'nvidia-ondo-tokenized-stock', // Live CoinGecko ID
      quoteCurrency: 'USD',
      baseUnit: 'share',
      marketVenue: 'NASDAQ'
    },
    tokenizedInstrument: {
      id: 'nvda_tokenized',
      name: 'Tokenized NVIDIA Stock',
      symbol: 'dNVDA', // Example placeholder symbol
      type: 'tokenized_equity',
      coingeckoId: 'nvidia-dinari-tokenized-stock', // Live CoinGecko ID
      quoteCurrency: 'USD',
      baseUnit: 'token',
      issuer: 'Selected Token Issuer',
      network: 'Solana',
      contractAddress: 'TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA'
    }
  },
  case_b_gold: {
    caseId: 'case_b_gold',
    title: 'Gold-Backed Tokenised Asset Case',
    description: 'Monitors gold spot reference price against a selected gold-backed token with unit normalization (fine troy ounce vs gram).',
    underlyingReference: {
      id: 'gold_spot',
      name: 'Gold Spot Reference',
      symbol: 'XAU',
      type: 'commodity_reference',
      coingeckoId: 'pax-gold', // Live CoinGecko ID for troy oz gold
      quoteCurrency: 'USD',
      baseUnit: 'fine_troy_ounce', // 1 troy oz = 31.1034768 grams
      marketVenue: 'LBMA'
    },
    tokenizedInstrument: {
      id: 'gold_tokenized',
      name: 'Gold-Backed Token',
      symbol: 'aGOLD',
      type: 'tokenized_commodity',
      coingeckoId: 'kinesis-gold', // Live CoinGecko ID for 1-gram gold token
      quoteCurrency: 'USD',
      baseUnit: 'gram', // Requires normalization against troy ounce
      issuer: 'Gold Token Issuer',
      network: 'Solana',
      contractAddress: 'GoldTokenContractAddressPlaceholder'
    }
  }
};
