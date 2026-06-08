import AppNavbar from "../navbar/app-navbar"


export const NavbarLayout = ({children} : {children:React.ReactNode}) => {
    return (
        <main className="flex min-h-screen min-w-screen flex-col">
            <AppNavbar />
            <div className="w-full flex flex-1 max-w-7xl mx-auto">
                {children}
            </div>
        </main>
    )
}