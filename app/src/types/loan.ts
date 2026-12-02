export type LoanEffectiveStatus =
  | "ACTIVE"
  | "RETURNED"
  | "LATE"
  | "LOST"
  | "RESERVED";
export type CopyStatus = "AVAILABLE" | "BORROWED" | "LOST" | "DAMAGED";

export interface LoanOverview {
  loan_id: string;
  book_id: string;
  book_title: string;
  isbn: string;
  cover_url: string | null;
  authors: string | null;
  copy_id: string;
  barcode: string | null;
  signature: string | null;
  customer_id: string;
  customer_name: string;
  customer_email: string;
  loan_date: string;
  due_date: string;
  return_date: string | null;
  days_remaining: number | null;
  effective_status: LoanEffectiveStatus;
  copy_status: CopyStatus;
}

