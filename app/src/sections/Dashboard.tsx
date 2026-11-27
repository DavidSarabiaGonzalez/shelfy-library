import { useEffect, useState } from "react";
import { BookPreview } from "../components/BookPreview";
import { ChartComponent } from "../components/ChartComponent";
import InfoCard from "../components/InfoCard";
import { getViewDashboard } from "../lib/views";

export default function DashBoard() {
  interface DashboardStats {
    totalBooks: number;
    availableBooks: number;
    totalUsers: number;
    activeLoans: number;
  }

  const [stats, setStats] = useState<DashboardStats>({
    totalBooks: 0,
    availableBooks: 0,
    totalUsers: 0,
    activeLoans: 0,
  });

  useEffect(() => {
    async function load() {
      const data = await getViewDashboard();

      setStats({
        totalBooks: data.total_books,
        availableBooks: data.available_books,
        totalUsers: data.total_users,
        activeLoans: data.active_loans,
      });
    }

    load();
  }, []);

  const loansData = [
    { time: "2026-07-01", value: 12 },
    { time: "2026-07-02", value: 18 },
    { time: "2026-07-03", value: 15 },
    { time: "2026-07-04", value: 23 },
    { time: "2026-07-05", value: 20 },
    { time: "2026-07-06", value: 28 },
  ];
  return (
    <>
      <section className="grid grid-cols-2 gap-4 w-full lg:grid-cols-4">
        <InfoCard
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
        />
      </section>

      <section className=" grid grid-cols-1 gap-6 justify-center min-w-full h-auto lg:grid-cols-5 items-center">
        <article className="flex-col p-4 gap-4 border border-gray-300 w-full h-full rounded-md justify-between aspect-auto box-border lg:col-span-3 flex">
          <div className="flex-row justify-between flex items-center">
            <h2 className="text-sm font-bold sm:text-base lg:text-lg md:text-3xl">
              Prestamos evolucion
            </h2>

            <select
              name="graphic"
              id="graphic"
              className="px-2 py-1 rounded-md border border-gray-300 "
            >
              <option value="loans">Préstamos</option>
              <option value="books">Libros</option>
              <option value="users">Usuarios</option>
            </select>
          </div>

          <ChartComponent data={loansData} />
        </article>

        <article className="flex-col p-4 border border-gray-300 max-w-full h-full rounded-md justify-start aspect-auto box-border lg:col-span-2 flex items-start">
          <h2 className="text-sm font-bold sm:text-bqase lg:text-lg md:text-3xl">
            Popular
          </h2>
          <div className="flex-col pt-2 gap-4 flex">
            <BookPreview
              title="Aprendiento Git y GitHub"
              author={["Miguel Angel Duran"]}
              category={["Educativo"]}
              available="AVAILABLE"
            />

            <BookPreview
              title="Harry Potter"
              author={["J. K. Rowling"]}
              category={["Magico", "Sobrenatural"]}
              available="DAMAGED"
            />
          </div>
        </article>
      </section>

      <section className=" grid grid-cols-1 gap-6 justify-center max-w-full lg:grid-cols-5 items-center">
        <article className="col-span-3 p-4 border border-gray-300 w-full h-full rounded-md aspect-auto box-border">
          <h2 className="text-sm font-bold sm:text-base lg:text-lg md:text-3xl">
            Actividad reciente
          </h2>
        </article>

        <article className="col-span-2 p-4 border border-gray-300 w-full h-full rounded-md aspect-auto box-border">
          <h2 className="text-sm font-bold sm:text-base lg:text-lg md:text-3xl">
            Préstamos populares
          </h2>
        </article>
      </section>
    </>
  );
}
