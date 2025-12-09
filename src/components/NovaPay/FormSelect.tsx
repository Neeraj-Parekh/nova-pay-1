import { cn } from "@/lib/utils";
import { SelectHTMLAttributes, forwardRef } from "react";

interface FormSelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  icon?: string;
  options: { value: string; label: string }[];
}

const FormSelect = forwardRef<HTMLSelectElement, FormSelectProps>(
  ({ label, icon, options, className, id, ...props }, ref) => {
    return (
      <div className="space-y-2">
        <label
          htmlFor={id}
          className="block text-sm font-medium text-muted-foreground"
        >
          {icon && <span className="mr-2">{icon}</span>}
          {label}
        </label>
        <select
          ref={ref}
          id={id}
          className={cn(
            "w-full px-4 py-3 rounded-lg",
            "bg-secondary/50 border border-border",
            "text-foreground",
            "focus:outline-none focus:border-primary/50 input-glow",
            "transition-all duration-200",
            "cursor-pointer appearance-none",
            "bg-[url('data:image/svg+xml;charset=UTF-8,%3csvg%20xmlns%3d%22http%3a%2f%2fwww.w3.org%2f2000%2fsvg%22%20width%3d%2224%22%20height%3d%2224%22%20viewBox%3d%220%200%2024%2024%22%20fill%3d%22none%22%20stroke%3d%22%2394a3b8%22%20stroke-width%3d%222%22%20stroke-linecap%3d%22round%22%20stroke-linejoin%3d%22round%22%3e%3cpolyline%20points%3d%226%209%2012%2015%2018%209%22%3e%3c%2fpolyline%3e%3c%2fsvg%3e')] bg-[right_1rem_center] bg-no-repeat",
            className
          )}
          {...props}
        >
          <option value="" className="bg-card">Select an option</option>
          {options.map((option) => (
            <option key={option.value} value={option.value} className="bg-card">
              {option.label}
            </option>
          ))}
        </select>
      </div>
    );
  }
);

FormSelect.displayName = "FormSelect";

export default FormSelect;
