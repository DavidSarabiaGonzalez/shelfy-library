import Book from "./Book";

const colors = [
  "bg-spine-leather",
  "bg-spine-ink-blue",
  "bg-spine-green",
  "bg-spine-ochre",
  "bg-spine-graphite",
  "bg-spine-linen-dark",
];

function generateBooks(count: number) {
  return Array.from({ length: count }, (_, index) => ({
    id: index,
    width: Math.floor(Math.random() * 20 + 30),
    height: Math.floor(Math.random() * 90 + 130),
    color: colors[Math.floor(Math.random() * colors.length)],
  }));
}

function BookShelf() {
  const books = generateBooks(25);
  return (
    <section className="flex flex-row gap-0.5 sm:gap-1 max-h-52.5 items-end border-b-8 border-spine-linen-dark overflow-hidden md:justify-center mt-auto">
      {books.map((book) => (
        <Book key={book.id} {...book} />
      ))}
    </section>
  );
}

export default BookShelf;
