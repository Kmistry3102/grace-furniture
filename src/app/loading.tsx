import { Mark } from "@/components/brand";

export default function Loading() {
  return (
    <div role="status" className="flex items-center justify-center py-24">
      <Mark className="loading-mark h-14 w-14" aria-label="Loading" />
    </div>
  );
}
