import { useQuery } from 'react-query';
import { fetchStudents } from '@/lib/apis/students';
import { columns } from '@/lib/columns/students';
import { DataTable } from "@/components/data-table"
import { Skeleton } from "@/components/ui/skeleton";

const Index: React.FC = () => {
    const { data, isLoading, isError, error } = useQuery('students', fetchStudents);

    if (isLoading) {
        return (
          <section aria-labelledby="students-title">
            <h1 id="students-title" className="mb-6 text-2xl font-semibold">Students</h1>
            <p className="sr-only" role="status">Loading students...</p>
            <Skeleton className="h-10 w-full max-w-sm" aria-hidden="true" />
            <Skeleton className="mt-4 h-64 w-full" aria-hidden="true" />
          </section>
        );
    }

    if (isError) {
        return (
          <section aria-labelledby="students-title">
            <h1 id="students-title" className="mb-6 text-2xl font-semibold">Students</h1>
            <p role="alert" className="text-sm text-destructive">
              Unable to load students. {error instanceof Error ? error.message : "Please try again later."}
            </p>
          </section>
        );
    }


    return (
      <section aria-labelledby="students-title" className="space-y-5">
        <div>
          <h1 id="students-title" className="text-2xl font-semibold">Students</h1>
          <p className="mt-1 text-sm text-muted-foreground">Browse and filter student records.</p>
        </div>
        <DataTable columns={columns} data={data ?? []} />
      </section>
    );
}

export default Index;