import { DashboardLayout } from "@/components/layouts/dashboard-layout";

const Layout = async ({
    children,
    params,
} : {
    children:React.ReactNode,
    params:Promise<{ orgId: string }>;
}) => {
    const { orgId } = await params;
    return (
        <DashboardLayout orgId={orgId}>
            {children}
        </DashboardLayout>
    )
}

export default Layout