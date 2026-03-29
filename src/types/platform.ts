export interface PlatformOperator {
  name: string;
  established: string;
  isListed: boolean;
  license: string;
}

export interface PlatformStats {
  totalFunded: number;
  totalFundCount: number;
  principalLossRate: number;
  avgReturn: number;
  yearsOperating: number;
  minInvestment: number;
}

export interface PlatformScoring {
  trackRecord: number;
  financialHealth: number;
  transparency: number;
  productQuality: number;
  userExperience: number;
  totalScore: number;
  grade: string;
  lastScored: string | null;
}

export type CFCategory =
  | "real-estate-cf"
  | "lending-cf"
  | "equity-cf"
  | "sto-digital";

export interface Platform {
  id: string;
  name: string;
  nameEn: string;
  url: string;
  category: CFCategory;
  description: string;
  operator: PlatformOperator;
  stats: PlatformStats;
  scoring: PlatformScoring;
  isCrowdShipClient: boolean;
  lastUpdated: string;
}

export interface ArticleFrontmatter {
  title: string;
  description: string;
  date: string;
  category: string;
  tags?: string[];
  isPR: boolean;
  author: string;
  platformName?: string;
  isCrowdShipClient?: boolean;
}
