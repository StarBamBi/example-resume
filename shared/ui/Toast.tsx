"use client";

interface ToastProps {
  message: string;
  open: boolean;
}

export default function Toast({ message, open }: ToastProps) {
  if (!open) return null;

  return (
    <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded bg-black px-4 py-2 text-sm text-white shadow">
      {message}
    </div>
  );
}
