import { Breadcrumb } from "@/components/refine-ui/layout/breadcrumb";
import { CreateView } from "@/components/refine-ui/views/create-view";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useBack } from "@refinedev/core";
import { PropsWithChildren } from "react";

export const FormPage = ({ title, intro, children }: PropsWithChildren<{ title: string; intro: string }>) => {
  const back = useBack();

  return (
    <CreateView className="class-view">
      <Breadcrumb />
      <h1 className="page-title">{title}</h1>
      <div className="intro-row">
        <p>{intro}</p>
        <Button onClick={back}>Go back</Button>
      </div>
      <Separator />
      <Card className="class-form-card">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">Fill out the form</CardTitle>
        </CardHeader>
        <Separator />
        <CardContent>{children}</CardContent>
      </Card>
    </CreateView>
  );
};
