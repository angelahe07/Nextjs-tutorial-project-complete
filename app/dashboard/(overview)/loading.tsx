// any UI added to this file wil be embedded as part of the static file and sent first
// loading.tsx is a level higher than /invoices/page.tsx and /customers/page.tsx etc so it's also applied to those pages

import DashboardSkeleton from "../../ui/skeletons"
export default function Loading() {
    return <DashboardSkeleton></DashboardSkeleton>
}

// moving loading.tsx and page.tsx into (overview) folder allows loading.tsx to only be applied to dashboard overview page
// can also use route groups to separate application into sections or by teams 