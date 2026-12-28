import { Breadcrumb } from "@/components/refine-ui/layout/breadcrumb";
import { ShowView } from "@/components/refine-ui/views/show-view";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useRole } from "@/hooks/use-role";
import { ClassDetails } from "@/types";
import { useCreate, useShow } from "@refinedev/core";
import { useState } from "react";

const ClassesShow = () => {
  const role = useRole();
  const { query, result: record } = useShow<ClassDetails>({ resource: "classes" });
  const { mutate: join, mutation } = useCreate();
  const [copied, setCopied] = useState(false);
  const [code, setCode] = useState("");

  if (query.isLoading) return <p>Loading…</p>;
  if (!record) return <p className="text-destructive">Could not load this class.</p>;

  const copy = async () => {
    await navigator.clipboard.writeText(record.inviteCode ?? "");
    setCopied(true);
  };

  return (
    <ShowView className="class-view">
      <Breadcrumb />
      {record.bannerUrl && <img src={record.bannerUrl} alt="" className="h-56 w-full rounded-lg object-cover" />}

      <div className="flex flex-wrap items-center gap-3">
        <h1 className="page-title">{record.name}</h1>
        <Badge variant={record.status === "active" ? "default" : "secondary"}>{record.status}</Badge>
      </div>
      <p className="text-muted-foreground whitespace-pre-line">{record.description}</p>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Details</CardTitle></CardHeader>
          <CardContent className="space-y-2">
            <p>Subject: {record.subject?.name} ({record.subject?.code})</p>
            <p>Department: {record.department?.name}</p>
            <p>Teacher: {record.teacher?.name}{record.teacher?.email && ` · ${record.teacher.email}`}</p>
            <p>Seats: {record.enrolled} of {record.capacity} taken</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Schedule</CardTitle></CardHeader>
          <CardContent className="space-y-2">
            {record.schedules.length === 0 && <p className="text-muted-foreground">No schedule yet.</p>}
            {record.schedules.map((slot) => (
              <p key={`${slot.day}-${slot.startTime}`}>{slot.day}: {slot.startTime} – {slot.endTime}</p>
            ))}
          </CardContent>
        </Card>
      </div>

      {record.inviteCode && (
        <Card>
          <CardHeader><CardTitle>Invite code</CardTitle></CardHeader>
          <CardContent className="flex items-center gap-3">
            <code className="text-lg">{record.inviteCode}</code>
            <Button type="button" variant="outline" onClick={copy}>{copied ? "Copied" : "Copy"}</Button>
          </CardContent>
        </Card>
      )}

      {role === "student" && !record.isEnrolled && record.status === "active" && (
        <form
          className="flex flex-wrap items-center gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            join(
              {
                resource: "enrollments",
                values: { inviteCode: code.trim() },
                successNotification: { type: "success", message: "You joined the class" },
                errorNotification: (error) => ({ type: "error", message: error?.message ?? "Could not join" }),
              },
              { onSuccess: () => void query.refetch() }
            );
          }}
        >
          <input
            className="border-input h-9 rounded-md border bg-background px-3 text-sm"
            aria-label="Invite code"
            placeholder="Invite code"
            required
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
          <Button type="submit" disabled={mutation.isPending}>Join class</Button>
        </form>
      )}

      {record.students && (
        <Card>
          <CardHeader><CardTitle>Students ({record.students.length})</CardTitle></CardHeader>
          <CardContent className="space-y-2">
            {record.students.length === 0 && <p className="text-muted-foreground">Nobody has joined yet. Share the invite code.</p>}
            {record.students.map((student) => (
              <p key={student.id}>{student.name} · <span className="text-muted-foreground">{student.email}</span></p>
            ))}
          </CardContent>
        </Card>
      )}
    </ShowView>
  );
};

export default ClassesShow;
