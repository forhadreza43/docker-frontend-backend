import { useState, type FormEvent } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
   IconTrash,
   IconPlus,
   IconListCheck,
   IconLoader2,
   IconInbox,
} from '@tabler/icons-react';

type Task = {
   id: number;
   title: string;
};

const API_URL = 'http://localhost:3000/api/tasks';

const Tasks = () => {
   const [title, setTitle] = useState('');
   const queryClient = useQueryClient();

   // 🔹 Fetch tasks
   const {
      data: tasks = [],
      isLoading,
      isFetching,
   } = useQuery<Task[]>({
      queryKey: ['tasks'],
      queryFn: async () => {
         const res = await fetch(API_URL);
         const json = await res.json();
         return json.data;
      },
   });

   // 🔹 Add task
   const addTaskMutation = useMutation({
      mutationFn: async (newTitle: string) => {
         const res = await fetch('http://localhost:3000/api/task', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title: newTitle }),
         });

         const data = await res.json();
         if (!res.ok) throw new Error(data.message);
         return data.data;
      },
      onSuccess: () => {
         queryClient.invalidateQueries({ queryKey: ['tasks'] });
         setTitle('');
      },
   });

   // 🔹 Delete task
   const deleteTaskMutation = useMutation({
      mutationFn: async (id: number) => {
         const res = await fetch(`http://localhost:3000/api/task/${id}`, {
            method: 'DELETE',
         });

         if (!res.ok) throw new Error('Delete failed');
         return id;
      },
      onSuccess: () => {
         queryClient.invalidateQueries({ queryKey: ['tasks'] });
      },
   });

   const handleSubmit = (e: FormEvent) => {
      e.preventDefault();
      if (!title.trim() || addTaskMutation.isPending) return;
      addTaskMutation.mutate(title);
   };

   return (
      <div className="max-w-xl mx-auto py-12 px-6">
         {/* Header */}
         <header className="flex items-center justify-between mb-10">
            <div>
               <h1 className="text-3xl font-bold tracking-tight text-charcoal">
                  My Tasks
               </h1>
               <p className="text-slate-grey mt-1 flex items-center gap-1.5">
                  <IconListCheck size={18} />
                  {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'}{' '}
                  remaining
               </p>
            </div>
            {isFetching && !isLoading && (
               <IconLoader2
                  className="animate-spin text-brand-blue"
                  size={24}
               />
            )}
         </header>

         {/* Add Task Form */}
         <div className="card-island p-6 mb-8">
            <form onSubmit={handleSubmit} className="flex gap-3">
               <div className="relative flex-1">
                  <input
                     value={title}
                     onChange={(e) => setTitle(e.target.value)}
                     placeholder="What needs to be done?"
                     className="input-field pr-10"
                     disabled={addTaskMutation.isPending}
                  />
                  {addTaskMutation.isPending && (
                     <div className="absolute right-3 top-1/2 -translate-y-1/2">
                        <IconLoader2
                           size={18}
                           className="animate-spin text-slate-400"
                        />
                     </div>
                  )}
               </div>
               <button
                  type="submit"
                  disabled={!title.trim() || addTaskMutation.isPending}
                  className="btn-primary flex items-center gap-2 shrink-0"
               >
                  <IconPlus size={20} />
                  <span>Add</span>
               </button>
            </form>
         </div>

         {/* Task List Section */}
         <div className="space-y-3">
            {isLoading ? (
               // Loading Skeletons
               Array.from({ length: 3 }).map((_, i) => (
                  <div
                     key={i}
                     className="card-island p-4 flex justify-between items-center animate-pulse"
                  >
                     <div className="h-5 bg-slate-100 rounded w-48"></div>
                     <div className="w-9 h-9 bg-slate-100 rounded-full"></div>
                  </div>
               ))
            ) : tasks.length > 0 ? (
               tasks.map((task) => (
                  <div
                     key={task.id}
                     className="card-island p-4 flex justify-between items-center hover:border-brand-blue/30"
                  >
                     <span className="font-medium text-charcoal">
                        {task.title}
                     </span>

                     <button
                        onClick={() => deleteTaskMutation.mutate(task.id)}
                        disabled={deleteTaskMutation.isPending}
                        className="text-slate-grey hover:text-red-500 hover:bg-red-50 p-2 rounded-lg transition-all duration-200"
                        title="Delete task"
                     >
                        <IconTrash size={20} />
                     </button>
                  </div>
               ))
            ) : (
               // Empty State
               <div className="py-16 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-100 rounded-2xl mb-4 text-slate-400">
                     <IconInbox size={32} />
                  </div>
                  <h3 className="text-lg font-semibold text-charcoal">
                     All caught up!
                  </h3>
                  <p className="text-slate-grey">
                     No tasks found. Relax or add a new one above.
                  </p>
               </div>
            )}
         </div>
      </div>
   );
};

export default Tasks;
