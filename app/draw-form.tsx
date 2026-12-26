import { STREAMING_SERVICES } from "@/lib/streaming-services";

interface DrawFormProps {
  buttonLabel: string;
  selectedService?: string;
}

export function DrawForm({ buttonLabel, selectedService }: DrawFormProps) {
  return (
    <form action="/sortear" className="flex flex-wrap items-center gap-3">
      <select
        key={selectedService}
        name="streaming"
        aria-label="Streaming"
        defaultValue={selectedService ?? ""}
        className="h-12 rounded-lg border border-neutral-300 bg-white px-3"
      >
        <option value="">Qualquer streaming</option>
        {STREAMING_SERVICES.map((service) => (
          <option key={service.slug} value={service.slug}>
            {service.name}
          </option>
        ))}
      </select>
      <button className="h-12 cursor-pointer rounded-lg bg-neutral-900 px-6 font-medium text-white hover:bg-neutral-700">
        {buttonLabel}
      </button>
    </form>
  );
}
