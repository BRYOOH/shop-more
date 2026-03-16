import { Button } from "@/components/ui/button"
import { Moon, Search, ShieldUser, ShoppingCart } from "lucide-react"

export const HeaderIcons = () => {
  return (
    <div className="flex items-center gap-10 hover:cursor-pointer">
      <ShieldUser />
      <ShoppingCart />
      <Moon />
      <Search />
      <Button variant="ghost" size="lg" className="bg-[#5b21b6] text-base font-bold">
       Log out
      </Button>
    </div>
  )
}
