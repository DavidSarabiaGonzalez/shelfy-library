import BookShelf from "../components/BookShelf";
import PrimaryButton from "../components/ui/PrimaryButton";
import { useAuth } from "../context/AuthContext";
import LoanTable from "../components/dashboard/LoanTable";
import FiltersNav from "../components/ui/FiltersNav";
import LoanStats from "../components/loans/LoanStats";

export default function DashBoard() {
  const { profile } = useAuth();

  const filters = [
    { name: "Todos", to: "/loans" },
    { name: "Activos", to: "/loans/active" },
    { name: "Vencidos", to: "/loans/overdue" },
    { name: "Devueltos", to: "/loans/returned" },
  ];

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

        <section className="grid grid-cols-2 grid-rows-2 mt-6 gap-8 lg:grid-cols-4 lg:grid-rows-1">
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

        <section className="mt-10 lg:flex items-start gap-12 w-full">
          <section className="lg:max-w-2/3 w-full">
            <div className="flex justify-between items-center ">
              <h2 className="font-extrabold">Préstamos recientes</h2>
              <a href="/loans" className="underline text-primary font-bold">
                Ver todos los prestamos
              </a>
            </div>

            <FiltersNav filters={filters} />
            <LoanTable />
          </section>

          <section className="mt-12 lg:mt-0 flex-1 min-w-62 max-w-full">
            <h2>Más prestados este mes</h2>
            <LoanStats />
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
