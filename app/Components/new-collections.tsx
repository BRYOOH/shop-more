"use client";
import Image from "next/image"
import { motion } from "framer-motion"

import { 
    Card, 
    CardContent, 
    CardDescription, 
    CardHeader, 
    CardTitle } from "@/components/ui/card"

import {data} from "@/data/data"
import { Fragment } from "react/jsx-runtime";

export const NewCollections = () => {
  return (
    <div className=" w-full py-16 px-12">
      <div className="flex flex-col items-center justify-center">
      <Card className="border-tertiary">
        <CardHeader className="flex items-center gap-4 justify-center flex-col">
            <CardTitle className="text-3xl font-bold text-center text-tertiary">New Collections <hr className="border-2"/></CardTitle>
            <CardDescription className="text-center">
              Discover our latest arrivals and exclusive collections.
            </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-10">
           <div className="overflow-hidden flex w-full">
                <motion.div 
                transition={{
                    duration:10,
                    repeat:Infinity,
                    ease:"linear"

                }}
                animate={{
                    x:"-50%"
                }}
            
                className="flex gap-24 flex-none pr-24 items-center justify-around">
                    {Array.from({length:2}).map((_,index) =>(
                        <Fragment key={index}>
                            {data.map((item,index) =>(
                                <div key={index} className="flex flex-col gap-5 items-center">
                                    <Image src={item.image} alt={item.name} width={250} height={250} />
                                    <p className="font-medium text-base">{item.name}</p>
                                    <p className="text-sm">{item.price}</p>
                                </div>
                            ))}
                        </Fragment>
                    ))}
                </motion.div>
           </div>
           <div className="overflow-hidden flex w-full">
                <motion.div 
                transition={{
                    duration:10,
                    repeat:Infinity,
                    ease:"linear"

                }}
                animate={{
                    x:0
                }}
                initial={{x:"-50%"}}
                className="flex gap-24 flex-none items-center pl-24 justify-around">
                    {Array.from({length:2}).map((_,index) =>(
                        <Fragment key={index}>
                            {data.map((item) =>(
                                <div key={item.name} className="flex flex-col gap-5 items-center">
                                    <Image src={item.image} alt={item.name} width={250} height={250} />
                                    <p className="font-medium text-base">{item.name}</p>
                                    <p className="text-sm">{item.price}</p>
                                </div>
                            ))}
                        </Fragment>
                    ))}
                </motion.div>
           </div>
        </CardContent>
      </Card>
      </div>
    </div>
  )
}
