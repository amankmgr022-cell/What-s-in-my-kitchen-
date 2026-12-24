import { Link } from 'react-router-dom';
import { ArrowLeft, Search } from 'lucide-react';

interface NotFoundPageProps {
  missingSlug?: string;
}

export default function NotFoundPage({ missingSlug }: NotFoundPageProps) {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
      <div className="bg-white border border-[#E4DFD3] rounded-2xl px-6 sm:px-10 py-14 text-center">
        <p className="text-xs font-semibold text-[#C9581A] tracking-wide mb-2 tabular-nums">
          404 · Page not found
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#1E2421] mb-3">
          {missingSlug ? 'Recipe not found' : 'We could not find that page'}
        </h1>
        <p className="text-sm sm:text-base text-[#525F58] max-w-md mx-auto leading-relaxed mb-8">
          {missingSlug
            ? `No recipe matches "${missingSlug}". It may have been moved or the URL might have a typo.`
            : 'The link you followed may be broken or the page may not exist.'}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/find"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#2D8A4E] hover:bg-[#236E3E] rounded-lg transition-colors"
          >
            <Search className="w-4 h-4" />
            Find Recipes
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#1E2421] border border-[#E4DFD3] hover:bg-[#F2EFE6] rounded-lg transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
