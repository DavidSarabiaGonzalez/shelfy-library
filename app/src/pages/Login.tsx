import { useEffect, useState } from "react";
import { type Session } from "@supabase/supabase-js";
import { supabase } from "../lib/supabase";
import { useNavigate } from "react-router-dom";
import PrimaryButton from "../components/PrimaryButton.tsx";
import { signInWithEmail } from "../lib/auth.ts";
import LogoShelfy from "../components/LogoShelfy.tsx";
import BookShelf from "../components/BookShelf.tsx";

function isValidEmail(email: string): boolean {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

export function Login() {
  const [session, setSession] = useState<Session | null>(null);
  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();

  useEffect(() => {
    const getSession = async () => {
      const { data } = await supabase.auth.getSession();
      setSession(data.session);
    };

    getSession();
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const email = formData.get("email")?.toString().toLowerCase().trim() ?? "";
    const password = formData.get("password")?.toString().trim() ?? "";

    if (email === "") {
      setError("El campo correo electrónico esta vacio");
      return;
    }

    if (password === "") {
      setError("El campo contraseña esta vacio");
      return;
    }

    if (!isValidEmail(email)) {
      setError("El campo correo electrónico esta vacio");
      return;
    }

    const { error } = await signInWithEmail(email, password);

    if (error) {
      setError("El correo electrónico o la contraseña no son correctos.");
      return;
    }

    navigate("/", { replace: true });
  }

  return (
    <>
      <main className="flex flex-col items-center w-screen overflow-hidden h-1/2 md:gap-6  text-text-accent min-h-screen  md:flex-row">
        <section className="mx-auto bg-sidebar w-screen px-6 pt-8 overflow-hidden md:h-screen flex flex-col">
          <div>
            <LogoShelfy className="text-left mb-4 w-[clamp(32px,4vw,52px)]! text-[clamp(32px,4vw,52px)]!" />
            <section className="mb-6 hidden md:block">
              <h1 className="mb-4 md:text-[clamp(36px,5vw,104px)]! lg:max-w-2/3">
                Cada libro en su sitio
              </h1>
              <p className="md:text-[clamp(12px,5vw,26px)]! lg:max-w-2/3 lg:leading-10!">
                Catálogo, ejemplares, usuarios y préstamos de tu biblioteca en
                un solo lugar.
              </p>
            </section>
          </div>

          <BookShelf
            className="max-h-52.5 mt-auto max-w-full items-end md:justify-center"
            quantity={25}
            minHeight={100}
            maxHeight={180}
            minWidth={16}
            maxWidth={30}
          />
        </section>

        <section className=" flex-column justify-center md:h-screen items-center flex py-7 px-4 w-full md:py-25 md:px-16">
          <div
            className="
            w-full lg:w-2/3 
           flex flex-col justify-center gap-3 md:gap-6
           py-8 px-6 md:p-10
           bg-surface text-black 
           rounded-md border border-border 
           
           "
          >
            <div>
              <h2 className="text-[32px]! leading-[1.1]! text-text-primary md:mb-2">
                Iniciar sesión
              </h2>
              <p className="text-text-secondary">
                Accede con tu cuenta de Shelfy
              </p>
            </div>
            <form
              onSubmit={handleSubmit}
              className="flex-col justify-center flex"
            >
              <label
                htmlFor="email"
                className="mb-1 font-semibold text-text-secondary"
              >
                Correo electrónico <span className="text-red-500"> *</span>
              </label>
              <input
                type="email"
                name="email"
                id="email"
                placeholder="nombre@biblioteca.es"
                className="p-2.5 w-full border rounded-md border-border"
              />
              <br />

              <label
                htmlFor="password"
                className="mb-1 font-semibold text-text-secondary"
              >
                Contraseña <span className="text-red-500"> *</span>
              </label>
              <input
                type="password"
                name="password"
                id="password"
                className="p-2.5 w-full border rounded-md border-border"
              />
              <br />

              <p className="mb-4 text-danger">{error ?? ""}</p>

              <PrimaryButton type="submit" className="w-full">
                Acceder a la biblioteca
              </PrimaryButton>
            </form>

            <div className="border-t border-border pt-4">
              <a
                href=""
                className="text-text-secondary underline mb-1 py-1 block"
              >
                Restablecer contraseña
              </a>
              <p className="text-text-secondary text-[13px] leading-[19.5px]! ">
                ¿Eres socio y aún no tienes cuenta? Pide tu acceso en el
                mostrador de la biblioteca
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
