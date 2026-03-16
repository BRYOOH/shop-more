import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowDownLeftSquare } from "lucide-react"
import Image from "next/image"

export const Offers = () => {
  return (
    <div className="flex items-center justify-center">
           <Card className="border-tertiary">
            <CardContent>
                <div className="flex items-center gap-10">
                    <Image src="/offers.avif" alt="" height={500} width={500}/>
                    <div className="flex flex-col gap-10 items-center">
                      <h1 className="text-3xl font-extrabold text-tertiary">Offers <hr className="border-2"/></h1>
                      <span className="max-w-87 text-right text-lg">Check out our popular collections below with exquisite limited offers. Grab yours when stocks are available!</span>
                      <Button variant="destructive" size="lg" className="cursor-pointer bg-primary">
                        Explore Now <ArrowDownLeftSquare className="ml-2"/>
                      </Button>
                    </div>
                </div>
            </CardContent>
           </Card>
        </div>
  )
}
