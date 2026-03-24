import { AlertCircle } from 'lucide-react';

interface PermissionWarningProps {
  message: string;
}

export function PermissionWarning({ message }: PermissionWarningProps) {
  return (
    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex items-start gap-3">
      <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
      <div>
        <p className="text-sm text-yellow-800">{message}</p>
      </div>
    </div>
  );
}
