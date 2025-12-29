import { Card, CardContent } from "../ui/card";
import { AlertTriangle } from "lucide-react";

interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
}

export default function ErrorState({
  message = "Something went wrong.",
  onRetry,
}: ErrorStateProps) {
  return (
    <Card className="border-none shadow-none bg-transparent">
      <CardContent className="py-16 text-center flex flex-col items-center">
        <AlertTriangle className="size-12 text-red-500" />
        <h3 className="mt-4 text-lg font-semibold text-red-600">{message}</h3>

        {onRetry && (
          <button
            className="mt-4 rounded-lg border px-4 py-2 text-sm hover:bg-gray-100 transition"
            onClick={onRetry}
          >
            Retry
          </button>
        )}
      </CardContent>
    </Card>
  );
}
