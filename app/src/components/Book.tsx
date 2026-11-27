interface BookProps {
  width: number;
  height: number;
  color: string;
}

function Book({ width, height, color }: BookProps) {
  return (
    <article
      style={{
        width: `clamp(18px, ${width * 1.2}px, 38px)`,
        height: `clamp(90px, ${height * 1.3}px, 220px)`,
      }}
      className={`${color} shrink-0 rounded-t-sm relative`}
    >
      <span
        className={`bg-white/30 h-3 w-full absolute top-8 left-0 right-0`}
      ></span>
    </article>
  );
}

export default Book;
