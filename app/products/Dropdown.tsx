"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { Check, ChevronDown } from "lucide-react";

type DropdownProps = {
  label: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
};

export default function Dropdown({ label, options, value, onChange }: DropdownProps) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const search = useRef({ text: "", time: 0 });
  const selected = options.findIndex((item) => item.value === value);
  const [active, setActive] = useState<number | null>(null);
  const [above, setAbove] = useState(false);
  const open = active !== null;

  useEffect(() => {
    if (!open) return;
    function dismiss(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setActive(null);
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);

  useEffect(() => {
    if (active === null) return;
    const panel = list.current;
    const row = panel?.children[active] as HTMLElement | undefined;
    if (!panel || !row) return;
    if (row.offsetTop < panel.scrollTop) panel.scrollTop = row.offsetTop;
    else if (row.offsetTop + row.offsetHeight > panel.scrollTop + panel.clientHeight) {
      panel.scrollTop = row.offsetTop + row.offsetHeight - panel.clientHeight;
    }
  }, [active]);

  function show(index: number) {
    const rect = root.current?.getBoundingClientRect();
    if (rect) {
      const below = window.innerHeight - rect.bottom;
      setAbove(below < Math.min(window.innerHeight * 0.45, options.length * 44 + 10) + 8 && rect.top - 72 > below);
    }
    search.current.text = "";
    setActive(index);
  }

  function choose(index: number) {
    onChange(options[index].value);
    setActive(null);
  }

  function handleKey(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const last = options.length - 1;
    switch (event.key) {
      case "ArrowDown":
      case "ArrowUp":
        if (active === null) show(selected);
        else setActive(Math.max(0, Math.min(last, active + (event.key === "ArrowDown" ? 1 : -1))));
        break;
      case "Home":
      case "End":
        show(event.key === "Home" ? 0 : last);
        break;
      case "Enter":
      case " ":
        if (active === null) show(selected);
        else choose(active);
        break;
      case "Escape":
        if (!open) return;
        setActive(null);
        break;
      default: {
        if (event.key.length !== 1) return;
        const now = Date.now();
        const prefix = now - search.current.time < 600 ? search.current.text : "";
        const text = prefix + event.key.toLowerCase();
        const match = options.findIndex((item) => item.label.toLowerCase().startsWith(text));
        if (match !== -1) show(match);
        search.current = { text, time: now };
      }
    }
    event.preventDefault();
  }

  return (
    <div ref={root} className="relative text-[13px]">
      <button
        type="button"
        role="combobox"
        aria-label={label}
        aria-expanded={open}
        aria-controls={id}
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        onClick={() => open ? setActive(null) : show(selected)}
        onBlur={() => setActive(null)}
        onKeyDown={handleKey}
        className="flex w-full items-center justify-between gap-2 border-b border-black/20 pb-3 text-left transition-colors hover:border-black/60 focus-visible:outline-1 focus-visible:outline-offset-4"
      >
        {options[selected]?.label}
        <ChevronDown aria-hidden size={16} strokeWidth={1.5}
          className={`shrink-0 transition-transform duration-200 motion-reduce:transition-none ${open ? "rotate-180" : ""}`} />
      </button>
      <ul
        ref={list}
        id={id}
        role="listbox"
        aria-label={label}
        inert={!open}
        onMouseDown={(event) => event.preventDefault()}
        className={`absolute inset-x-0 z-30 max-h-[min(23rem,45dvh)] overflow-y-auto overscroll-contain [scrollbar-width:thin] [scrollbar-color:#17171455_transparent] [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-black/30 border border-black/10 bg-[#f1eee7] py-1 shadow-lg shadow-black/10 transition-[opacity,translate] duration-200 ease-out motion-reduce:transition-none ${
          above ? "bottom-full mb-2" : "top-full mt-2"
        } ${open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-1 opacity-0"}`}
      >
        {options.map((item, index) => (
          <li
            key={item.value}
            id={`${id}-${index}`}
            role="option"
            aria-selected={index === selected}
            onClick={() => choose(index)}
            className={`flex min-h-11 cursor-pointer items-center justify-between gap-2 px-4 transition-colors hover:bg-black/5 ${
              active === index ? "bg-[#e5e1d8]" : ""
            } ${index === selected ? "font-medium" : "text-black/70"}`}
          >
            {item.label}
            {index === selected && <Check aria-hidden size={15} strokeWidth={1.5} />}
          </li>
        ))}
      </ul>
    </div>
  );
}
