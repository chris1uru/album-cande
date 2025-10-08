import BentoGrid from "./components/BentoGrid";
import BentoCard from "./components/BentoCard";

export default function App() {
  return (
    <div className="min-h-screen bg-[#0b1220] text-white p-6">
      <h1 className="text-3xl font-semibold mb-6 text-center">Álbum de Cande</h1>

      <BentoGrid>
        {/* FILA 1 */}
        <BentoCard
          title="Montaña"
          img="https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200&q=80"
          span="md:col-span-3 md:row-span-2"
        />
        <BentoCard
          title="Ciudad"
          img="https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=1200&q=80"
          span="md:col-span-4 md:row-span-2"
        />
        <BentoCard
          title="Degradé"
          img="https://picsum.photos/seed/grad/1600/900"
          span="md:col-span-5 md:row-span-2"
        />

        {/* FILA 2 */}
        <BentoCard
          title="Aqua"
          img="https://picsum.photos/seed/aqua/900/900"
          span="md:col-span-4 md:row-span-5"
        />
        <BentoCard
          title="Violet"
          img="https://picsum.photos/seed/violet/900/900"
          span="md:col-span-5 md:row-span-2"
        />
        <BentoCard
          title="Rosa"
          img="https://picsum.photos/seed/pink/900/900"
          span="md:col-span-3 md:row-span-2"
        />

        {/* FILA 3 */}
        <BentoCard
          title="Magenta"
          img="https://picsum.photos/seed/magenta/1400/900"
          span="md:col-span-5 md:row-span-3"
        />
        <BentoCard
          title="Blue"
          img="https://picsum.photos/seed/blue/900/900"
          span="md:col-span-3 md:row-span-3"
        />
        <BentoCard
          
          title="Central grande"
          img="https://picsum.photos/seed/center/1800/900"
          span="md:col-span-12 md:row-span-2"
        />
      </BentoGrid>
    </div>
  );
}
