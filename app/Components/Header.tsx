import { HeaderIcons } from "./header-icons"
import HeaderLogo from "./header-logo"
import Navigation from "./navigation"

export const Header = () => {
    return (
        <header className="bg-linear-to-l from-blue-700 via-indigo-500 to-purple-700 text-white p-4 w-full">
            <div className="flex items-center justify-between ">
            <HeaderLogo />
            <Navigation/>
            <HeaderIcons/> 
            </div>
        </header>
    )
}