export interface LoanOverviewRow {
  loan_id: string;
  book_id: string;
  book_title: string;
  isbn: string;
  cover_url: string | null;
  authors: string;
  copy_id: string;
  barcode: string | null;
  signature: string | null;
  customer_id: string;
  customer_name: string;
  customer_email: string;
  loan_date: string;
  due_date: string;
  return_date: string | null;
  days_remaining: number;
  effective_status: "ACTIVE" | "RETURNED" | "LATE" | "LOST" | "RESERVED";
  copy_status: "AVAILABLE" | "BORROWED" | "LOST" | "DAMAGED";
}
