
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Button } from '@/components/ui/button';
import { Head, Link, usePage, useForm } from '@inertiajs/react';
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'User List',
        href: '/users',
    },
];

interface User {
    id: number;
    name: string;
    email: string;
}

export default function Index() {
    const { users } = usePage<{ users: User[] }>().props;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Products" />
            <div className="m-4">
                <Table>
                        <TableCaption>A list of your recent Products.</TableCaption>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[100px]">ID</TableHead>
                                <TableHead>Name</TableHead>
                                <TableHead>Email</TableHead>
                                <TableHead className='text-center'>Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {users.map((user) => (
                                <TableRow key={user.id}>
                                    <TableCell className="font-medium">{user.id}</TableCell>
                                    <TableCell>{user.name}</TableCell>
                                    <TableCell>{user.email}</TableCell>
                                    <TableCell></TableCell>
                                    <TableHead className='text-center'>
                                        <div className="flex gap-2 justify-center">
                                        <Button className='bg-red-500 hover:bg-red-600 text-white'>Delete</Button> 
                                        </div>
                                    </TableHead>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
            </div>
        </AppLayout>
    );
}
