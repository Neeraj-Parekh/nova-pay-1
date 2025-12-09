import { cn } from "@/lib/utils";

interface MessageDisplayProps {
  error?: string | null;
  success?: string | null;
}

const MessageDisplay = ({ error, success }: MessageDisplayProps) => {
  return (
    <div className="space-y-3">
      {/* Error Message Container - ID for automation */}
      <div
        id="error"
        className={cn(
          "rounded-lg p-4 border transition-all duration-300",
          error
            ? "bg-destructive/10 border-destructive/30 text-destructive animate-scale-in"
            : "hidden"
        )}
      >
        {error && (
          <div className="flex items-center gap-2">
            <span>❌</span>
            <span className="text-sm font-medium">{error}</span>
          </div>
        )}
      </div>

      {/* Success Message Container - ID for automation */}
      <div
        id="success"
        className={cn(
          "rounded-lg p-4 border transition-all duration-300",
          success
            ? "bg-success/10 border-success/30 text-success animate-scale-in"
            : "hidden"
        )}
      >
        {success && (
          <div className="flex items-center gap-2">
            <span>✅</span>
            <span className="text-sm font-medium">{success}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default MessageDisplay;
