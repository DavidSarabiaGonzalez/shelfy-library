import { useEffect, useState } from "react";
import type { LoanOverview } from "../../types/loan";
import { getLoansOverview } from "../../services/loansService";
import { getBorderColor, getStatusColor } from "../../lib/colors";

function LoanTable() {
  const [loans, setLoans] = useState<LoanOverview[] | null>([]);

  useEffect(() => {
    async function loadLoans() {
      const { rows, error } = await getLoansOverview();
      if (!error) {
        setLoans(rows);
      }
    }
    loadLoans();
  }, []);

  function getLoanState(days_remaining: LoanOverview["days_remaining"]) {
    if (days_remaining == null) {
      return;
    }

    switch (true) {
      case days_remaining == null:
        return "Devuelto";
      case days_remaining === 0:
        return "Acaba hoy el plazo de entrega";
      case days_remaining < 0:
        return `Vencido hace ${Math.abs(days_remaining)} días`;
      case days_remaining < 3:
        return `El prestamo acaba en ${days_remaining} días`;
      default:
        return "Activo";
    }
  }

  return (
    <article className="overflow-x-auto">
      <table className="mt-4 border-t-3 border-t-primary  min-w-155 lg:w-full">
        <thead className="text-left">
          <tr>
            <th>Libro</th>
            <th>Signatura</th>
            <th>Usuario</th>
            <th>Vence</th>
            <th>Estado</th>
          </tr>
        </thead>

        <tbody>
          {loans?.map((loan) => {
            const loanState = getLoanState(loan.days_remaining);

            const date = new Date(loan.due_date);

            const formattedDate = date.toLocaleDateString("es-ES", {
              day: "2-digit",
              month: "2-digit",
              year: "numeric",
            });

            const color = getStatusColor(loan.effective_status);

            return (
              <tr key={loan.loan_id} className="border-b border-b-border">
                <td className="py-3 pr-3 align-middle overflow-y-hidden">
                  <div className="flex items-center gap-2">
                    <i
                      className={`w-2 h-18 shrink-0 rounded-xs ${getBorderColor()}`}
                    />

                    <div className="flex flex-col">
                      <span className="font-bold">{loan.book_title}</span>
                      <span className="text-[13px] font-semibold text-text-secondary">
                        {loan.authors}
                      </span>
                    </div>
                  </div>
                </td>

                <td>
                  <p className="border-2 border-primary text-center rounded-sm">
                    {loan.signature}
                  </p>
                </td>

                <td>{loan.customer_name}</td>
                <td>{formattedDate}</td>
                <td className={`${color} font-extrabold`}>{loanState}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </article>
  );
}

export default LoanTable;
