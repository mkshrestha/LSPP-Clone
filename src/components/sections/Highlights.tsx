const TILES = [
  { src: '/images/highlights/1.jpg', span: 'col-span-2 row-span-2', height: 'min-h-[34rem]' },
  { src: '/images/highlights/2.jpg', span: 'col-span-1', height: 'h-64' },
  { src: '/images/highlights/3.jpg', span: 'col-span-1', height: 'h-64' },
  { src: '/images/highlights/4.JPG', span: 'col-span-1', height: 'h-64' },
  { src: '/images/highlights/7.jpg  ', span: 'col-span-1', height: 'h-64' },
  { src: '/images/highlights/6.JPG', span: 'col-span-2', height: 'h-96' },
  { src: '/images/highlights/5.JPG', span: 'col-span-2 row-span-2', height: 'min-h-[34rem]' },
  { src: '/images/highlights/8.JPG', span: 'col-span-2', height: 'h-96' },
]

export default function Highlights() {
  return (
    <section className="py-24 bg-background">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <h2 className="font-headline-lg text-headline-lg mb-12 text-center">
          Some nostalgic memo<span className="text-primary italic">REELs...</span>
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {TILES.map((tile, i) => (
            <div key={i} className={`${tile.span} ${tile.height}`}>
              <img
                src={tile.src}
                alt={`Highlight ${i + 1}`}
                className="w-full h-full object-cover rounded-2xl hover:scale-[1.02] transition-standard"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}