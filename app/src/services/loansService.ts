import type { LoanOverview } from "../types/loan";
import type { MostBorrowedBook } from "../types/book";
import { supabase } from "../lib/supabase";

export async function getLoansOverview(quantity: number = 5) {
  const { data, error } = await supabase
    .from("loans_overview")
    .select("*")
    .limit(quantity)
    .order("due_date", { ascending: true });

  return { rows: (data ?? []) as LoanOverview[], error };
}

export async function returnLoan(loanId: string): Promise<void> {
  const { error } = await supabase
    .from("loans")
    .update({
      status: "RETURNED",
      return_date: new Date().toISOString(),
    })
    .eq("id", loanId);

  if (error) throw error;
}

export async function getMostBorrowedBooksMonth(limit: number = 5) {
  const { data, error } = await supabase
    .from("most_borrowed_books_month")
    .select("*")
    .order("total_loans", { ascending: false })
    .limit(limit);

  return { rows: (data ?? []) as MostBorrowedBook[], error };
}
