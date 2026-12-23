import { ArrowRight } from 'lucide-react';
import type { PageId } from '../types/recipe';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
  recipeCount: number;
}

export default function AboutPage({ onNavigate, recipeCount }: AboutPageProps) {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="max-w-2xl mb-10">
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#1E2421]">
          About What's in My Kitchen?
        </h1>
        <p className="mt-3 text-base text-[#525F58] leading-relaxed">
          A practical cooking companion designed to reduce food waste and help you prepare meals
          using ingredients already at home.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="bg-white border border-[#E4DFD3] rounded-xl p-6">
          <h2 className="font-display text-xl font-semibold text-[#1E2421] mb-2.5">
            What This Website Does
          </h2>
          <p className="text-sm text-[#525F58] leading-relaxed tabular-nums">
            Instead of picking a recipe and discovering you are missing half the groceries,{' '}
            <strong className="text-[#1E2421]">What's in My Kitchen?</strong> starts with what is
            already in your pantry. Type ingredients manually or browse our 10-category visual
            library to explore {recipeCount} curated vegetarian, vegan, egg-based, and
            non-vegetarian dishes.
          </p>
        </section>

        <section className="bg-white border border-[#E4DFD3] rounded-xl p-6">
          <h2 className="font-display text-xl font-semibold text-[#1E2421] mb-2.5">
            How Ingredient Matching Works
          </h2>
          <p className="text-sm text-[#525F58] leading-relaxed">
            Exact matches only count genuinely equivalent ingredients. Distinct varieties—such as{' '}
            <em>Red Onion</em> vs <em>Yellow Onion</em>, <em>Cheddar</em> vs <em>Mozzarella</em>,
            <em> Red Lentil</em> vs <em>Yellow Lentil</em>, or <em>Cilantro</em> vs{' '}
            <em>Coriander Powder</em>—remain separate. Compatible alternatives are surfaced as
            substitutions rather than exact matches.
          </p>
          <div className="mt-4 p-3.5 rounded-lg bg-[#FAF8F3] border border-[#E4DFD3] text-xs font-semibold text-[#236E3E] overflow-x-auto">
            Match % = (Available Exact Essential Ingredients ÷ Total Essential Ingredients) × 100
          </div>
        </section>

        <section className="bg-white border border-[#E4DFD3] rounded-xl p-6">
          <h2 className="font-display text-xl font-semibold text-[#1E2421] mb-2.5">
            Why Optional Ingredients Are Separate
          </h2>
          <p className="text-sm text-[#525F58] leading-relaxed">
            Optional ingredients—such as garnishes, extra spices, or flexible toppings—never reduce
            your match percentage. They appear in their own section on each recipe detail page so
            you know what adds extra flavour versus what is strictly needed to cook the dish.
          </p>
        </section>

        <section className="bg-white border border-[#E4DFD3] rounded-xl p-6 flex flex-col justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#1E2421] mb-2.5">
              Browser-Local Storage & Usage Notes
            </h2>
            <p className="text-sm text-[#525F58] leading-relaxed">
              The current version runs directly in your browser without requiring paid AI APIs, user
              accounts, or a backend server. Your selected ingredients and favourite recipes are
              stored locally in your browser&apos;s <code className="text-xs">localStorage</code>,
              so clearing browser data or switching devices will not carry them over. External
              hosting providers and third-party image sources may have their own usage limits,
              availability, or licensing conditions.
            </p>
          </div>
          <div className="mt-5">
            <button
              type="button"
              onClick={() => onNavigate('find')}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#2D8A4E] hover:bg-[#236E3E] rounded-lg transition-colors"
            >
              Start Finding Recipes
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
