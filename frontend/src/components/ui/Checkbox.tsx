import { X } from "../svg/X";

interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export function Checkbox ({ checked, onChange }: CheckboxProps) {
  return (
    <label className="inline-flex items-center gap-2 cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="peer hidden"
        id="customCheckbox"
      />
      <div className="w-5 h-5 rounded border-2 border-gray-300 flex items-center justify-center peer-checked:border-slate-600 peer-checked:bg-slate-600 transition text-white">
        {checked && <X />}
      </div>
    </label>
  );
}