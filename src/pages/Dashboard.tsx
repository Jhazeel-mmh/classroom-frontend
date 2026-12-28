import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useRole } from "@/hooks/use-role";
import { Stats } from "@/types";
import { useOne } from "@refinedev/core";
import { Link } from "react-router";

export const Dashboard = () => {
  const role = useRole();
  const { result: stats, query } = useOne<Stats>({ resource: "stats", id: "me" });

  if (query.isError) return <p className="text-destructive">Could not load the dashboard.</p>;

  const cards = [
    { label: "Departments", value: stats?.departments, to: "/departments" },
    { label: "Subjects", value: stats?.subjects, to: "/subjects" },
    { label: "Classes", value: stats?.classes, to: "/classes" },
    { label: "Teachers", value: stats?.teachers },
    { label: "Students", value: stats?.students },
  ];

  return (
    <div className="flex flex-col gap-6">
      <h1 className="page-title">Dashboard</h1>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {cards.map(({ label, value, to }) => {
          const card = (
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="text-sm text-muted-foreground">{label}</CardTitle>
              </CardHeader>
              <CardContent className="text-3xl font-bold">{value ?? "–"}</CardContent>
            </Card>
          );
          return to ? <Link key={label} to={to}>{card}</Link> : <div key={label}>{card}</div>;
        })}
      </div>

      {role && role !== "admin" && (
        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-semibold">My classes</h2>
          {stats?.myClasses.length ? (
            <ul className="flex flex-col gap-2">
              {stats.myClasses.map((item) => (
                <li key={item.id}>
                  <Link className="underline" to={`/classes/show/${item.id}`}>{item.name}</Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted-foreground">
              {role === "student" ? "Join a class with the code your teacher gives you, from Classes." : "You have not created a class yet."}
            </p>
          )}
        </section>
      )}
    </div>
  );
};
