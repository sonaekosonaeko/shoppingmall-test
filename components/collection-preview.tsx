export function CollectionPreview() {
  const collections = [
    {
      title: "2025 봄/여름",
      subtitle: "Essence of Spring",
      image: "/spring-fashion-collection-elegant-dress.jpg",
    },
    {
      title: "시그니처",
      subtitle: "Timeless Elegance",
      image: "/classic-elegant-fashion-coat.jpg",
    },
    {
      title: "에센셜",
      subtitle: "Modern Basics",
      image: "/minimalist-modern-fashion-essentials.jpg",
    },
  ]

  return (
    <section id="collection" className="py-32 px-6 bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 text-center max-w-3xl mx-auto">
          <p className="text-sm tracking-widest text-muted-foreground mb-4">COLLECTIONS</p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light leading-tight text-balance">컬렉션</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {collections.map((collection, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="relative overflow-hidden bg-muted mb-6 aspect-[3/4]">
                <img
                  src={collection.image || "/placeholder.svg"}
                  alt={collection.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-500" />
              </div>
              <div className="space-y-2">
                <p className="text-sm tracking-widest text-muted-foreground">{collection.subtitle}</p>
                <h3 className="text-2xl font-serif font-medium group-hover:text-accent transition-colors">
                  {collection.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
