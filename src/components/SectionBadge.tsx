export default function SectionBadge({ text }: { text: string }) {
  return <div className="museum-glass rounded-full px-4 py-1.5 text-xs font-medium font-body inline-block mb-6 tracking-wider uppercase" style={{ color: 'hsl(35,28%,88%)' }}>{text}</div>
}
