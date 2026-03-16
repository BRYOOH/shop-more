import Image from 'next/image';
import Link from 'next/link';

export default function HeaderLogo() {
  return (
    <Link href="/">
      <div className="flex items-center gap-3">
          <Image src="/shopmore-logo.jpg" 
          width={48} 
          height={48} 
          alt="" className=" p-1 rounded-full"/>
          <h1 className="text-xl font-bold">Shop More</h1>
      </div>
    </Link>
    
  )
}
