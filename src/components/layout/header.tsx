import { HeritageIcon } from '@/components/icons';
import Link from 'next/link';

export default function Header() {
  return (
    <header className="py-4 px-6 border-b sticky top-0 bg-background/95 backdrop-blur-sm z-10">
      <div className="container mx-auto flex items-center gap-4">
        <Link href="/" className="flex items-center gap-2 text-primary">
          <HeritageIcon className="w-8 h-8" />
          <span className="text-xl font-bold font-headline">
            Heritage Watch
          </span>
        </Link>
      </div>
    </header>
  );
}
