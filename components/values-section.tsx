export function ValuesSection() {
  const values = [
    {
      number: "01",
      title: "장인정신",
      description:
        "모든 제품은 숙련된 장인들의 손길을 거쳐 완성됩니다. 섬세한 디테일과 완벽한 마감으로 최상의 품질을 보장합니다.",
    },
    {
      number: "02",
      title: "지속가능성",
      description:
        "친환경 소재와 윤리적 생산 과정을 통해 지속 가능한 패션의 미래를 만들어갑니다. 책임감 있는 럭셔리를 추구합니다.",
    },
    {
      number: "03",
      title: "혁신적 디자인",
      description:
        "전통적 실루엣과 현대적 감각의 조화로 시대를 앞서가는 디자인을 선보입니다. 독창성과 우아함을 동시에 담아냅니다.",
    },
  ]

  return (
    <section id="philosophy" className="py-32 px-6 bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 max-w-3xl">
          <p className="text-sm tracking-widest text-muted-foreground mb-4">OUR VALUES</p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light leading-tight text-balance">
            우리가 추구하는
            <br />
            <span className="font-medium">가치와 철학</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-12 lg:gap-16">
          {values.map((value) => (
            <div key={value.number} className="space-y-4">
              <div className="text-6xl font-serif font-light text-accent/40">{value.number}</div>
              <h3 className="text-2xl font-serif font-medium">{value.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
