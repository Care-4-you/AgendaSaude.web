import React, { useState } from "react";

import { FilterPills } from "@/components/ui/filter-pills";
import { Plus } from "lucide-react";

interface FilterSpecialtyProps {
  options: string[];
  selectedOption: string;
  onChange: (option: string) => void;
  onAddOption: (option: string) => void;
}

/** Escolha da especialidade, com a opção de cadastrar uma nova na hora. */
export function FilterSpecialty({
  options,
  selectedOption,
  onChange,
  onAddOption
}: FilterSpecialtyProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [newOption, setNewOption] = useState("");

  const closeInput = () => {
    setNewOption("");
    setIsAdding(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") closeInput();

    if (e.key === "Enter" && newOption.trim() !== "") {
      onAddOption(newOption.trim());
      onChange(newOption.trim());
      closeInput();
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="font-poppins text-sm font-semibold text-agenda-saude-purple-200">
        Especialidade:
      </span>

      <FilterPills
        aria-label="Especialidade"
        options={options.map((option) => ({ value: option, label: option }))}
        value={selectedOption}
        onChange={onChange}
      />

      {isAdding ? (
        <input
          type="text"
          autoFocus
          aria-label="Nova especialidade"
          placeholder="Nova especialidade e Enter"
          value={newOption}
          onChange={(e) => setNewOption(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={() => newOption.trim() === "" && closeInput()}
          className="w-56 rounded-full border border-slate-300 bg-white px-4 py-1.5 font-poppins text-sm text-slate-700 outline-none focus:border-agenda-saude-purple-100"
        />
      ) : (
        <button
          type="button"
          onClick={() => setIsAdding(true)}
          className="flex items-center gap-1 rounded-full border border-dashed border-slate-300 px-4 py-1.5 font-poppins text-sm font-semibold text-slate-500 transition-colors hover:border-agenda-saude-purple-100 hover:text-agenda-saude-purple-100"
        >
          <Plus size={14} strokeWidth={2.5} />
          Adicionar
        </button>
      )}
    </div>
  );
}
