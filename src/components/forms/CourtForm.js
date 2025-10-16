import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

// Zod schema for Court Form
const courtFormSchema = z.object({
    name: z.string().min(1, 'Court name is required'),
    location: z.string().min(3, 'Location must be at least 3 characters'),
    type: z.enum(['arcilla', 'césped', 'cemento'], {
        required_error: 'Court type is required',
    }),
    isPrivate: z.boolean(),
    costPerGuest: z.number().optional(),
    hasNet: z.boolean().optional(),
}).superRefine((data, ctx) => {
    if (data.isPrivate && (data.costPerGuest === undefined || data.costPerGuest <= 0)) {
        ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: 'Cost per guest must be greater than 0 for private courts',
            path: ['costPerGuest'],
        });
    }
    if (!data.isPrivate && data.hasNet === undefined) {
        ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: 'Has net is required for public courts',
            path: ['hasNet'],
        });
    }
});

export default function CourtForm() {
    const { register, handleSubmit, watch, formState: { errors } } = useForm({
        resolver: zodResolver(courtFormSchema),
        defaultValues: {
            name: '',
            location: '',
            type: 'arcilla',
            isPrivate: false,
            costPerGuest: 0,
            hasNet: false,
        },
    });

    const isPrivate = watch('isPrivate');

    const onSubmit = async (data) => {
        console.log('Form data submitted:', data);
        // Placeholder for Supabase function
        // const { data: court, error } = await supabase.from('courts').insert([data]);
        // if (error) {
        //   console.error('Error creating court:', error);
        // } else {
        //   console.log('Court created:', court);
        //   alert('Court created successfully!');
        // }
        alert('Court created successfully! (Placeholder)');
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="max-w-lg mx-auto bg-white p-6 rounded-xl shadow flex flex-col gap-4">
            <h2 className="text-2xl font-bold text-gray-800">Create New Court</h2>

            <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Court Name</label>
                <input
                    type="text"
                    id="name"
                    {...register('name')}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-sky-500 focus:border-sky-500"
                    aria-invalid={errors.name ? "true" : "false"}
                    aria-describedby="name-error"
                />
                {errors.name && <p id="name-error" className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
            </div>

            <div>
                <label htmlFor="location" className="block text-sm font-medium text-gray-700">Location</label>
                <input
                    type="text"
                    id="location"
                    {...register('location')}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-sky-500 focus:border-sky-500"
                    aria-invalid={errors.location ? "true" : "false"}
                    aria-describedby="location-error"
                />
                {errors.location && <p id="location-error" className="mt-1 text-sm text-red-600">{errors.location.message}</p>}
            </div>

            <div>
                <label htmlFor="type" className="block text-sm font-medium text-gray-700">Court Type</label>
                <select
                    id="type"
                    {...register('type')}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-sky-500 focus:border-sky-500"
                    aria-invalid={errors.type ? "true" : "false"}
                    aria-describedby="type-error"
                >
                    <option value="arcilla">Arcilla</option>
                    <option value="césped">Césped</option>
                    <option value="cemento">Cemento</option>
                </select>
                {errors.type && <p id="type-error" className="mt-1 text-sm text-red-600">{errors.type.message}</p>}
            </div>

            <fieldset>
                <legend className="block text-sm font-medium text-gray-700">Court Access</legend>
                <div className="mt-2 space-y-2">
                    <div className="flex items-center">
                        <input
                            id="isPrivate-public"
                            type="radio"
                            value="false"
                            {...register('isPrivate')}
                            className="focus:ring-sky-500 h-4 w-4 text-sky-600 border-gray-300"
                            checked={!isPrivate}
                            onChange={() => { }} // React Hook Form handles changes
                            aria-labelledby="isPrivate-public-label"
                        />
                        <label id="isPrivate-public-label" htmlFor="isPrivate-public" className="ml-2 block text-sm text-gray-900">
                            Public
                        </label>
                    </div>
                    <div className="flex items-center">
                        <input
                            id="isPrivate-private"
                            type="radio"
                            value="true"
                            {...register('isPrivate')}
                            className="focus:ring-sky-500 h-4 w-4 text-sky-600 border-gray-300"
                            checked={isPrivate}
                            onChange={() => { }} // React Hook Form handles changes
                            aria-labelledby="isPrivate-private-label"
                        />
                        <label id="isPrivate-private-label" htmlFor="isPrivate-private" className="ml-2 block text-sm text-gray-900">
                            Private
                        </label>
                    </div>
                </div>
            </fieldset>

            {isPrivate && (
                <div>
                    <label htmlFor="costPerGuest" className="block text-sm font-medium text-gray-700">Cost Per Guest</label>
                    <input
                        type="number"
                        id="costPerGuest"
                        {...register('costPerGuest', { valueAsNumber: true })}
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-sky-500 focus:border-sky-500"
                        aria-invalid={errors.costPerGuest ? "true" : "false"}
                        aria-describedby="costPerGuest-error"
                    />
                    {errors.costPerGuest && <p id="costPerGuest-error" className="mt-1 text-sm text-red-600">{errors.costPerGuest.message}</p>}
                </div>
            )}

            {!isPrivate && (
                <div className="flex items-center">
                    <input
                        id="hasNet"
                        type="checkbox"
                        {...register('hasNet')}
                        className="focus:ring-sky-500 h-4 w-4 text-sky-600 border-gray-300 rounded"
                        aria-invalid={errors.hasNet ? "true" : "false"}
                        aria-describedby="hasNet-error"
                    />
                    <label htmlFor="hasNet" className="ml-2 block text-sm text-gray-900">
                        Has Net
                    </label>
                    {errors.hasNet && <p id="hasNet-error" className="mt-1 text-sm text-red-600">{errors.hasNet.message}</p>}
                </div>
            )}

            <button
                type="submit"
                className="mt-4 w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-sky-600 hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500"
            >
                Create Court
            </button>
        </form>
    );
}
