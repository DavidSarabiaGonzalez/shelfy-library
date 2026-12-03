import { useEffect, useState } from "react";
import type { MostBorrowedBook } from "../../types/book";
import LoanStatBar from "../LoanStatBar";
import { getMostBorrowedBooksMonth } from "../../services/loansService";

function LoanStats() {
  const [maxLoans, setMaxLoans] = useState<MostBorrowedBook[]>([]);

  useEffect(() => {
    async function loadMaxLoans() {
      const { rows } = await getMostBorrowedBooksMonth();
      setMaxLoans(rows);
    }

    loadMaxLoans();
  }, []);

  const maxTotalLoans = maxLoans[0]?.total_loans ?? 0;

  return (
    <section>
      {maxLoans.map((loan) => (
        <LoanStatBar key={loan.book_id} loan={loan} maxLoans={maxTotalLoans} />
      ))}
    </section>
  );
}

export default LoanStats;
