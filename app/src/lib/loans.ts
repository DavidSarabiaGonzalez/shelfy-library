import type { LoanOverviewRow } from "../types/loan";
import { supabase } from "./supabase";

export async function getLoansOverview(quantity: number = 5) {
  const { data, error } = await supabase
    .from("loans_overview")
    .select("*")
    .limit(quantity)
    .order("due_date", { ascending: true });

  return { rows: (data ?? []) as LoanOverviewRow[], error };
}
