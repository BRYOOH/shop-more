import { Button } from "@/components/ui/button";
import Link from "next/link";
import { twMerge } from "tailwind-merge";

type Props = {
  href: string;
  name: string;
  isActive: boolean;
};

export default function NavButton({href,name,isActive}: Props) {
  return (
    <Button asChild
    size="lg"
    variant="outline"
    className={twMerge("w-full lg:w-auto justify-between font-normal hover:bg-white/20 hover:text-white border-none focus-visible::ring-offset-0 focus-visible:ring-transparent outline-none text-white focus:bg-white/20 transition", 
    isActive ? "bg-white/10 text-white" : "bg-transparent" )}>
      <Link href={href} className="lg:text-xl text-base">
      {name}
      </Link>
    </Button>
  )
}
