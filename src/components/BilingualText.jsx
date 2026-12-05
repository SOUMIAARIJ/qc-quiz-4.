export default function BilingualText({
  value,
  enClassName = "",
  arClassName = "",
  className = "",
  as: Tag = "div",
}) {
  const parts =
    typeof value === "string"
      ? (() => {
          const idx = value.indexOf("|");
          if (idx === -1) return { en: value.trim(), ar: "" };
          return {
            en: value.slice(0, idx).trim(),
            ar: value.slice(idx + 1).trim(),
          };
        })()
      : value;

  if (!parts.ar) {
    return (
      <Tag className={`${className} ${enClassName}`.trim()}>{parts.en}</Tag>
    );
  }

  return (
    <Tag className={className}>
      <span lang="en" dir="ltr" className={`block ${enClassName}`.trim()}>
        {parts.en}
      </span>
      <span lang="ar" dir="rtl" className={`block text-right ${arClassName}`.trim()}>
        {parts.ar}
      </span>
    </Tag>
  );
}
