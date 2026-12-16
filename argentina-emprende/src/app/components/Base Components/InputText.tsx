export default function InputText({
  label,
  placeholder,
  width,
  description,
}: {
  label: string;
  placeholder: string;
  width?: string;
  description?: string;
}) {
  return (
    <div className={`flex flex-col gap-2 ${width}`}>
      <span className="text-dark font-bold text-body-sm">{label}</span>
      <input
        className="border border-gray rounded-sm px-2 py-3 text-body-sm text-gray-2"
        type="text"
        placeholder={placeholder}
      />
      {description && <p className="text-[12px] text-gray-2">{description}</p>}
    </div>
  );
}
