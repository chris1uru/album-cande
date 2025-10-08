export default function BentoCard({ img, title, span = "" }) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl ${span}
                  bg-neutral-800/40 border border-white/10 shadow
                  transform transition-all duration-500 ease-out
                  hover:scale-[1.04] hover:shadow-xl hover:shadow-pink-900/20
                  hover:border-pink-700/50
                  animate-fadeUp`}
    >
      {img ? (
        <img
          src={img}
          alt={title || "foto"}
          className="w-full h-full object-cover transition-transform duration-500 ease-out hover:scale-110"
          loading="lazy"
          draggable={false}
        />
      ) : (
        <div className="h-full w-full bg-gradient-to-br from-fuchsia-500 to-violet-600" />
      )}

      {title && (
        <div className="absolute inset-x-0 bottom-0 p-3 text-white/95
                        bg-gradient-to-t from-black/50 to-transparent text-sm
                        backdrop-blur-[1px]">
          {title}
        </div>
      )}
    </div>
  );
}
