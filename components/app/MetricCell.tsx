interface MetricCellProps {
  label: string;
  value: string;
}

export function MetricCell({ label, value }: MetricCellProps) {
  return (
    <div className="rounded-[12px] bg-surface/60 border border-border px-4 py-3.5">
      <p className="text-[12px] text-muted">{label}</p>
      <p className="text-[15px] text-white mt-1 truncate">{value}</p>
    </div>
  );
}
