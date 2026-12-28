import { useQuery } from "react-query";
import { fetchStudents } from "@/lib/apis/students";
import { getStudentSummary } from "@/lib/student-summary";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const Index: React.FC = () => {
  const { data, isLoading, isError, error } = useQuery("students", fetchStudents);

  if (isLoading) {
    return (
      <section aria-labelledby="dashboard-title">
        <h1 id="dashboard-title" className="mb-6 text-2xl font-semibold">Dashboard</h1>
        <p className="sr-only" role="status">Loading dashboard data...</p>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }, (_, index) => (
            <Skeleton key={index} className="h-32" aria-hidden="true" />
          ))}
        </div>
      </section>
    );
  }

  if (isError) {
    return (
      <section aria-labelledby="dashboard-title">
        <h1 id="dashboard-title" className="mb-4 text-2xl font-semibold">Dashboard</h1>
        <p role="alert" className="text-sm text-destructive">
          Unable to load dashboard data. {error instanceof Error ? error.message : "Please try again later."}
        </p>
      </section>
    );
  }

  const summary = getStudentSummary(data ?? []);
  const metrics = [
    { title: "Total students", value: summary.total, description: "Student records" },
    { title: "Male students", value: summary.male, description: "Recorded as male" },
    { title: "Female students", value: summary.female, description: "Recorded as female" },
    { title: "Other / unspecified", value: summary.other, description: "Other or unclassified records" },
  ];

  return (
    <section aria-labelledby="dashboard-title" className="space-y-6">
      <div>
        <h1 id="dashboard-title" className="text-2xl font-semibold">Dashboard</h1>
        <p className="mt-1 text-sm text-muted-foreground">An overview of your student records.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <Card key={metric.title}>
            <CardHeader className="pb-2">
              <CardDescription>{metric.title}</CardDescription>
              <CardTitle className="text-3xl">{metric.value}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{metric.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};
export default Index;
