const defaultWords = ['Football', 'Basketball', 'Video Analysis', 'Tactics', 'Youth Development', 'Performance']

export function ScrollMarquee({
  words = defaultWords,
  reverse = false,
}: {
  words?: string[]
  reverse?: boolean
}) {
  const sequence = [...words, ...words, ...words]

  return (
    <div className="overflow-hidden border-y border-border py-5" aria-hidden="true">
      <div
        data-marquee={reverse ? 'reverse' : 'forward'}
        className={`flex w-max items-center gap-8 whitespace-nowrap ${reverse ? '-ml-[60vw]' : ''}`}
      >
        {sequence.map((word, i) => (
          <span key={i} className="flex items-center gap-8">
            <span
              className={`font-display text-5xl uppercase leading-none md:text-7xl ${
                i % 2 ? 'marquee-outline' : 'text-foreground'
              }`}
            >
              {word}
            </span>
            <span className="size-2.5 rounded-full bg-primary" />
          </span>
        ))}
      </div>
    </div>
  )
}
