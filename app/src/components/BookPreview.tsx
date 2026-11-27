import { AvailablePill } from "./AvailablePill";

interface BookPreviewProps {
  title: string;
  author: string[];
  category: string[];
  available: string;
  cover?: string;
}

export function BookPreview({
  title,
  author,
  category,
  available,
  cover = "/src/assets/book-placeholder.png",
}: BookPreviewProps) {
  return (
    <article className="flex-row gap-4 justify-start flex items-center">
      <img
        className="max-h-30 rounded-r-xl shadow border border-gray-300 aspect-322/418"
        src={cover}
        alt={`portada del libro ${title}`}
      />
      <div>
        <h3 className="font-bold text-xl">{title}</h3>
        <p className="opacity-50">{author.join(", ")}</p>
        <p className="opacity-50">{category.join(", ")}</p>
        <AvailablePill available={available} />
      </div>
    </article>
  );
}
