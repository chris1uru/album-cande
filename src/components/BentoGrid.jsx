export default function BentoGrid({ children }) {
  return (
    <div
      className="
        mx-auto max-w-7xl px-4
        grid grid-cols-1 md:grid-cols-12
        auto-rows-[150px] md:auto-rows-[180px]
        gap-4 md:gap-5
      "
    >
      {children}
    </div>
  );
}
