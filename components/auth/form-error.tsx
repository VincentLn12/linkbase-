export function FormError({ message }: { message?: string }) {
  if (!message) {
    return null;
  }

  return (
    <p role="alert" className="rounded-input bg-danger-bg px-4 py-3 text-sm font-medium text-danger">
      {message}
    </p>
  );
}
