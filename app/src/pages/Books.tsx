import SearchBar from "../components/ui/SearchBar";

export default function Books() {
  return (
    <>
      <section className="flex-col gap-4 justify-center w-full flex items-center">
        <header className="flex-row gap-2 flex">
          <SearchBar placeholder="Introduce un libro..." button={true} />
        </header>
        <h1>Hola libros</h1>
      </section>
    </>
  );
}
