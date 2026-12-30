/** Plain text. The decoding effect is gone; the name stays so callers don't change. */
export default function ScrambleText({ text, className }: { text: string; className?: string }) {
  return <span className={className}>{text}</span>;
}
