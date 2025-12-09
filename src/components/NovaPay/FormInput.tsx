import { cn } from "@/lib/utils";
import { InputHTMLAttributes, forwardRef } from "react";

interface FormInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  icon?: string;
}

const FormInput = forwardRef<HTMLInputElement, FormInputProps>(
  ({ label, icon, className, id, ...props }, ref) => {
    return (
      <div className="space-y-2">
        <label
          htmlFor={id}
          className="block text-sm font-medium text-muted-foreground"
        >
          {icon && <span className="mr-2">{icon}</span>}
          {label}
        </label>
        <input
          ref={ref}
          id={id}
          className={cn(
            "w-full px-4 py-3 rounded-lg",
            "bg-secondary/50 border border-border",
            "text-foreground placeholder:text-muted-foreground",
            "focus:outline-none focus:border-primary/50 input-glow",
            "transition-all duration-200",
            className
          )}
          {...props}
        />
      </div>
    );
  }
);

FormInput.displayName = "FormInput";

export default FormInput;
