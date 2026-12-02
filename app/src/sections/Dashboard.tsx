import { NavLink } from "react-router-dom";
import BookShelf from "../components/BookShelf";
import PrimaryButton from "../components/PrimaryButton";
import { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";
import type { LoanOverview } from "../types/loan";
import { getLoansOverview, getMostBorrowedBooksMonth } from "../lib/loans";
import type { MostBorrowedBook } from "../types/book";

export default function DashBoard() {
  const { profile } = useAuth();
  const [loans, setLoans] = useState<LoanOverview[] | null>([]);
  const [maxLoans, setMaxLoans] = useState<MostBorrowedBook[] | null>([]);

  const filters = [
    { name: "Todos", to: "/loans" },
    { name: "Activos", to: "/loans/active" },
    { name: "Vencidos", to: "/loans/overdue" },
    { name: "Devueltos", to: "/loans/returned" },
  ];

  useEffect(() => {
    async function loadLoans() {
      const { rows, error } = await getLoansOverview();
      if (!error) {
        setLoans(rows);
      }
    }

    async function loadMaxLoans() {
      const { rows } = await getMostBorrowedBooksMonth();
      setMaxLoans(rows);
    }

    loadLoans();
    loadMaxLoans();
  }, []);

  function getStatusColor(status: LoanOverview["effective_status"]) {
    switch (status) {
      case "ACTIVE":
        return "text-success";
      case "LATE":
        return "text-danger";
      case "LOST":
        return "text-gray-500";
      case "RESERVED":
        return "text-spine-blue";
      case "RETURNED":
        return "text-spine-linen-dark";
      default:
        return "text-transparent";
    }
  }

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

  function getBorderColor() {
    const colors = [
      "bg-spine-leather",
      "bg-spine-ink-blue",
      "bg-spine-green",
      "bg-spine-ochre",
      "bg-spine-graphite",
      "bg-spine-linen-dark",
    ];

    return colors[Math.floor(Math.random() * colors.length)];
  }

  return (
    <>
      <header className="flex flex-col w-full">
        <h2 className="text-[clamp(36px,4vw,52px)] text-left">
          Buenos días, <span className="capitalize">{profile?.name}</span>
        </h2>
        <p className="mt-2">
          Lunes 30 de noviembre. Hoy se esperan 15 devoluciones y hay 3
          prestamos vencidos con mas de 15 días.
        </p>
        <div className="self-end w-full grid grid-cols-3 justify-between h-11 gap-3 mt-6">
          <input
            type="text"
            placeholder="Buscar libros, usuarios o préstamos"
            className="flex-1 shrink-0 border-2 border-border text-text-primary h-full bg-white rounded-lg col-span-2 text-sm px-3"
          />
          <PrimaryButton className="text-sm px-1 py-2.5 shrink-0 ">
            Registrar préstamo
          </PrimaryButton>
        </div>
      </header>
      <main className="w-full">
        <div>
          <BookShelf
            className="h-33.5 w-full justify-start bg-text-accent "
            quantity={30}
            minHeight={80}
            maxHeight={110}
            minWidth={20}
            maxWidth={30}
          />
          <p className="mt-2">
            Los lomos adelantados en burdeos son préstamos vencidos.
          </p>
        </div>

        <section className="grid grid-cols-2 grid-rows-2 mt-6 gap-8 lg:grid-cols-4">
          <article className="border-l-8 border-spine-leather pl-4">
            <h4 className="font-extrabold text-5xl ">12.480</h4>
            <p>Ejemplares en catálogo</p>
          </article>

          <article className="border-l-8 border-spine-ink-blue pl-4">
            <h4 className="font-extrabold text-5xl ">1.236</h4>
            <p>Libros prestados ahora</p>
          </article>

          <article className="border-l-8 border-spine-linen-dark pl-4">
            <h4 className="font-extrabold text-5xl ">54</h4>
            <p>Reservas por recoger</p>
          </article>

          <article className="border-l-8 border-danger pl-4">
            <h4 className="font-extrabold text-5xl text-danger">38</h4>
            <p>préstamos vencidos</p>
          </article>
        </section>

        <section className="mt-10 ">
          <div className="flex justify-between items-center ">
            <h2 className="font-extrabold">Préstamos recientes</h2>
            <a href="/loans" className="underline text-primary font-bold">
              Ver todos los prestamos
            </a>
          </div>

          <nav className="flex h-11 gap-6 mt-4 items-center border-b border-b-border">
            {filters.map((filter) => (
              <NavLink
                key={filter.to}
                to={filter.to}
                end
                className={({ isActive }) =>
                  `h-full flex items-center border-b-2 transition-colors ${
                    isActive
                      ? "border-primary text-primary font-bold"
                      : "border-transparent text-text-secondary hover:text-primary"
                  }`
                }
              >
                {filter.name}
              </NavLink>
            ))}
          </nav>
          <article className="overflow-x-scroll">
            <table className="mt-4 border-t-3 border-t-primary  w-full ">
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
        </section>

        <section className="w-full h-100 mt-12">
          <h2>Más prestados este mes</h2>
          <section>
            {maxLoans?.map((loan, indice) => {
              return (
                <article className={`h-7 w-full mt-4`} key={indice}>
                  <p className="font-bold text-text-primary">{loan.title}</p>
                  <div className="h-full w-full flex flex-row items-center gap-3">
                    <div className={`h-full w-full  ${getBorderColor()}`}></div>
                    <p>{loan.total_loans}</p>
                  </div>
                </article>
              );
            })}
          </section>
        </section>
      </main>
    </>
  );
}

// interface DashboardStats {
//   totalBooks: number;
//   availableBooks: number;
//   totalUsers: number;
//   activeLoans: number;
// }

// const [stats, setStats] = useState<DashboardStats>({
//   totalBooks: 0,
//   availableBooks: 0,
//   totalUsers: 0,
//   activeLoans: 0,
// });

// useEffect(() => {
//   async function load() {
//     const data = await getViewDashboard();

//     setStats({
//       totalBooks: data.total_books,
//       availableBooks: data.available_books,
//       totalUsers: data.total_users,
//       activeLoans: data.active_loans,
//     });
//   }

//   load();
// }, []);
{
  /* <section className="grid grid-cols-2 gap-4 w-full lg:grid-cols-4"> */
}
{
  /* <InfoCard
            text="Total de libros"
            quantity={String(stats.totalBooks)}
            to="/books"
          />
          <InfoCard
            text="Disponible"
            quantity={String(stats.availableBooks)}
            to="/books"
          />
          <InfoCard
            text="Prestamos activos"
            quantity={String(stats.activeLoans)}
            to="/loans"
          />
          <InfoCard
            text="Usuarios registrados"
            quantity={String(stats.totalUsers)}
            to="/users"
          /> */
}
{
  /* </section> */
}
