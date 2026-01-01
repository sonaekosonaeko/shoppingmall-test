import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Link from "next/link"

export default function RecruitmentPage() {
  return (
    <main className="min-h-screen">
      <Header />
      
      <section className="pt-32 pb-20 px-6 bg-gradient-to-b from-background to-muted/20">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <h1 className="font-serif text-5xl md:text-6xl font-semibold mb-4 text-center">
              채용정보
            </h1>
            <p className="text-center text-muted-foreground text-lg">
              ATELIER MODE와 함께 성장할 인재를 찾습니다
            </p>
          </div>

          <div className="bg-card rounded-lg shadow-lg p-8 md:p-12 space-y-8">
            <div className="border-b pb-6">
              <h2 className="font-serif text-3xl font-semibold mb-2">MD (Merchandiser) 채용</h2>
              <p className="text-muted-foreground">럭셔리 패션 브랜드의 상품 기획 및 매출 관리 담당</p>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <span className="w-1 h-6 bg-primary"></span>
                  주요 업무
                </h3>
                <ul className="space-y-2 text-muted-foreground ml-4">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>시즌별 컬렉션 기획 및 상품 라인업 구성</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>해외 브랜드와의 바잉 및 상품 발주 관리</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>매출 분석 및 재고 관리 최적화</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>매장별 상품 배분 및 판매 전략 수립</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>트렌드 분석 및 시장 조사</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <span className="w-1 h-6 bg-primary"></span>
                  자격 요건
                </h3>
                <ul className="space-y-2 text-muted-foreground ml-4">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>패션/럭셔리 브랜드 MD 경력 3년 이상</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>해외 브랜드 바잉 경험 우대</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Excel, 데이터 분석 도구 활용 능력</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>영어 의사소통 가능 (비즈니스 레벨)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>럭셔리 패션 트렌드에 대한 깊은 이해</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>책임감과 커뮤니케이션 능력</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <span className="w-1 h-6 bg-primary"></span>
                  우대 사항
                </h3>
                <ul className="space-y-2 text-muted-foreground ml-4">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>해외 유학 또는 근무 경험</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>럭셔리 브랜드 MD 경력 5년 이상</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>패션 관련 학과 전공</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>다국어 능력 (중국어, 일본어 등)</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <span className="w-1 h-6 bg-primary"></span>
                  근무 조건
                </h3>
                <ul className="space-y-2 text-muted-foreground ml-4">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>근무지: 서울시 강남구 청담동</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>근무형태: 정규직 (수습 3개월)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>급여: 경력에 따라 협의</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>복리후생: 4대보험, 퇴직금, 연차, 교육비 지원</span>
                  </li>
                </ul>
              </div>

              <div className="pt-6 border-t">
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <span className="w-1 h-6 bg-primary"></span>
                  지원 방법
                </h3>
                <div className="bg-muted/50 rounded-lg p-6 space-y-3">
                  <p className="text-muted-foreground">
                    이력서와 자기소개서를 아래 이메일로 보내주세요.
                  </p>
                  <p className="font-medium">
                    이메일: <a href="mailto:hr@ateliermode.kr" className="text-primary hover:underline">hr@ateliermode.kr</a>
                  </p>
                  <p className="text-sm text-muted-foreground">
                    제목: [MD 채용] 이름_지원
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-8 flex gap-4">
              <Link 
                href="/" 
                className="px-6 py-3 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
              >
                홈으로 돌아가기
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

