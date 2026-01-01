import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-20">
      <div className="max-w-5xl mx-auto text-center">
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-light leading-tight mb-8 text-balance">
          시대를 초월한
          <br />
          <span className="font-medium">우아함의 재정의</span>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed">
          ATELIER MODE는 현대적 감각과 전통적 장인정신을 결합하여
          <br className="hidden md:block" />
          진정한 럭셔리의 의미를 재해석합니다
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-base">
            컬렉션 둘러보기
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button size="lg" variant="outline" className="px-8 py-6 text-base bg-transparent">
            브랜드 스토리
          </Button>
        </div>
      </div>
    </section>
  )
}
