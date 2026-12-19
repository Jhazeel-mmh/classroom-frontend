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
import { useBack } from '@refinedev/core'
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { classSchema } from '@/lib/schema'
import { z } from "zod"


const ClassesCreate = () => {
    const mockSubjects = [
        { id: 1, name: 'Computer Science', code: 'CS' },
        { id: 2, name: 'Mathematics', code: 'MATH' },
        { id: 3, name: 'Physics', code: 'PHY' },
    ];
    const mockTeachers = [
        { id: 'teacher-1', name: 'Alex Morgan' },
        { id: 'teacher-2', name: 'Jamie Lee' },
        { id: 'teacher-3', name: 'Taylor Chen' },
    ];

    const back = useBack();

    const form = useForm({
    resolver: zodResolver(classSchema),
    defaultValues: {
        name: '',
        description: '',
        subjectId: 0,
        teacherId: '',
        capacity: 0,
        status: 'active',
        bannerUrl: '',
        bannerCldPubId: '',
        },
    })
    const bannerCldPubId = form.watch('bannerCldPubId')

   function onSubmit(data: z.infer<typeof classSchema>) {
        try {
            // Do something with the form values.
            console.log(data)

        } catch (error) {
            console.error("Error creating clases", error);
        }
    }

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
        <form id="form-rhf-demo" onSubmit={form.handleSubmit(onSubmit)}>
          <div className="grid gap-6">
            <Controller
              name="name"
              control={form.control}
              render={({ field, fieldState }) => (
                <div className="grid gap-2">
                  <Label htmlFor="form-rhf-demo-name">
                    Class Name
                  </Label>
                  <Input
                    {...field}
                    id="form-rhf-demo-name"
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
                  <Label htmlFor="form-rhf-demo-description">
                    Description
                  </Label>
                  <Textarea
                    {...field}
                    id="form-rhf-demo-description"
                    placeholder="Describe this class."
                    rows={6}
                    className="min-h-24 resize-none"
                    aria-invalid={fieldState.invalid}
                  />
                  <p className="text-sm text-muted-foreground">
                    {(field.value ?? '').length}/100 characters
                  </p>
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
                    <Label htmlFor="form-rhf-demo-subject">Subject</Label>
                    <Select
                      value={field.value ? String(field.value) : ''}
                      onValueChange={(value) => field.onChange(Number(value))}
                    >
                      <SelectTrigger id="form-rhf-demo-subject" aria-invalid={fieldState.invalid}>
                        <SelectValue placeholder="Select a subject" />
                      </SelectTrigger>
                      <SelectContent>
                        {mockSubjects.map((subject) => (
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
              <Controller
                name="teacherId"
                control={form.control}
                render={({ field, fieldState }) => (
                  <div className="grid gap-2">
                    <Label htmlFor="form-rhf-demo-teacher">Teacher</Label>
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger id="form-rhf-demo-teacher" aria-invalid={fieldState.invalid}>
                        <SelectValue placeholder="Select a teacher" />
                      </SelectTrigger>
                      <SelectContent>
                        {mockTeachers.map((teacher) => (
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
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              <Controller
                name="capacity"
                control={form.control}
                render={({ field, fieldState }) => (
                  <div className="grid gap-2">
                    <Label htmlFor="form-rhf-demo-capacity">Student Capacity</Label>
                    <Input
                      id="form-rhf-demo-capacity"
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
                    <Label htmlFor="form-rhf-demo-status">Status</Label>
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger id="form-rhf-demo-status" aria-invalid={fieldState.invalid}>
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
          </div>
        </form>
      </CardContent>
      <CardFooter>
        <div className="flex items-center gap-2">
          <Button type="button" variant="outline" onClick={() => form.reset()}>
            Reset
          </Button>
          <Button type="submit" form="form-rhf-demo">
            Submit
          </Button>
        </div>
      </CardFooter>
                </Card>
            </div>
        </CreateView>
    )
}

export default ClassesCreate
