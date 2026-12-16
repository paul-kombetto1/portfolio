interface EmphProps {
  text: string;
  emClassName?: string;
}

export function Emph({ text, emClassName = "text-[#2563EB]" }: EmphProps) {
  if (!text.includes("*")) {
    return <>{text}</>;
  }

  const parts = text.split(/(\*[^*]+\*)/g);

  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
          return (
            <em
              key={index}
              className={`font-serif italic font-normal tracking-normal ${emClassName}`}
            >
              {part.slice(1, -1)}
            </em>
          );
        }
        return part;
      })}
    </>
  );
}
