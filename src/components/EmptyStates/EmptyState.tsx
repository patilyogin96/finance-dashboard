import { Card, CardContent } from "../ui/card";
import { Inbox } from "lucide-react";

interface EmptyStateProps {
  message?: string;
  description?: string;
}

export default function EmptyState({
  message = "No Data Found",
  description = "There’s nothing here yet.",
}: EmptyStateProps) {
  return (
    <Card className="border-none shadow-none bg-transparent">
      <CardContent className="py-16 text-center flex flex-col items-center">
        <Inbox className="size-12 opacity-60" />
        <h3 className="mt-4 text-lg font-semibold">{message}</h3>
        <p className="text-sm text-gray-500 mt-1">{description}</p>
      </CardContent>
    </Card>
  );
}
