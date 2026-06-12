import {Card} from '@/app/ui/dashboard/cards';
import RevenueChart from '../../ui/dashboard/revenue-chart';
import LatestInvoices from '../../ui/dashboard/latest-invoices';
import { lusitana } from '@/app/ui/fonts';
import CardWrapper from '@/app/ui/dashboard/cards';

// import needed to fetch data for RevenueChart
// To get Lastest Invoices, use SQL query to fetch the last 5 invoices from data.ts
// need to fetch data for the Card components
import { fetchCardData } from '../../lib/data';

// async server component, allows us to use await to fetch data
// 3 components that recieve data: Card, RevenueChart, LatestInvoices

// can Strem specific components using React Suspense
import { Suspense } from 'react';
// RevenueChartSkeleton used as fallback component
import { RevenueChartSkeleton } from '@/app/ui/skeletons';
import { LatestInvoicesSkeleton } from '@/app/ui/skeletons';
import { CardSkeleton } from '@/app/ui/skeletons';

export default async function Page() {
    // call fetch data
    // const revenue = await fetchRevenue();
    // const latestInvoices = await fetchLatestInvoices();
    const card = await fetchCardData();
    const totalPaidInvoices = card.totalPaidInvoices
    const totalPendingInvoices = card.totalPendingInvoices
    const numberOfInvoices = card.numberOfInvoices
    const numberOfCustomers = card.numberOfCustomers
    return (
        <main>
            <h1 className={`${lusitana.className} mb-4 text-xl md:text-2xl`}>
                Dashboard
            </h1>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {/* <Card title="Collected" value = {totalPaidInvoices} type = "collected"/>
                <Card title="Pending" value = {totalPendingInvoices} type = "pending"/>
                <Card title="Total Invoices" value = {numberOfInvoices} type = "invoices"/>
                <Card title = "Total Customers" value = {numberOfCustomers} type = "customers"/> */}
                <Suspense fallback={<CardSkeleton/>}>
                    <CardWrapper />
                </Suspense>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-4 lg:grid-cols-8">
                {/* component file is app/ui/dashboard/revenue-chart.tsx */}
                {/* <RevenueChart revenue={revenue} /> */}
                <Suspense fallback={<RevenueChartSkeleton />}>
                    <RevenueChart />
                </Suspense>
                {/* <LatestInvoices latestInvoices={latestInvoices} /> */}
                <Suspense fallback={<LatestInvoicesSkeleton/>}>
                    <LatestInvoices />
                </Suspense>
            </div>
        </main>
    );
}

