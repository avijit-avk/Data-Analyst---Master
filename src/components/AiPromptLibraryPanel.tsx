import { Check, Copy, Search, ShieldCheck, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  AI_PROMPT_CATEGORIES,
  AI_PROMPT_LIBRARY,
  AiPromptCategory,
} from '../data/aiPromptLibrary';

export function AiPromptLibraryPanel() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | AiPromptCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredPrompts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return AI_PROMPT_LIBRARY.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.useCase.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.promptTemplate.toLowerCase().includes(q) ||
        item.verificationCheck.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  const handleCopyPrompt = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback copy via temporary textarea if clipboard API is restricted
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((curr) => (curr === id ? null : curr));
    }, 2000);
  };

  return (
    <section
      aria-labelledby="analyst-prompt-library-heading"
      className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 space-y-5"
    >
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div className="space-y-1 min-w-0">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-600">
            <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Offline Built-In Reference · Zero API Keys Needed</span>
          </div>
          <h2
            id="analyst-prompt-library-heading"
            className="font-display text-xl font-semibold text-slate-900"
          >
            Analyst AI Prompt Library
          </h2>
          <p className="text-sm text-slate-600 max-w-3xl">
            Search and copy production-tested prompt frameworks across SQL, Excel, Power BI / DAX,
            Data Cleaning, and Case Study Storytelling. Replace bracketed placeholders with your
            table schema and synthetic rows.
          </p>
        </div>

        <span className="text-xs font-medium text-slate-500 tabular-nums shrink-0">
          {filteredPrompts.length} of {AI_PROMPT_LIBRARY.length} templates
        </span>
      </div>

      {/* Search + Category Filter Controls */}
      <div className="space-y-3 pt-1">
        <div className="relative">
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <label htmlFor="prompt-library-search" className="sr-only">
            Search Analyst AI Prompt Library
          </label>
          <input
            id="prompt-library-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search prompts (e.g., CTE, XLOOKUP, CALCULATE, regex, BLUF, fan-out)..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-blue-600 focus:outline-none"
          />
        </div>

        <div
          role="group"
          aria-label="Filter prompt templates by category"
          className="flex flex-wrap items-center gap-1.5"
        >
          <button
            type="button"
            onClick={() => setSelectedCategory('All')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
              selectedCategory === 'All'
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            All ({AI_PROMPT_LIBRARY.length})
          </button>
          {AI_PROMPT_CATEGORIES.map((category) => {
            const count = AI_PROMPT_LIBRARY.filter((p) => p.category === category).length;
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                  active
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {category} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Filtered Prompt Cards */}
      {filteredPrompts.length === 0 ? (
        <div className="border border-dashed border-slate-200 rounded-xl p-8 text-center space-y-2">
          <p className="text-sm font-medium text-slate-800">
            No prompt templates match "{searchQuery}".
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
            }}
            className="text-xs font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
          >
            Reset search &amp; filters
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredPrompts.map((item) => {
            const isCopied = copiedId === item.id;
            return (
              <article
                key={item.id}
                className="border border-slate-200 rounded-xl p-4 sm:p-5 space-y-3 min-w-0"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-semibold text-blue-600 uppercase tracking-wide">
                        {item.category}
                      </span>
                      <span className="text-slate-300">·</span>
                      <span className="text-slate-500">
                        Inputs: {item.inputsRequired.join(', ')}
                      </span>
                    </div>
                    <h3 className="font-display text-base font-semibold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600">{item.useCase}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopyPrompt(item.id, item.promptTemplate)}
                    className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors shrink-0 cursor-pointer ${
                      isCopied
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                        : 'bg-slate-900 text-white border-slate-900 hover:bg-slate-800'
                    }`}
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copied Prompt</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy Prompt</span>
                      </>
                    )}
                  </button>
                </div>

                <pre className="font-mono text-xs bg-slate-950 text-slate-100 rounded-lg p-3.5 overflow-x-auto leading-relaxed whitespace-pre-wrap break-words">
                  <code>{item.promptTemplate}</code>
                </pre>

                <div className="flex items-start gap-2 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-700">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="font-semibold text-slate-900">Verification Check: </span>
                    {item.verificationCheck}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
