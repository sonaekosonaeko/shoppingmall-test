export function StorySection() {
  return (
    <section id="about" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div>
              <p className="text-sm tracking-widest text-muted-foreground mb-4">BRAND STORY</p>
              <h2 className="font-serif text-4xl md:text-5xl font-light leading-tight mb-6">
                전통과 혁신의
                <br />
                <span className="font-medium">완벽한 조화</span>
              </h2>
            </div>

            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p>
                2015년, 파리에서 시작된 ATELIER MODE는 유럽의 전통적인 재단 기술과 현대적인 디자인 감각을 결합한 럭셔리
                패션 하우스입니다.
              </p>
              <p>
                우리는 단순히 옷을 만드는 것이 아닌, 착용하는 이의 개성과 스토리를 담아내는 작품을 창조합니다. 최고급
                원단과 숙련된 장인들의 손끝에서 탄생하는 각각의 제품은 유일무이한 가치를 지닙니다.
              </p>
              <p>지속 가능성과 윤리적 생산을 최우선으로 하며, 패션 산업의 긍정적인 변화를 이끌어가고 있습니다.</p>
            </div>
          </div>

          <div className="relative h-[600px] bg-muted">
            <img src="/elegant-fashion-atelier-workspace-with-fabrics.jpg" alt="Atelier workspace" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  )
}
