import {
  Card,
  CardContent,
} from "@/components/ui/card"

import { NewCollections } from "@/app/Components/new-collections";
import { PopularCollections } from "@/app/Components/popular-collections";


export default function Home() {
  return (
   <div className="w-full p-8">
     <div className="flex flex-col items-center justify-center ">
      <Card className=" w-full bg-[url('/background.jpg')] flex items-end justify-center h-[70vh] bg-contain bg-center">
        <CardContent>
          <div className="flex items-center justify-end">
            <div className="font-bold text-[75px] text-right text-white max-w-[120vh]">Welcome to our store! Lets explore our latest collections.</div>
          </div>
        </CardContent>
      </Card>
      <NewCollections/>
      <PopularCollections/>
     </div>
   </div>
  );
}
