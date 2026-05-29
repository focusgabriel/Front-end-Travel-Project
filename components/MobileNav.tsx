import {
  Sheet,
  // SheetClose,
  SheetContent,
  // SheetDescription,
  // SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import Image from "next/image"
import { NAV_LINKS } from "@/constants"
import Link from "next/link"

const MobileNav = () => {

  return(
  <nav>
    <Sheet>
      <SheetTrigger>
        <Image src="/menu.svg" alt="menu" width={24} height={24} />
      </SheetTrigger>
      <SheetContent 
        side="right"
        className="transition-transform duration-500 ease-in-out transform data-[state=open]:translate-x-0 data-[state=closed]:translate-x-full"
      >
        <SheetHeader>
          <SheetTitle>
            <Image src="hilink-logo.svg" alt="logo" width={120} height={120} />
          </SheetTitle>
          <div className="mt-5 bg-black text-white w-[35%] flexCenter p-2 rounded-2xl gap-2 cursor-pointer">
            <Image 
              src="/user.svg" 
              alt="user" 
              height={20} 
              width={20} 
              // className="bg-black flexCenter "
              />
              Login
        </div>  

          <nav className="flex flex-col gap-4 mt-6 transition-all duration-500 ease-in-out">
            {
              <ul className='md:hidden mt-10'>
                {NAV_LINKS.map((link) => (
                    <Link href="{link.href}" key={link.key} className='regular-16 text-gray-50 flexCenter 
                        cursor-pointer pt-6 transition-all hover:font-bold'> 
                        {link.label}
                    </Link>
                ))}
              </ul>
            }
          </nav>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  </nav>
)

}

export default MobileNav