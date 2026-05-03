import { useState, type FormEvent } from 'react';

type CreateTaskResponse = {
   success: boolean;
   data?: {
      id: number;
      title: string;
   };
   message?: string;
};

const AddTask = () => {
   const [title, setTitle] = useState<string>('');
   const [loading, setLoading] = useState<boolean>(false);
   const [error, setError] = useState<string | null>(null);
   const [success, setSuccess] = useState<string | null>(null);

   const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();

      // Reset UI state
      setError(null);
      setSuccess(null);

      if (!title.trim()) {
         setError('Title is required');
         return;
      }

      try {
         setLoading(true);

         const res = await fetch('http://localhost:3000/api/task', {
            method: 'POST',
            headers: {
               'Content-Type': 'application/json',
            },
            body: JSON.stringify({ title }),
         });

         const data: CreateTaskResponse = await res.json();

         if (!res.ok || !data.success) {
            throw new Error(data.message || 'Failed to create task');
         }

         // Success state
         setSuccess('Task created successfully');
         setTitle('');
      } catch (err: unknown) {
         if (err instanceof Error) {
            setError(err.message);
         } else {
            setError('Something went wrong');
         }
      } finally {
         setLoading(false);
      }
   };

   return (
      <div className="max-w-md mx-auto p-4 border rounded-md">
         <h2 className="text-lg font-semibold mb-4">Add Task</h2>

         <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <input
               type="text"
               placeholder="Enter task title"
               value={title}
               onChange={(e) => setTitle(e.target.value)}
               className="border px-3 py-2 rounded"
            />

            <button
               type="submit"
               disabled={loading}
               className="bg-blue-500 text-white py-2 rounded disabled:opacity-50"
            >
               {loading ? 'Creating...' : 'Add Task'}
            </button>
         </form>

         {error && <p className="text-red-500 mt-2">{error}</p>}
         {success && <p className="text-green-600 mt-2">{success}</p>}
      </div>
   );
};

export default AddTask;
