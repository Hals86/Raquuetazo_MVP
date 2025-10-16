import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CalendarDays, Users, Shuffle } from 'lucide-react';

// Zod schema for Tournament Form
const tournamentFormSchema = z.object({
    name: z.string().min(1, 'Tournament name is required'),
    sport: z.enum(['tenis', 'padel'], {
        required_error: 'Sport is required',
    }),
    genderType: z.enum(['masculino', 'femenino', 'mixto'], {
        required_error: 'Gender type is required',
    }),
    category: z.number().int().min(1, 'Category must be between 1 and 5').max(5, 'Category must be between 1 and 5'),
    startDate: z.string().min(1, 'Start date is required'),
    endDate: z.string().min(1, 'End date is required'),
    selectedPlayers: z.array(z.string().uuid()).min(2, 'At least 2 players are required'),
}).superRefine((data, ctx) => {
    if (new Date(data.startDate) > new Date(data.endDate)) {
        ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: 'End date must be after start date',
            path: ['endDate'],
        });
    }
});

export default function TournamentForm() {
    const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm({
        resolver: zodResolver(tournamentFormSchema),
        defaultValues: {
            name: '',
            sport: 'tenis',
            genderType: 'masculino',
            category: 1,
            startDate: '',
            endDate: '',
            selectedPlayers: [],
        },
    });

    const genderType = watch('genderType');
    const selectedPlayers = watch('selectedPlayers');

    // Placeholder data for select options
    const availablePlayers = [
        { id: 'player-id-1', name: 'Alice (F)', gender: 'femenino' },
        { id: 'player-id-2', name: 'Bob (M)', gender: 'masculino' },
        { id: 'player-id-3', name: 'Charlie (M)', gender: 'masculino' },
        { id: 'player-id-4', name: 'Diana (F)', gender: 'femenino' },
        { id: 'player-id-5', name: 'Eve (F)', gender: 'femenino' },
        { id: 'player-id-6', name: 'Frank (M)', gender: 'masculino' },
    ];

    const onSubmit = async (data) => {
        console.log('Tournament data submitted:', data);
        // Placeholder for Supabase function
        // const { data: tournament, error } = await supabase.from('tournaments').insert([data]);
        // if (error) {
        //   console.error('Error creating tournament:', error);
        // } else {
        //   console.log('Tournament created:', tournament);
        //   alert('Tournament created successfully!');
        //   if (data.autoGenerateMatches) {
        //     generateBrackets(data.selectedPlayers, data.genderType, data.category);
        //   }
        // }
        alert('Tournament created successfully! (Placeholder)');
        if (data.autoGenerateMatches) {
            generateBrackets(data.selectedPlayers, data.genderType, data.category);
        }
    };

    const generateBrackets = (players, genderType, category) => {
        console.log('Generating brackets for:', { players, genderType, category });
        let malePlayers = players.filter(id => availablePlayers.find(p => p.id === id)?.gender === 'masculino');
        let femalePlayers = players.filter(id => availablePlayers.find(p => p.id === id)?.gender === 'femenino');

        if (genderType === 'mixto') {
            // Simple shuffle for mixed category
            const shuffledPlayers = [...players].sort(() => Math.random() - 0.5);
            console.log('Mixed bracket:', shuffledPlayers);
        } else if (genderType === 'masculino') {
            const shuffledMalePlayers = [...malePlayers].sort(() => Math.random() - 0.5);
            console.log('Male bracket:', shuffledMalePlayers);
        } else if (genderType === 'femenino') {
            const shuffledFemalePlayers = [...femalePlayers].sort(() => Math.random() - 0.5);
            console.log('Female bracket:', shuffledFemalePlayers);
        }
        alert('Brackets generated! (Placeholder)');
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="max-w-lg mx-auto bg-white p-6 rounded-xl shadow flex flex-col gap-4">
            <h2 className="text-2xl font-bold text-gray-800">Create New Tournament</h2>

            <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Tournament Name</label>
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
                <label htmlFor="sport" className="block text-sm font-medium text-gray-700">Sport</label>
                <select
                    id="sport"
                    {...register('sport')}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-sky-500 focus:border-sky-500"
                    aria-invalid={errors.sport ? "true" : "false"}
                    aria-describedby="sport-error"
                >
                    <option value="tenis">Tennis</option>
                    <option value="padel">Padel</option>
                </select>
                {errors.sport && <p id="sport-error" className="mt-1 text-sm text-red-600">{errors.sport.message}</p>}
            </div>

            <div>
                <label htmlFor="genderType" className="block text-sm font-medium text-gray-700">Gender Type</label>
                <select
                    id="genderType"
                    {...register('genderType')}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-sky-500 focus:border-sky-500"
                    aria-invalid={errors.genderType ? "true" : "false"}
                    aria-describedby="genderType-error"
                >
                    <option value="masculino">Masculino</option>
                    <option value="femenino">Femenino</option>
                    <option value="mixto">Mixto</option>
                </select>
                {errors.genderType && <p id="genderType-error" className="mt-1 text-sm text-red-600">{errors.genderType.message}</p>}
            </div>

            <div>
                <label htmlFor="category" className="block text-sm font-medium text-gray-700">Category (1-5)</label>
                <input
                    type="number"
                    id="category"
                    {...register('category', { valueAsNumber: true })}
                    min="1"
                    max="5"
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-sky-500 focus:border-sky-500"
                    aria-invalid={errors.category ? "true" : "false"}
                    aria-describedby="category-error"
                />
                {errors.category && <p id="category-error" className="mt-1 text-sm text-red-600">{errors.category.message}</p>}
            </div>

            <div>
                <label htmlFor="startDate" className="block text-sm font-medium text-gray-700">Start Date</label>
                <input
                    type="date"
                    id="startDate"
                    {...register('startDate')}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-sky-500 focus:border-sky-500"
                    aria-invalid={errors.startDate ? "true" : "false"}
                    aria-describedby="startDate-error"
                />
                {errors.startDate && <p id="startDate-error" className="mt-1 text-sm text-red-600">{errors.startDate.message}</p>}
            </div>

            <div>
                <label htmlFor="endDate" className="block text-sm font-medium text-gray-700">End Date</label>
                <input
                    type="date"
                    id="endDate"
                    {...register('endDate')}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-sky-500 focus:border-sky-500"
                    aria-invalid={errors.endDate ? "true" : "false"}
                    aria-describedby="endDate-error"
                />
                {errors.endDate && <p id="endDate-error" className="mt-1 text-sm text-red-600">{errors.endDate.message}</p>}
            </div>

            <div>
                <label htmlFor="selectedPlayers" className="block text-sm font-medium text-gray-700">Select Players</label>
                <select
                    id="selectedPlayers"
                    multiple
                    {...register('selectedPlayers')}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-sky-500 focus:border-sky-500 h-32"
                    aria-invalid={errors.selectedPlayers ? "true" : "false"}
                    aria-describedby="selectedPlayers-error"
                >
                    {availablePlayers.map(player => (
                        <option key={player.id} value={player.id}>{player.name}</option>
                    ))}
                </select>
                {errors.selectedPlayers && <p id="selectedPlayers-error" className="mt-1 text-sm text-red-600">{errors.selectedPlayers.message}</p>}
            </div>

            <button
                type="button"
                onClick={() => generateBrackets(selectedPlayers, genderType, watch('category'))}
                className="mt-2 w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-sky-600 hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500"
                aria-label="Generate Matches"
            >
                <Shuffle className="mr-2 h-5 w-5" aria-hidden="true" />
                Generate Matches
            </button>

            <button
                type="submit"
                className="mt-4 w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-lime-600 hover:bg-lime-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-lime-500"
            >
                Create Tournament
            </button>
        </form>
    );
}
