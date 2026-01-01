import Link from "next/link"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="font-serif text-2xl font-semibold tracking-tight">
            ATELIER MODE
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link href="#about" className="text-sm tracking-wide hover:text-accent transition-colors">
              ABOUT
            </Link>
            <Link href="#philosophy" className="text-sm tracking-wide hover:text-accent transition-colors">
              PHILOSOPHY
            </Link>
            <Link href="#collection" className="text-sm tracking-wide hover:text-accent transition-colors">
              COLLECTION
            </Link>
            <Link href="#contact" className="text-sm tracking-wide hover:text-accent transition-colors">
              CONTACT
            </Link>
          </nav>

          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  )
}
