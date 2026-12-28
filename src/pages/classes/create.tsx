import { Breadcrumb } from '@/components/refine-ui/layout/breadcrumb'
import { CreateView } from '@/components/refine-ui/views/create-view'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { Textarea } from '@/components/ui/textarea'
import UploadWidget from '@/components/upload-widget'
import { useRole } from '@/hooks/use-role'
import { Subject, User } from '@/types'
import { useBack, useList } from '@refinedev/core'
import type { BaseRecord, HttpError } from "@refinedev/core";
import { useForm } from '@refinedev/react-hook-form'
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useFieldArray } from "react-hook-form"
import { classSchema } from '@/lib/schema'
import { z } from "zod"
import { WEEK_DAYS } from '@/constants'


type Values = z.infer<typeof classSchema>

const ClassesCreate = () => {
    const role = useRole();
    const { result: subjects } = useList<Subject>({ resource: 'subjects', pagination: { pageSize: 100 } });
    const { result: teachers } = useList<User>({
        resource: 'users',
        pagination: { pageSize: 100 },
        filters: [{ field: 'role', operator: 'eq', value: 'teacher' }],
        queryOptions: { enabled: role === 'admin' },
    });

    const back = useBack();

    const form = useForm<BaseRecord, HttpError, Values>({
        resolver: zodResolver(classSchema),
        defaultValues: {
            name: '',
            description: '',
            subjectId: 0,
            teacherId: '',
            capacity: 30,
            status: 'active',
            bannerUrl: '',
            bannerCldPubId: '',
            schedules: [],
        },
        refineCoreProps: { resource: 'classes', action: 'create', redirect: 'show' },
    })
    const schedules = useFieldArray({ control: form.control, name: 'schedules' })
    const bannerCldPubId = form.watch('bannerCldPubId')

    return (
        <CreateView className='class-view'>
            <Breadcrumb />
            <h1 className="page-title">Create a class</h1>
            <div className="intro-row">
                <p>Provide the required information below to add a class</p>
                <Button onClick={back}>Go Back</Button>
            </div>

            <Separator />
            <div className="my-4 flex items-center">
                <Card className='class-form-card'>
                    <CardHeader className='relative z-10'>
                        <CardTitle className='text-2xl pb-0 font-bold'>Fill out the form</CardTitle>
                    </CardHeader>
                    <Separator/>
                    <CardContent>
        <form id="class-form" onSubmit={form.handleSubmit(form.refineCore.onFinish)}>
          <div className="grid gap-6">
            <Controller
              name="name"
              control={form.control}
              render={({ field, fieldState }) => (
                <div className="grid gap-2">
                  <Label htmlFor="class-form-name">
                    Class Name
                  </Label>
                  <Input
                    {...field}
                    id="class-form-name"
                    aria-invalid={fieldState.invalid}
                    placeholder="Enter class name"
                    autoComplete="off"
                  />
                  {fieldState.invalid && (
                    <p className="text-sm text-destructive">{fieldState.error?.message}</p>
                  )}
                </div>
              )}
            />
            <Controller
              name="description"
              control={form.control}
              render={({ field, fieldState }) => (
                <div className="grid gap-2">
                  <Label htmlFor="class-form-description">
                    Description
                  </Label>
                  <Textarea
                    {...field}
                    id="class-form-description"
                    placeholder="Describe this class."
                    rows={6}
                    className="min-h-24 resize-none"
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.invalid && (
                    <p className="text-sm text-destructive">{fieldState.error?.message}</p>
                  )}
                </div>
              )}
            />
            <div className="grid gap-6 sm:grid-cols-2">
              <Controller
                name="subjectId"
                control={form.control}
                render={({ field, fieldState }) => (
                  <div className="grid gap-2">
                    <Label htmlFor="class-form-subject">Subject</Label>
                    <Select
                      value={field.value ? String(field.value) : ''}
                      onValueChange={(value) => field.onChange(Number(value))}
                    >
                      <SelectTrigger id="class-form-subject" aria-invalid={fieldState.invalid}>
                        <SelectValue placeholder="Select a subject" />
                      </SelectTrigger>
                      <SelectContent>
                        {subjects.data.map((subject) => (
                          <SelectItem key={subject.id} value={String(subject.id)}>
                            {subject.name} ({subject.code})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {fieldState.invalid && (
                      <p className="text-sm text-destructive">{fieldState.error?.message}</p>
                    )}
                  </div>
                )}
              />
              {role === 'admin' && (
              <Controller
                name="teacherId"
                control={form.control}
                render={({ field, fieldState }) => (
                  <div className="grid gap-2">
                    <Label htmlFor="class-form-teacher">Teacher</Label>
                    <Select value={field.value ?? ''} onValueChange={field.onChange}>
                      <SelectTrigger id="class-form-teacher" aria-invalid={fieldState.invalid}>
                        <SelectValue placeholder="Select a teacher" />
                      </SelectTrigger>
                      <SelectContent>
                        {teachers.data.map((teacher) => (
                          <SelectItem key={teacher.id} value={teacher.id}>
                            {teacher.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {fieldState.invalid && (
                      <p className="text-sm text-destructive">{fieldState.error?.message}</p>
                    )}
                  </div>
                )}
              />
              )}
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              <Controller
                name="capacity"
                control={form.control}
                render={({ field, fieldState }) => (
                  <div className="grid gap-2">
                    <Label htmlFor="class-form-capacity">Student Capacity</Label>
                    <Input
                      id="class-form-capacity"
                      type="number"
                      min={1}
                      step={1}
                      value={field.value === undefined ? '' : String(field.value)}
                      onChange={(event) => field.onChange(event.target.value)}
                      aria-invalid={fieldState.invalid}
                      placeholder="Enter maximum students"
                    />
                    {fieldState.invalid && (
                      <p className="text-sm text-destructive">{fieldState.error?.message}</p>
                    )}
                  </div>
                )}
              />
              <Controller
                name="status"
                control={form.control}
                render={({ field, fieldState }) => (
                  <div className="grid gap-2">
                    <Label htmlFor="class-form-status">Status</Label>
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger id="class-form-status" aria-invalid={fieldState.invalid}>
                        <SelectValue placeholder="Select a status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="inactive">Inactive</SelectItem>
                      </SelectContent>
                    </Select>
                    {fieldState.invalid && (
                      <p className="text-sm text-destructive">{fieldState.error?.message}</p>
                    )}
                  </div>
                )}
              />
            </div>
            <Controller
              name="bannerUrl"
              control={form.control}
              render={({ field, fieldState }) => (
                <div className="grid gap-2">
                  <Label>Banner Image</Label>
                  <UploadWidget
                    value={
                      field.value && bannerCldPubId
                        ? { url: field.value, publicId: bannerCldPubId }
                        : null
                    }
                    onChange={(uploadedImage) => {
                      field.onChange(uploadedImage?.url ?? '')
                      form.setValue('bannerCldPubId', uploadedImage?.publicId ?? '', {
                        shouldDirty: true,
                        shouldValidate: true,
                      })
                    }}
                  />
                  {fieldState.invalid && (
                    <p className="text-sm text-destructive">{fieldState.error?.message}</p>
                  )}
                  {form.formState.errors.bannerCldPubId && (
                    <p className="text-sm text-destructive">
                      {form.formState.errors.bannerCldPubId.message}
                    </p>
                  )}
                </div>
              )}
            />
            <fieldset className="grid gap-3">
              <legend className="text-sm font-medium">Schedule</legend>
              {schedules.fields.map((slot, index) => (
                <div key={slot.id} className="flex flex-wrap items-end gap-2">
                  <select aria-label="Day" className="border-input bg-background h-9 rounded-md border px-2 text-sm" {...form.register(`schedules.${index}.day`)}>
                    {WEEK_DAYS.map((day) => <option key={day}>{day}</option>)}
                  </select>
                  <Input type="time" aria-label="Starts" className="w-32" {...form.register(`schedules.${index}.startTime`)} />
                  <Input type="time" aria-label="Ends" className="w-32" {...form.register(`schedules.${index}.endTime`)} />
                  <Button type="button" variant="ghost" onClick={() => schedules.remove(index)}>Remove</Button>
                  {form.formState.errors.schedules?.[index] && (
                    <p className="w-full text-sm text-destructive">
                      {form.formState.errors.schedules[index]?.endTime?.message ?? form.formState.errors.schedules[index]?.startTime?.message}
                    </p>
                  )}
                </div>
              ))}
              <Button type="button" variant="outline" className="justify-self-start" onClick={() => schedules.append({ day: WEEK_DAYS[0]!, startTime: '09:00', endTime: '10:00' })}>
                Add time slot
              </Button>
            </fieldset>
          </div>
        </form>
      </CardContent>
      <CardFooter>
        <div className="flex items-center gap-2">
          <Button type="button" variant="outline" onClick={() => form.reset()}>
            Reset
          </Button>
          <Button type="submit" form="class-form" disabled={form.refineCore.formLoading}>
            Create class
          </Button>
        </div>
      </CardFooter>
                </Card>
            </div>
        </CreateView>
    )
}

export default ClassesCreate
