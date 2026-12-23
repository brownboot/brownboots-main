type HoneypotFieldProps = {
  id: string;
  value: string;
  onChange: (value: string) => void;
};

export function isHoneypotTriggered(value: string): boolean {
  return value.trim().length > 0;
}

export function HoneypotField({ id, value, onChange }: HoneypotFieldProps) {
  return (
    <div
      aria-hidden="true"
      className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden"
    >
      <label htmlFor={id}>Company website</label>
      <input
        id={id}
        type="text"
        name="company_website"
        tabIndex={-1}
        autoComplete="off"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}
