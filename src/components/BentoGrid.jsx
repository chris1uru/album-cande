export default function BentoGrid({ children }) {
  return (
    <div
      className="
        mx-auto max-w-7xl px-3 sm:px-4
        grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12
        gap-3 sm:gap-4 lg:gap-5
        auto-rows-auto
      "
    >
      {children}
    </div>
  );
}
