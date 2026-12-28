import { DataTable } from "@/components/refine-ui/data-table/data-table";
import { Breadcrumb } from "@/components/refine-ui/layout/breadcrumb";
import { ListView } from "@/components/refine-ui/views/list-view";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { User } from "@/types";
import { CrudFilter } from "@refinedev/core";
import { useTable } from "@refinedev/react-table";
import { ColumnDef } from "@tanstack/react-table";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";

export const FacultyList = () => {
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("teacher");

  const filters: CrudFilter[] = [];
  if (search) filters.push({ field: "name", operator: "contains", value: search });
  if (role !== "all") filters.push({ field: "role", operator: "eq", value: role });

  const table = useTable<User>({
    columns: useMemo<ColumnDef<User>[]>(() => [
      { id: "name", accessorKey: "name", size: 200, header: () => <p className="column-title ml-2">Name</p>, cell: ({ getValue }) => <span className="ml-2">{getValue<string>()}</span> },
      { id: "email", accessorKey: "email", size: 260, header: () => <p className="column-title">Email</p> },
      { id: "role", accessorKey: "role", size: 100, header: () => <p className="column-title">Role</p>, cell: ({ getValue }) => <Badge variant="secondary">{getValue<string>()}</Badge> },
    ], []),
    refineCoreProps: {
      resource: "users",
      pagination: { pageSize: 10, mode: "server" },
      filters: { permanent: filters },
    },
  });

  return (
    <ListView>
      <Breadcrumb />
      <h1 className="page-title">People</h1>
      <div className="actions-row">
        <div className="search-field">
          <Search className="search-icon" />
          <Input className="pl-10 w-full" placeholder="Search by name or email…" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <Select value={role} onValueChange={setRole}>
          <SelectTrigger aria-label="Filter by role"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="teacher">Teachers</SelectItem>
            <SelectItem value="student">Students</SelectItem>
            <SelectItem value="admin">Admins</SelectItem>
            <SelectItem value="all">Everyone</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <DataTable table={table} />
    </ListView>
  );
};
