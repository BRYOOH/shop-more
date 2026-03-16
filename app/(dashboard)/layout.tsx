import { Footer } from "../Components/Footer";
import { Header } from "../Components/Header";

type Props = {
    children: React.ReactNode;
}

const DashboardLayout = ({children}: Props) => {
    return (
        <>
        <Header />
        <main className="w-full">
        {children}
        </main>
        <Footer/>
        </>
    )
}

export default DashboardLayout;