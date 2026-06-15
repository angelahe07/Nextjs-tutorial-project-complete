import Form from "../../../../ui/invoices/edit-form";
import Breadcrumbs from "../../../../ui/invoices/breadcrumbs";
import { fetchInvoiceById, fetchCustomers } from "@/app/lib/data";
import { notFound } from 'next/navigation';

// similar to /create invoice page, but it imports a different form from edit-form.tsx file
// creates a dynamic route by wrapping folder name in square brackets ([id]) since we don't know the exact segment name and want to create routes based on data

export default async function Page(props: { params: Promise<{id: string}> }) {
    const params = await props.params;
    const id = params.id
    // fetch both invoice and customers in parallel, fetch invoice using id
    const [invoice, customers] = await Promise.all([
        fetchInvoiceById(id),
        fetchCustomers(),
    ]);
    if (!invoice){
        notFound();
    }
    return (
        <main>
            <Breadcrumbs breadcrumbs={[
                { label: 'Invoices', href: '/dashboard/invoices'},
                {
                    label: 'Edit Invoice',
                    href: `/dashboard/invoices/${id}/edit`,
                    active: true,
                },
            ]}
            />
            <Form invoice = {invoice} customers = {customers} />
        </main>
    )
}

import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Invoices',
};