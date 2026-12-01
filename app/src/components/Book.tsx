interface BookProps {
  width: number;
  height: number;
  color: string;
}

function Book({ width, height, color }: BookProps) {
  return (
    <article
      style={{ width: `${width}px`, height: `${height}px` }}
      className={`${color} shrink-0 rounded-t-sm relative`}
    >
      <span
        className={`bg-white/30 h-3 w-full absolute top-4.5 left-0 right-0`}
      ></span>
    </article>
  );
}

export default Book;
