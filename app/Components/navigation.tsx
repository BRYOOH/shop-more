"use client";
import { usePathname } from "next/navigation";
import NavButton from "./nav-button"

const links =[
       { 
        name: "Home",
        href: "/"
        },
        { 
        name: "Shop",
        href: "/shop"
        },
        { 
        name: "Contact",
        href: "/contact"
        },
        { 
        name: "Orders",
        href: "/orders"
        },
    ];

export default function Navigation() {
  const pathname = usePathname();
  return (
    <div className="flex item-center gap-6 font-bold">
        {links.map((link) =>(
            <NavButton key={link.name} 
            href={link.href} 
            name={link.name} 
            isActive={pathname === link.href} />
        ))}
    </div>
  )
}
