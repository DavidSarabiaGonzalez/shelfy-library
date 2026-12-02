import { getBorderColor } from "../lib/colors";
import type { MostBorrowedBook } from "../types/book";

interface LoanStatBarProps {
  loan: MostBorrowedBook;
  maxLoans: number;
}

function LoanStatBar({ loan, maxLoans }: LoanStatBarProps) {
  const color = getBorderColor();
  const ancho = (loan.total_loans * 100) / maxLoans;
  return (
    <article className={`w-full mt-4`}>
      <p className="font-bold text-text-primary! mb-1">{loan.title}</p>
      <div className="h-7 w-full flex flex-row items-center gap-3">
        <div
          style={{ width: ancho.toString() + "%" }}
          className={`h-full border-l-12 ${color} rounded-xs`}
        ></div>
        <p className="text-text-primary! font-bold">{loan.total_loans}</p>
      </div>
    </article>
  );
}

export default LoanStatBar;
