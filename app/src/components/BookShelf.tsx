import { useMemo } from "react";
import Book from "./Book";
import { getBorderColor } from "../lib/colors";

interface BookShelfProps extends React.HTMLAttributes<HTMLElement> {
  quantity: number;
  minHeight: number;
  maxHeight: number;
  minWidth?: number;
  maxWidth?: number;
}

function generateRandomBooks(
  count: number,
  minHeight: number,
  maxHeight: number,
  minWidth: number,
  maxWidth: number,
) {
  return Array.from({ length: count }, (_, index) => ({
    id: index,
    width: Math.floor(Math.random() * (maxWidth - minWidth + 1)) + minWidth,
    height: Math.floor(Math.random() * (maxHeight - minHeight + 1)) + minHeight,
    color: getBorderColor(),
  }));
}

export default function BookShelf({
  quantity,
  minHeight,
  maxHeight,
  minWidth = 12,
  maxWidth = 28,
  className = "",
  ...props
}: BookShelfProps) {
  const books = useMemo(
    () =>
      generateRandomBooks(quantity, minHeight, maxHeight, minWidth, maxWidth),
    [quantity, minHeight, maxHeight, minWidth, maxWidth],
  );

  return (
    <section
      className={`flex flex-row items-end gap-0.5 overflow-hidden border-b-8 border-spine-linen-dark ${className}`}
      {...props}
    >
      {books.map((book) => (
        <Book key={book.id} {...book} />
      ))}
    </section>
  );
}
