import { CreateButton } from "@/components/refine-ui/buttons/create";
import { DataTable } from "@/components/refine-ui/data-table/data-table";
import { Breadcrumb } from "@/components/refine-ui/layout/breadcrumb";
import { ListView } from "@/components/refine-ui/views/list-view";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useRole } from "@/hooks/use-role";
import { ClassDetails } from "@/types";
import { CrudFilter, useCreate, useInvalidate } from "@refinedev/core";
import { useTable } from "@refinedev/react-table";
import { ColumnDef } from "@tanstack/react-table";
import { Search } from "lucide-react";
import { FormEvent, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router";

const JoinForm = () => {
  const [code, setCode] = useState("");
  const navigate = useNavigate();
  const invalidate = useInvalidate();
  const { mutate: join, mutation } = useCreate<{ id: number; classId: number }>();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    join(
      {
        resource: "enrollments",
        values: { inviteCode: code.trim() },
        successNotification: { type: "success", message: "You joined the class" },
        errorNotification: (error) => ({ type: "error", message: error?.message ?? "Could not join" }),
      },
      {
        onSuccess: ({ data }) => {
          void invalidate({ resource: "classes", invalidates: ["all"] });
          navigate(`/classes/show/${data.classId}`);
        },
      }
    );
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <Input aria-label="Invite code" placeholder="Invite code" required value={code} onChange={(e) => setCode(e.target.value)} />
      <Button type="submit" variant="secondary" disabled={mutation.isPending}>Join class</Button>
    </form>
  );
};

const ClassesList = () => {
  const role = useRole();
  const [search, setSearch] = useState("");
  const [show, setShow] = useState("all");

  const filters: CrudFilter[] = [];
  if (search) filters.push({ field: "name", operator: "contains", value: search });
  if (show === "mine") filters.push({ field: "mine", operator: "eq", value: "true" });
  if (show === "active" || show === "inactive") filters.push({ field: "status", operator: "eq", value: show });

  const table = useTable<ClassDetails>({
    columns: useMemo<ColumnDef<ClassDetails>[]>(() => [
      {
        id: "name", accessorKey: "name", size: 220,
        header: () => <p className="column-title ml-2">Class</p>,
        cell: ({ row }) => <Link className="font-medium underline ml-2" to={`/classes/show/${row.original.id}`}>{row.original.name}</Link>,
      },
      { id: "subject", accessorKey: "subject.name", size: 180, header: () => <p className="column-title">Subject</p> },
      { id: "teacher", accessorKey: "teacher.name", size: 160, header: () => <p className="column-title">Teacher</p> },
      {
        id: "seats", size: 90,
        header: () => <p className="column-title">Seats</p>,
        cell: ({ row }) => `${row.original.enrolled}/${row.original.capacity}`,
      },
      {
        id: "status", accessorKey: "status", size: 90,
        header: () => <p className="column-title">Status</p>,
        cell: ({ getValue }) => <Badge variant={getValue() === "active" ? "default" : "secondary"}>{getValue<string>()}</Badge>,
      },
    ], []),
    refineCoreProps: {
      resource: "classes",
      pagination: { pageSize: 10, mode: "server" },
      filters: { permanent: filters },
    },
  });

  return (
    <ListView>
      <Breadcrumb />
      <h1 className="page-title">Classes</h1>
      {role === "student" && <JoinForm />}
      <div className="actions-row">
        <div className="search-field">
          <Search className="search-icon" />
          <Input className="pl-10 w-full" placeholder="Search by name…" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <Select value={show} onValueChange={setShow}>
          <SelectTrigger aria-label="Filter classes"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All classes</SelectItem>
            {role !== "admin" && <SelectItem value="mine">My classes</SelectItem>}
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="inactive">Inactive</SelectItem>
          </SelectContent>
        </Select>
        {(role === "admin" || role === "teacher") && <CreateButton />}
      </div>
      <DataTable table={table} />
    </ListView>
  );
};

export default ClassesList;
