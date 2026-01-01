import Link from "next/link"

export function Footer() {
  return (
    <footer id="contact" className="bg-primary text-primary-foreground py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <h3 className="font-serif text-3xl font-semibold mb-6">ATELIER MODE</h3>
            <p className="text-primary-foreground/70 leading-relaxed mb-6 max-w-md">
              시대를 초월한 우아함과 현대적 감각을 선사하는 럭셔리 패션 하우스
            </p>
          </div>

          <div>
            <h4 className="font-medium mb-4 tracking-wide">MENU</h4>
            <ul className="space-y-3 text-primary-foreground/70">
              <li>
                <Link href="#about" className="hover:text-primary-foreground transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="#philosophy" className="hover:text-primary-foreground transition-colors">
                  Philosophy
                </Link>
              </li>
              <li>
                <Link href="#collection" className="hover:text-primary-foreground transition-colors">
                  Collection
                </Link>
              </li>
              <li>
                <Link href="/recruitment" className="hover:text-primary-foreground transition-colors">
                  채용정보
                </Link>
              </li>
              <li>
                <Link href="#contact" className="hover:text-primary-foreground transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium mb-4 tracking-wide">CONTACT</h4>
            <ul className="space-y-3 text-primary-foreground/70">
              <li>서울시 강남구</li>
              <li>청담동 123-45</li>
              <li>info@ateliermode.kr</li>
              <li>+82 2 1234 5678</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-primary-foreground/20 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/60">
          <p>© 2025 ATELIER MODE. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-primary-foreground transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-primary-foreground transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
