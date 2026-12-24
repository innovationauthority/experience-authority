export function Horizon({ size = 48 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 64 64">
      <path
        fill="#fa4b1a"
        d="M1 42A31 31 0 0 1 41.3 12.43L22.5 42ZM48.25 15.6A31 31 0 0 1 63 42H32.1ZM1 48H18.7L13 57H1ZM28.3 48H63V57H22.6Z"
      />
    </svg>
  );
}
