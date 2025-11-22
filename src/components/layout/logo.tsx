import { Orbit } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Logo({ className }: { className?: string }) {
  return (
    <a href="#home" className={cn("flex items-center gap-2 group", className)}>
      <div className="relative w-8 h-8">
        <Orbit className="w-8 h-8 text-primary transition-transform duration-500 group-hover:rotate-180" />
        <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-primary">360°</span>
      </div>
      <span className="font-headline text-xl font-bold text-foreground whitespace-nowrap">Ojas Digitalis</span>
    </a>
  );
}
