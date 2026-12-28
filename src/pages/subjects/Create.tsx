import { FormField } from "@/components/form-field";
import { FormPage } from "@/components/form-page";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { subjectSchema } from "@/lib/schema";
import { Department } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useList } from "@refinedev/core";
import type { BaseRecord, HttpError } from "@refinedev/core";
import { useForm } from "@refinedev/react-hook-form";
import { Controller } from "react-hook-form";
import { z } from "zod";

type Values = z.infer<typeof subjectSchema>;

export const SubjectsCreate = () => {
  const { result: departments } = useList<Department>({ resource: "departments", pagination: { pageSize: 100 } });
  const { refineCore: { onFinish, formLoading }, register, control, handleSubmit, formState: { errors } } = useForm<BaseRecord, HttpError, Values>({
    resolver: zodResolver(subjectSchema),
    defaultValues: { code: "", name: "", description: "", departmentId: 0 },
    refineCoreProps: { resource: "subjects", action: "create" },
  });

  return (
    <FormPage title="Create a subject" intro="A subject belongs to a department">
      <form onSubmit={handleSubmit(onFinish)} className="grid gap-6">
        <FormField label="Department" htmlFor="department" error={errors.departmentId?.message}>
          <Controller
            name="departmentId"
            control={control}
            render={({ field }) => (
              <Select value={field.value ? String(field.value) : ""} onValueChange={(value) => field.onChange(Number(value))}>
                <SelectTrigger id="department"><SelectValue placeholder="Select a department" /></SelectTrigger>
                <SelectContent>
                  {departments.data.map((department) => (
                    <SelectItem key={department.id} value={String(department.id)}>{department.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </FormField>
        <FormField label="Code" htmlFor="code" error={errors.code?.message}>
          <Input id="code" placeholder="CS101" {...register("code")} />
        </FormField>
        <FormField label="Name" htmlFor="name" error={errors.name?.message}>
          <Input id="name" placeholder="Introduction to Programming" {...register("name")} />
        </FormField>
        <FormField label="Description" htmlFor="description" error={errors.description?.message}>
          <Textarea id="description" rows={4} {...register("description")} />
        </FormField>
        <Button type="submit" disabled={formLoading}>Create subject</Button>
      </form>
    </FormPage>
  );
};
