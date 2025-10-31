import type { WorldHeritageSite } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { MapPin } from 'lucide-react';

type SiteCardProps = {
  site: WorldHeritageSite;
};

export default function SiteCard({ site }: SiteCardProps) {
  const image = PlaceHolderImages.find((img) => img.id === site.imageId);

  return (
    <Link href={`/sites/${site.id}`} className="group block">
      <Card className="h-full overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl hover:border-primary/50 hover:-translate-y-1">
        <div className="relative h-48 w-full">
          {image && (
            <Image
              src={image.imageUrl}
              alt={site.name}
              width={600}
              height={400}
              className="object-cover w-full h-full"
              data-ai-hint={image.imageHint}
            />
          )}
        </div>
        <CardHeader>
          <CardTitle className="font-headline text-lg">{site.name}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4" />
            <span>{site.location}</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
