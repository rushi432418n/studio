import { sites } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import ReportForm from '@/components/report-form';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { MapPin, CheckCircle2, XCircle } from 'lucide-react';

export default function SiteDetailPage({
  params,
}: {
  params: { siteId: string };
}) {
  const site = sites.find((s) => s.id === params.siteId);
  if (!site) {
    notFound();
  }
  const image = PlaceHolderImages.find((img) => img.id === site.imageId);

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="relative w-full h-[30vh] md:h-[50vh] rounded-lg overflow-hidden mb-8 shadow-lg">
        {image && (
          <Image
            src={image.imageUrl}
            alt={site.name}
            fill
            className="object-cover"
            data-ai-hint={image.imageHint}
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-0 left-0 p-6 md:p-8">
          <h1 className="text-3xl md:text-5xl font-bold text-white font-headline">
            {site.name}
          </h1>
          <div className="flex items-center gap-2 mt-2 text-lg text-gray-200">
            <MapPin className="w-5 h-5" />
            <span>{site.location}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">
                About {site.name}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-base/relaxed text-foreground/90">
                {site.longDescription}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">
                Visitor Guidelines
              </CardTitle>
              <CardDescription>
                Help us preserve this site for generations to come by following these rules.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="font-semibold flex items-center gap-2 text-lg text-green-700">
                  <CheckCircle2 className="w-5 h-5" />
                  Do&apos;s
                </h3>
                <ul className="space-y-2 list-disc list-inside text-foreground/90">
                  <li>Respect local customs and traditions.</li>
                  <li>Stay on designated paths and trails.</li>
                  <li>Dispose of your trash in proper bins.</li>
                  <li>Be quiet and considerate of other visitors.</li>
                  <li>Hire official guides for an authentic experience.</li>
                </ul>
              </div>
              <div className="space-y-4">
                <h3 className="font-semibold flex items-center gap-2 text-lg text-destructive">
                  <XCircle className="w-5 h-5" />
                  Don&apos;ts
                </h3>
                <ul className="space-y-2 list-disc list-inside text-foreground/90">
                  <li>Do not touch or lean on ancient structures.</li>
                  <li>Do not take photographs where it is prohibited.</li>
                  <li>Do not litter or leave any waste behind.</li>
                  <li>Do not buy artifacts or souvenirs from illegal vendors.</li>
                  <li>Do not feed or disturb the local wildlife.</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
        <div>
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle className="font-headline">Submit a Report</CardTitle>
              <CardDescription>
                Help us protect this site. If you&apos;ve noticed any issues,
                please let us know.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ReportForm siteId={site.id} />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

export function generateStaticParams() {
    return sites.map((site) => ({
        siteId: site.id,
    }));
}
