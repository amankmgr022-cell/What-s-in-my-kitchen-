import { ArrowRight } from 'lucide-react';
import { COLOURFUL_FOOD_HERO_IMAGE } from '../data/recipes/imageRegistry';
import type { PageId } from '../types/recipe';

interface HomePageProps {
  recipeCount: number;
  onNavigate: (page: PageId) => void;
}

export default function HomePage({ recipeCount, onNavigate }: HomePageProps) {
  return (
    <section
      className="relative min-h-[100svh] w-full flex items-center justify-center overflow-hidden bg-[#1E2421]"
      aria-label="Welcome to What's in My Kitchen?"
    >
      {/* Colourful food background */}
      <img
        src={COLOURFUL_FOOD_HERO_IMAGE}
        alt="Overhead spread of colourful fresh vegetables, herbs, spices, curry, pesto pasta, Thai noodles, saffron rice, and flatbread on a dark slate table"
        className="absolute inset-0 w-full h-full object-cover object-center"
        referrerPolicy="no-referrer"
      />

      {/* Measured contrast scrim so edges stay vibrant while centered typography meets WCAG AA */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/35 to-black/55"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 58% at 50% 50%, rgba(16, 20, 18, 0.72) 0%, rgba(16, 20, 18, 0.36) 65%, rgba(16, 20, 18, 0.14) 100%)',
        }}
      />

      {/* Centered editorial content */}
      <div className="relative z-10 max-w-3xl mx-auto px-6 py-24 text-center flex flex-col items-center">
        <h1 className="font-display font-semibold text-white tracking-tight leading-[1.06] text-balance text-[clamp(2.75rem,6.8vw,5.25rem)] drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]">
          What's in My Kitchen?
        </h1>

        <p className="mt-6 max-w-xl text-base sm:text-lg text-[#FAF8F3]/95 leading-relaxed font-normal drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
          Turn ingredients you already have at home into delicious meals. Browse{' '}
          <span className="tabular-nums font-medium">{recipeCount}</span> curated vegetarian,
          vegan, egg-based, and non-vegetarian recipes across global cuisines—with exact match
          scores, smart substitutions, and no account required.
        </p>

        <div className="mt-9">
          <button
            type="button"
            onClick={() => onNavigate('find')}
            className="inline-flex items-center gap-2.5 px-8 py-4 text-base font-semibold text-white bg-[#E86F2C] hover:bg-[#C9581A] active:scale-[0.99] rounded-xl shadow-[0_8px_30px_rgba(0,0,0,0.35)] transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1E2421]"
          >
            Start Cooking
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
