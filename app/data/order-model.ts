/**
 * MT Marketplace — Order Domain Model
 *
 * Frontend order draft contract.
 * Persistence and server validation will be added with the backend.
 */

export type OrderType = "quick_task" | "service_project";

export type BudgetMode = "fixed" | "quote";

export interface OrderDraft {
  serviceId: string | null;
  categoryId: string | null;
  title: string;
  orderType: OrderType;
  description: string;

  contact: {
    name: string;
    phone: string;
    email?: string;
  };

  serviceAnswers: Record<string, string | boolean>;

  budgetMode: BudgetMode;
  budgetAmount: number | null;
  currency: "IRR";

  deadline: string | null;
  timelineFlexible: boolean;
}
