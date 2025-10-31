import SiteGallery from '@/components/site-gallery';

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      <section className="w-full py-20 md:py-32 lg:py-40 text-center bg-card border-b">
        <div className="container px-4 md:px-6">
          <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl font-headline text-primary">
            Heritage Watch
          </h1>
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl mt-4">
            Preserving our world heritage, one report at a time. Explore iconic
            sites and help protect them for future generations.
          </p>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 bg-background">
        <div className="container px-4 md:px-6">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-center font-headline">
            Explore World Heritage Sites
          </h2>
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-lg text-center mt-4 mb-12">
            Discover the stories and beauty of culturally significant locations
            across the globe.
          </p>
          <SiteGallery />
        </div>
      </section>
    </div>
  );
}
