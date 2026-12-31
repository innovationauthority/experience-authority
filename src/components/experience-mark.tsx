export function ExperienceMark({
  height = 14,
  ink = "currentColor",
}: {
  height?: number;
  ink?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      width={(height * 111) / 129}
      height={height}
      viewBox="0 0 111 129"
    >
      <path fill={ink} d="M0 129L34 79L48 72L65 79L101 129H70L48 99L31 129Z" />
      <path fill="#fa4b1a" d="M0 29H30L48 55L111 0L65 79L48 102Z" />
    </svg>
  );
}
