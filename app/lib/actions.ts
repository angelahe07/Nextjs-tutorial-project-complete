// Server Action - mark all exported functions within the file as Server Actions
// can also add "use server" inside each individual server component instead of having a separate file, 
// like this one, with all actions
'use server';

// for authentication
import { signIn } from '@/auth';
import { AuthError } from 'next-auth';

import { z } from 'zod'; // Zod is a TypeScript first validation library that can simplify validating types for you
import postgres from 'postgres'; // create SQL query to insert the new invoice into database
import { revalidatePath } from 'next/cache'; // since we are updating the data displayed in the invoices route, we need to clear cache and trigger new request to the server
import { redirect } from 'next/navigation';

const FormSchema = z.object({
    id: z.string(),
    customerId: z.string({
        invalid_type_error: 'Please select a customer.',
    }),
    // .gt tells Zod we always want the amount greater than 0
    amount: z.coerce.number().gt(0, {message: 'Please enter an amount greater than $0.'}),
    status: z.enum(['pending', 'paid'], {invalid_type_error: 'Please select an invoice status.'}),
    date: z.string(),
});

export type State = {
    errors?: {
        customerId?: string[];
        amount?: string[];
        status?: string[];
    };
    message?: string | null
};

const CreateInvoice = FormSchema.omit({ id: true, date: true});
const sql = postgres(process.env.POSTGRES_URL!, {ssl: 'require'});

export async function createInvoice(prevState: State, formData: FormData) {
    // extract the values of formData
    const validatedFields = CreateInvoice.safeParse({
        customerId: formData.get('customerId'),
        amount: formData.get('amount'),
        status: formData.get('status'),
    });
    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: 'Missing Fields. Failed to Create Invoice'
        }
    }
    const {customerId, amount, status } = validatedFields.data;
    const amountInCents = amount*100
    const date = new Date().toISOString().split('T')[0];

    try {
        await sql`
            INSERT INTO invoices (customer_id, amount, status, date)
            VALUES(${customerId}, ${amountInCents}, ${status}, ${date})
        `;
    } catch (error) {
        console.error(error);
        // return {
        //     message: 'Database Error: Failed to Create Invoice'
        // };
    }
    
    revalidatePath('/dashboard/invoices'); // clear cache and trigger new request to server when adding new data
    redirect('/dashboard/invoices'); // need to redirect the user back to '/dashboard/invoices page after adding new invoice
}
// in lib/definitions.ts, validate data before sending form data to database (validate format, types)

const UpdateInvoice = FormSchema.omit({ id: true, date: true});

export async function updateInvoice(id: string, prevState: State, formData: FormData) {
    const validatedFields = UpdateInvoice.safeParse({
        customerId: formData.get('customerId'),
        amount: formData.get('amount'),
        status: formData.get('status'),
    });
    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: "Missing Fields. Failed to Update Invoice.",
        }
    }
    const {customerId, amount, status} = validatedFields.data;
    const amountInCents = amount * 100;

    try {
        await sql`
            UPDATE invoices
            SET customer_id = ${customerId}, amount = ${amountInCents}, status = ${status}
            WHERE id = ${id}`;
    } catch (error) {
        console.error(error);
        // return { 
        //     message: 'Database Error: Failed to Update Invoice. '
        // };
    }
    

    revalidatePath('/dashboard/invoices')
    redirect('/dashboard/invoices');
}

export async function deleteInvoice(id: string) {
    // throw new Error('Failed to Delete Invoice');
    
    await sql`DELETE FROM invoices WHERE id = ${id}`;
    revalidatePath('/dashboard/invoices');
}

// for authentication
export async function authenticate(
    prevState: string | undefined, 
    formData: FormData,
) {
    try {
        await signIn('credentials', formData);
    } catch (error) {
        if (error instanceof AuthError) {
            switch (error.type) {
                case 'CredentialsSignin':
                    return 'Invalid credentials';
                default:
                    return 'Something went wrong';
            }
        }
        throw error;
    }
}