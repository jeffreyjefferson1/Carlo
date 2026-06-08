import { NavbarLayout } from "@/components/layouts/navbar-layout";

const Layout = async ({children} : {children:React.ReactNode; }) => {

    return (
        <NavbarLayout>
            {children}
        </NavbarLayout>
    )
}

export default Layout