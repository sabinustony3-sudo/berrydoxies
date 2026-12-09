import { ImageIcon, PawPrint } from "lucide-react";
export function Photo({
  src,
  label,
  className = "",
}: {
  src?: string;
  label: string;
  className?: string;
}) {
  return (
    <div className={`photo ${className}`}>
      {src ? (
        <img
          src={src}
          alt={label}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.hidden = true;
            e.currentTarget.parentElement?.classList.add("photo-error");
          }}
        />
      ) : null}
      <div className={`photo-placeholder ${src ? "photo-fallback" : ""}`}>
        <PawPrint strokeWidth={1} />
        <span>{label}</span>
        <small>PHOTO TO COME</small>
      </div>
    </div>
  );
}
