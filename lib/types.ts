export type CategoryId =
  | "lectores"
  | "impresoras"
  | "rfid"
  | "redes"
  | "computadoras"
  | "otro";

export type BudgetRange =
  | "lt_20k"
  | "20k_50k"
  | "50k_100k"
  | "gt_100k";

export type TimingId = "urgente" | "30_dias" | "60_dias" | "cotizando";

export type WizardStep = 1 | 2 | 3 | 4 | 5 | "summary" | "success";

export interface LeadPayload {
  category: CategoryId;
  quantity: number;
  otherDescription?: string;
  budget: BudgetRange;
  timing: TimingId;
  fullName: string;
  company: string;
  phone: string;
  email: string;
  privacyAccepted: boolean;
}
