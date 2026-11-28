'use client';

import { useId, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

interface ServiceComboboxProps {
  id: string;
  name: string;
  value: string;
  options: string[];
  onChange: (nextValue: string) => void;
  placeholder?: string;
}

const inputClasses =
  'w-full rounded-xl bg-white py-3 pl-4 pr-11 text-base text-ink ring-1 ring-ink/10 transition placeholder:text-ink/50 focus:outline-none focus:ring-2 focus:ring-brand-blue sm:text-sm';

/**
 * Themed dropdown you can also type into: pick from the list, or type to filter it.
 * If what you type is not in the list, the typed text is kept as-is (we read it as a custom request).
 * Follows the ARIA combobox pattern: ↑ ↓ to move, Enter to pick, Esc to close.
 */
export default function ServiceCombobox({ id, name, value, options, onChange, placeholder = 'Select or type a service' }: ServiceComboboxProps) {
  const listboxId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [hasTyped, setHasTyped] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const visibleOptions = useMemo(() => {
    const query = value.trim().toLowerCase();
    if (!hasTyped || !query) return options;
    return options.filter((option) => option.toLowerCase().includes(query));
  }, [options, value, hasTyped]);

  const closeList = () => {
    setIsOpen(false);
    setHasTyped(false);
    setActiveIndex(-1);
  };

  const selectOption = (option: string) => {
    onChange(option);
    closeList();
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.value);
    setHasTyped(true);
    setIsOpen(true);
    setActiveIndex(-1);
  };

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setIsOpen(true);
      setActiveIndex((current) => (visibleOptions.length === 0 ? -1 : (current + 1) % visibleOptions.length));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setIsOpen(true);
      setActiveIndex((current) => (visibleOptions.length === 0 ? -1 : (current <= 0 ? visibleOptions.length : current) - 1));
    } else if (event.key === 'Enter' && isOpen && activeIndex >= 0 && visibleOptions[activeIndex]) {
      event.preventDefault();
      selectOption(visibleOptions[activeIndex]);
    } else if (event.key === 'Escape' && isOpen) {
      event.preventDefault();
      closeList();
    }
  };

  const handleToggleClick = () => {
    if (isOpen) closeList();
    else {
      setIsOpen(true);
      inputRef.current?.focus();
    }
  };

  return (
    <div className="relative" onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && closeList()}>
      <input
        ref={inputRef}
        id={id}
        name={name}
        value={value}
        onChange={handleInputChange}
        onFocus={() => setIsOpen(true)}
        onKeyDown={handleInputKeyDown}
        role="combobox"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        aria-autocomplete="list"
        aria-activedescendant={activeIndex >= 0 ? `${listboxId}-${activeIndex}` : undefined}
        autoComplete="off"
        placeholder={placeholder}
        className={inputClasses}
      />
      <button
        type="button"
        tabIndex={-1}
        aria-label={isOpen ? 'Hide services' : 'Show services'}
        onClick={handleToggleClick}
        className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-ink/55 transition-colors hover:bg-paper hover:text-ink"
      >
        <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>

      {isOpen && (
        <ul
          id={listboxId}
          role="listbox"
          onMouseDown={(event) => event.preventDefault()}
          className="absolute left-0 right-0 top-full z-30 mt-2 max-h-64 overflow-y-auto rounded-xl bg-white p-1.5 shadow-xl ring-1 ring-ink/10"
        >
          {visibleOptions.length === 0 ? (
            <li className="px-3 py-2.5 text-sm text-muted">No match — we will use “{value.trim()}” as you typed it.</li>
          ) : (
            visibleOptions.map((option, index) => {
              const isSelected = option === value;
              return (
                <li
                  key={option}
                  id={`${listboxId}-${index}`}
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => selectOption(option)}
                  onMouseEnter={() => setActiveIndex(index)}
                  className={`flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                    index === activeIndex ? 'bg-paper text-ink' : 'text-ink/80'
                  } ${isSelected ? 'font-semibold text-ink' : ''}`}
                >
                  {option}
                  {isSelected && <Check className="h-4 w-4 shrink-0 text-brand-green" aria-hidden="true" />}
                </li>
              );
            })
          )}
        </ul>
      )}
    </div>
  );
}
