import type { BaseRecord, HttpError } from "@refinedev/core";
import { FormField } from "@/components/form-field";
import { FormPage } from "@/components/form-page";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { departmentSchema } from "@/lib/schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "@refinedev/react-hook-form";
import { z } from "zod";

type Values = z.infer<typeof departmentSchema>;

export const DepartmentsCreate = () => {
  const { refineCore: { onFinish, formLoading }, register, handleSubmit, formState: { errors } } = useForm<BaseRecord, HttpError, Values>({
    resolver: zodResolver(departmentSchema),
    defaultValues: { code: "", name: "", description: "" },
    refineCoreProps: { resource: "departments", action: "create" },
  });

  return (
    <FormPage title="Create a department" intro="Departments group the subjects of the school">
      <form onSubmit={handleSubmit(onFinish)} className="grid gap-6">
        <FormField label="Code" htmlFor="code" error={errors.code?.message}>
          <Input id="code" placeholder="CS" {...register("code")} />
        </FormField>
        <FormField label="Name" htmlFor="name" error={errors.name?.message}>
          <Input id="name" placeholder="Computer Science" {...register("name")} />
        </FormField>
        <FormField label="Description" htmlFor="description" error={errors.description?.message}>
          <Textarea id="description" rows={4} {...register("description")} />
        </FormField>
        <Button type="submit" disabled={formLoading}>Create department</Button>
      </form>
    </FormPage>
  );
};
