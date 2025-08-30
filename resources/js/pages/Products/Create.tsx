
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Button } from '@/components/ui/button';
import { Head, Link, useForm } from '@inertiajs/react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { CircleAlert } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';


const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Add New Products',
        href: '/products/create',
    },
];

export default function Index() {

    const { data, setData, post, processing, errors } = useForm({
        name: '',
        price: '',
        description: ''
    })

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('product.store'));
    }
       
     
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Create a New Product" />
            <div className='w-8/12 p-4'>
                <form onSubmit={handleSubmit} className='space-y-4'>
                    {/* display errors */}
                    {Object.keys(errors).length > 0 &&(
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
                    <div className='gap-1.5'> 
                        <Label htmlFor="Product Name">Name</Label>
                        <Input placeholder="Product Name" value={data.name} onChange={(e)=>setData('name', e.target.value)}></Input>
                    </div>
                    <div className='gap-1.5'> 
                        <Label htmlFor="Product Price">Price</Label>
                        <Input placeholder="Product Price" value={data.price} onChange={(e)=>setData('price', e.target.value)}></Input>
                    </div>
                    <div className='gap-1.5'> 
                        <Label htmlFor="Product Description">Description</Label>
                        <Textarea placeholder="Product Description" value={data.description} onChange={(e)=>setData('description', e.target.value)}></Textarea>
                    </div>
                    <Button type='submit'>Add Product</Button>
                </form>
            </div>
        </AppLayout>
    );
}
