import { CreateButton } from "@/components/refine-ui/buttons/create";
import { DataTable } from "@/components/refine-ui/data-table/data-table";
import { Breadcrumb } from "@/components/refine-ui/layout/breadcrumb";
import { ListView } from "@/components/refine-ui/views/list-view";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useRole } from "@/hooks/use-role";
import { Department } from "@/types";
import { useTable } from "@refinedev/react-table";
import { ColumnDef } from "@tanstack/react-table";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";

export const DepartmentsList = () => {
  const role = useRole();
  const [search, setSearch] = useState("");

  const table = useTable<Department>({
    columns: useMemo<ColumnDef<Department>[]>(() => [
      { id: "code", accessorKey: "code", size: 100, header: () => <p className="column-title ml-2">Code</p>, cell: ({ getValue }) => <Badge>{getValue<string>()}</Badge> },
      { id: "name", accessorKey: "name", size: 200, header: () => <p className="column-title">Name</p> },
      { id: "description", accessorKey: "description", size: 300, header: () => <p className="column-title">Description</p> },
    ], []),
    refineCoreProps: {
      resource: "departments",
      pagination: { pageSize: 10, mode: "server" },
      filters: { permanent: search ? [{ field: "name", operator: "contains", value: search }] : [] },
    },
  });

  return (
    <ListView>
      <Breadcrumb />
      <h1 className="page-title">Departments</h1>
      <div className="actions-row">
        <div className="search-field">
          <Search className="search-icon" />
          <Input className="pl-10 w-full" placeholder="Search by name or code…" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        {role === "admin" && <CreateButton />}
      </div>
      <DataTable table={table} />
    </ListView>
  );
};
