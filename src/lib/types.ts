export interface Brand {
  id: string;
  name: string;
  product: string;
  website: string;
  price_inr: number | null;
  pack_g: number | null;
  price_per_kg: number | null;
  serving_g: number | null;
  protein_g: number | null;
  protein_source: string;
  sweetener: string;
  flavors: string[];
  positioning: string;
  ingredient_count: number | null;
  full_ingredients: string[];
  top_ingredients: string[];
  certifications: string[];
  key_claims: string[];
  digestive_enzymes: boolean;
  probiotics: boolean;
  bcaa_claim: string | null;
  eaa_claim: string | null;
  added_vitamins: boolean;
  sugar_free: boolean;
  artificial_sweetener_free: boolean;
  cluster: 'Clean Premium' | 'Minimalist' | 'Functional Wellness' | 'Performance' | 'Value' | 'Other';
  strengths: string[];
  weaknesses: string[];
}

export interface Metrics {
  brands_analyzed: number;
  analysis_date: string;
  avg_price_per_kg: number;
  min_price: { value: number; brand: string };
  max_price: { value: number; brand: string };
  most_common_protein: string;
  most_common_protein_count: number;
  most_common_sweetener: string;
  most_common_sweetener_count: number;
  pea_rice_count: number;
  digestive_enzymes_count: number;
  probiotics_count: number;
  monk_fruit_count: number;
  stevia_count: number;
  sucralose_count: number;
  certified_count: number;
  premium_count: number;
  value_count: number;
  whitespace_count: number;
}

export interface Opportunity {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  evidence: string[];
  attractiveness: 'High' | 'Medium-High' | 'Medium';
  pillar: string;
}
