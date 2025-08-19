// src/components/HeroCards.jsx
import { heroCards } from "../data";

function HeroCards() {
  return (
    <section className="py-16 pt-10">
      <div className="max-w-6xl mx-auto pt-10 space-y-12 px-4">
        {heroCards.map((card) => (
          <a
            key={card.id}
            id={card.id} 
            href={card.link}
            className="block group relative h-[400px] rounded-2xl overflow-hidden shadow-xl scroll-mt-28"
          >
            {/* Background Image */}
            <div
              className="absolute inset-0 bg-cover  bg-center"
              style={{ backgroundImage: `url(${card.image})` }}
            ></div>

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/50 group-hover:bg-black/40 transition"></div>

            <div className="relative z-10 flex flex-col items-center justify-center text-center h-full text-white px-6">
              <h2 className="text-3xl md:text-4xl font-bold mb-3">{card.title}</h2>
              <p className="text-lg mb-6">{card.subtitle}</p>
              <span className="inline-block bg-white text-gray-900 px-6 py-2 rounded-full shadow-md group-hover:bg-gray-200 transition">
                {card.button}
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

export default HeroCards;
