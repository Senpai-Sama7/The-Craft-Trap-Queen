import Link from 'next/link';
import { cn } from '@/lib/utils';

const Logo = ({ className }: { className?: string }) => {
  return (
    <Link href="/">
      <h1 className={cn("font-headline text-2xl text-glow-primary tracking-widest", className)}>
        CRAFT TRAP QUEEN
      </h1>
    </Link>
  );
};

export default Logo;
