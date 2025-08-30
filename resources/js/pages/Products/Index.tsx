import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Button } from '@/components/ui/button';
import { Head, useForm, usePage } from '@inertiajs/react';
import { Megaphone, CircleAlert } from 'lucide-react';
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Modal } from '@/components/ui/modal';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Products',
        href: '/products',
    },
];

interface Product {
    id: number;
    name: string;
    price: number;
    description?: string;
}

interface PageProps {
    flash: {
        message?: string;
    };
    products: Product[];
}

export default function Index() {
    const { products, flash } = usePage().props as unknown as PageProps;

    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        price: '',
        description: ''
    });

    const { delete: destroy } = useForm();
    const [isModalOpen, setModalOpen] = useState(false);

    const handleDelete = (id: number, name: string) => {
        if (confirm(`Are you sure you want to delete the product - ${id}. ${name}?`)) {
            destroy(`products/${id}`);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('product.store'), {
            onSuccess: () => {
                setModalOpen(false);
                reset();
            },
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Products" />

            {/* Background content to blur when modal is open */}
            <div className={isModalOpen ? 'blur-sm pointer-events-none select-none transition duration-300' : 'transition duration-300'}>
                <div className="m-4">
                    <Button onClick={() => setModalOpen(true)}>Create a Product</Button>
                </div>

                {flash.message && (
                    <div className="m-4">
                        <Alert>
                            <Megaphone />
                            <AlertTitle>Notification!!</AlertTitle>
                            <AlertDescription>{flash.message}</AlertDescription>
                        </Alert>
                    </div>
                )}

                {/* Product Table */}
                {products.length > 0 && (
                    <div className='w-8/12 m-4 space-y-1.5'>
                        <Table>
                            <TableCaption>A list of your recent Products.</TableCaption>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-[100px]">ID</TableHead>
                                    <TableHead>Name</TableHead>
                                    <TableHead>Price</TableHead>
                                    <TableHead>Description</TableHead>
                                    <TableHead className='text-center'>Action</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {products.map((product) => (
                                    <TableRow key={product.id}>
                                        <TableCell className="font-medium">{product.id}</TableCell>
                                        <TableCell>{product.name}</TableCell>
                                        <TableCell>{product.price}</TableCell>
                                        <TableCell>{product.description}</TableCell>
                                        <TableHead className='text-center space-x-2'>
                                            <Button className='bg-blue-500 hover:bg-blue-600 text-white'>Edit</Button>
                                            <Button
                                                disabled={processing}
                                                onClick={() => handleDelete(product.id, product.name)}
                                                className='bg-red-500 hover:bg-red-600 text-white'
                                            >
                                                Delete
                                            </Button>
                                        </TableHead>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                )}
            </div>

            {/* Modal for Creating Product */}
            <Modal isOpen={isModalOpen} onClose={() => setModalOpen(false)}>
                <h2 className="text-xl font-semibold mb-4">Add Product</h2>
                <form onSubmit={handleSubmit} className='space-y-4'>
                    {Object.keys(errors).length > 0 && (
                        <Alert>
                            <CircleAlert />
                            <AlertTitle>Errors!</AlertTitle>
                            <AlertDescription>
                                <ul>
                                    {Object.entries(errors).map(([key, message]) => (
                                        <li key={key}>{message as string}</li>
                                    ))}
                                </ul>
                            </AlertDescription>
                        </Alert>
                    )}
                    <div>
                        <Label htmlFor="name">Name</Label>
                        <Input id="name" value={data.name} onChange={(e) => setData('name', e.target.value)} placeholder="Product Name" />
                    </div>
                    <div>
                        <Label htmlFor="price">Price</Label>
                        <Input id="price" value={data.price} onChange={(e) => setData('price', e.target.value)} placeholder="Product Price" />
                    </div>
                    <div>
                        <Label htmlFor="description">Description</Label>
                        <Textarea id="description" value={data.description} onChange={(e) => setData('description', e.target.value)} placeholder="Product Description" />
                    </div>
                    <div className="flex justify-end">
                        <Button type="submit" disabled={processing}>Add Product</Button>
                    </div>
                </form>
            </Modal>
        </AppLayout>
    );
}
