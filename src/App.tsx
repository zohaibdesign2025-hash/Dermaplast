import { useState } from 'react';
import OptionOne from './options/OptionOne';
import OptionTwo from './options/OptionTwo';

type DesignOption = '1' | '2';

export default function App() {
  const [selectedOption, setSelectedOption] = useState<DesignOption>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('option') === '2') return '2';
    }
    return '1';
  });

  const handleSelectOption = (opt: DesignOption) => {
    setSelectedOption(opt);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('option', opt);
      window.history.replaceState({}, '', url.toString());
    }
  };

  return (
    <>
      {selectedOption === '1' ? <OptionOne /> : <OptionTwo />}

      {/* Compact Floating Option Switcher */}
      <div
        role="group"
        aria-label="Design Option Switcher"
        className="fixed bottom-3 right-3 z-50 flex items-center gap-1 rounded-full bg-[#042C3A]/95 backdrop-blur-md border border-white/20 p-1 shadow-xl"
      >
        <button
          type="button"
          onClick={() => handleSelectOption('1')}
          aria-pressed={selectedOption === '1'}
          className={`rounded-full px-3.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
            selectedOption === '1'
              ? 'bg-white text-[#042C3A]'
              : 'text-white/80 hover:text-white'
          }`}
        >
          Option 1
        </button>
        <button
          type="button"
          onClick={() => handleSelectOption('2')}
          aria-pressed={selectedOption === '2'}
          className={`rounded-full px-3.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
            selectedOption === '2'
              ? 'bg-white text-[#042C3A]'
              : 'text-white/80 hover:text-white'
          }`}
        >
          Option 2
        </button>
      </div>
    </>
  );
}
