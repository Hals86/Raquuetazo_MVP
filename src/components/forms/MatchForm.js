import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

// Zod schema for Match Form
const matchFormSchema = z.object({
    challengerId: z.string().uuid('Challenger ID must be a valid UUID'), // Assumed to be current user's ID
    opponentId: z.string().uuid('Opponent is required'),
    courtId: z.string().uuid('Court is required'),
    dateProposed: z.string().min(1, 'Date and time are required'), // Using string for datetime-local input
    category: z.number().int().min(1, 'Category must be between 1 and 5').max(5, 'Category must be between 1 and 5'),
    type: z.enum(['singles', 'dobles'], {
        required_error: 'Match type is required',
    }),
    gender: z.enum(['masculino', 'femenino', 'mixto'], {
        required_error: 'Gender is required',
    }),
});

export default function MatchForm() {
    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(matchFormSchema),
        defaultValues: {
            challengerId: 'user-id-123', // Placeholder for current user ID
            opponentId: '',
            courtId: '',
            dateProposed: '',
            category: 1,
            type: 'singles',
            gender: 'masculino',
        },
    });

    // Placeholder data for select options
    const players = [
        { id: 'player-id-456', name: 'Alice' },
        { id: 'player-id-789', name: 'Bob' },
        { id: 'player-id-101', name: 'Charlie' },
    ];

    const courts = [
        { id: 'court-id-abc', name: 'Central Court' },
        { id: 'court-id-def', name: 'Grass Court 1' },
        { id: 'court-id-ghi', name: 'Clay Court 2' },
    ];

    const onSubmit = async (data) => {
        console.log('Match data submitted:', data);
        // Placeholder for Supabase function
        // const { data: match, error } = await supabase.from('matches').insert([{ ...data, status: 'pending' }]);
        // if (error) {
        //   console.error('Error creating match:', error);
        // } else {
        //   console.log('Match created:', match);
        //   alert('Challenge sent!');
        // }
        alert('Challenge sent! (Placeholder)');
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="max-w-lg mx-auto bg-white p-6 rounded-xl shadow flex flex-col gap-4">
            <h2 className="text-2xl font-bold text-gray-800">Challenge a Player</h2>

            <input type="hidden" {...register('challengerId')} />

            <div>
                <label htmlFor="opponentId" className="block text-sm font-medium text-gray-700">Opponent</label>
                <select
                    id="opponentId"
                    {...register('opponentId')}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-sky-500 focus:border-sky-500"
                    aria-invalid={errors.opponentId ? "true" : "false"}
                    aria-describedby="opponentId-error"
                >
                    <option value="">Select an opponent</option>
                    {players.map(player => (
                        <option key={player.id} value={player.id}>{player.name}</option>
                    ))}
                </select>
                {errors.opponentId && <p id="opponentId-error" className="mt-1 text-sm text-red-600">{errors.opponentId.message}</p>}
            </div>

            <div>
                <label htmlFor="courtId" className="block text-sm font-medium text-gray-700">Court</label>
                <select
                    id="courtId"
                    {...register('courtId')}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-sky-500 focus:border-sky-500"
                    aria-invalid={errors.courtId ? "true" : "false"}
                    aria-describedby="courtId-error"
                >
                    <option value="">Select a court</option>
                    {courts.map(court => (
                        <option key={court.id} value={court.id}>{court.name}</option>
                    ))}
                </select>
                {errors.courtId && <p id="courtId-error" className="mt-1 text-sm text-red-600">{errors.courtId.message}</p>}
            </div>

            <div>
                <label htmlFor="dateProposed" className="block text-sm font-medium text-gray-700">Proposed Date & Time</label>
                <input
                    type="datetime-local"
                    id="dateProposed"
                    {...register('dateProposed')}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-sky-500 focus:border-sky-500"
                    aria-invalid={errors.dateProposed ? "true" : "false"}
                    aria-describedby="dateProposed-error"
                />
                {errors.dateProposed && <p id="dateProposed-error" className="mt-1 text-sm text-red-600">{errors.dateProposed.message}</p>}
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
                <label htmlFor="type" className="block text-sm font-medium text-gray-700">Match Type</label>
                <select
                    id="type"
                    {...register('type')}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-sky-500 focus:border-sky-500"
                    aria-invalid={errors.type ? "true" : "false"}
                    aria-describedby="type-error"
                >
                    <option value="singles">Singles</option>
                    <option value="dobles">Dobles</option>
                </select>
                {errors.type && <p id="type-error" className="mt-1 text-sm text-red-600">{errors.type.message}</p>}
            </div>

            <div>
                <label htmlFor="gender" className="block text-sm font-medium text-gray-700">Gender</label>
                <select
                    id="gender"
                    {...register('gender')}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-sky-500 focus:border-sky-500"
                    aria-invalid={errors.gender ? "true" : "false"}
                    aria-describedby="gender-error"
                >
                    <option value="masculino">Masculino</option>
                    <option value="femenino">Femenino</option>
                    <option value="mixto">Mixto</option>
                </select>
                {errors.gender && <p id="gender-error" className="mt-1 text-sm text-red-600">{errors.gender.message}</p>}
            </div>

            <button
                type="submit"
                className="mt-4 w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-sky-600 hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500"
            >
                Send Challenge
            </button>
        </form>
    );
}
