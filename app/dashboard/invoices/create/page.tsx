import Form from '@/app/ui/invoices/create-form'
import Breadcrumbs from '@/app/ui/invoices/breadcrumbs'
import { fetchCustomers } from '@/app/lib/data'

// Server Component fetchs customers and passes it to the "form" component
// when create invoice is clicked, you go to the page and there is dropdown with list of customers and other input elements
export default async function Page() {
    const customers = await fetchCustomers();

    return (
        <main>
            <Breadcrumbs 
                breadcrumbs={[
                    { label: 'Invoices', href: '/dashboard/invoices' },
                    {
                        label: 'Create Invoice',
                        href: '/dashboard/invoices/create',
                        active: true,
                    },
                ]}>
            </Breadcrumbs>
            <Form customers={customers} />
        </main>
    )
}

import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Create New Invoice',
};