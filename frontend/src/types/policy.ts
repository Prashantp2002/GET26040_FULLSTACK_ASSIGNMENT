export interface Nominee {
  name: string;
  relationship: string;
}

export interface Policy {
  _id: string;
  policyNumber: string;

  customer: string;

  agent: string;

  premium: number;

  premiumFrequency:
    | "Monthly"
    | "Quarterly"
    | "Half-Yearly"
    | "Yearly";

  policyTerm: 10 | 15 | 20 | 25 | 30;

  startDate: string;

  nominee: Nominee;

  status: "Active" | "Inactive";

  createdAt: string;

  updatedAt: string;
}

export interface IssuePolicyForm {
  customerId: string;

  premium: number;

  premiumFrequency:
    | "Monthly"
    | "Quarterly"
    | "Half-Yearly"
    | "Yearly";

  policyTerm: 10 | 15 | 20 | 25 | 30;

  startDate: string;

  nominee: {
    name: string;
    relationship: string;
  };
}