import { InputPassword } from "@/components/refine-ui/form/input-password";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLink, useLogin } from "@refinedev/core";
import { FormEvent, useState } from "react";

export const SignInForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const Link = useLink();
  const { mutate: login, isPending } = useLogin();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    login({ email, password });
  };

  return (
    <div className="sign-up">
      <Card className="card">
        <CardHeader className="header">
          <CardTitle className="title">Sign in</CardTitle>
          <CardDescription className="description">Welcome back to Classroom.</CardDescription>
        </CardHeader>
        <CardContent className="content">
          <form onSubmit={handleSubmit} className="form">
            <div className="field">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className="field">
              <Label htmlFor="password">Password</Label>
              <InputPassword id="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            <Button type="submit" size="lg" className="submit" disabled={isPending}>
              {isPending ? "Signing in…" : "Sign in"}
            </Button>
          </form>
        </CardContent>
        <CardFooter className="footer">
          <div>
            <span>No account yet?</span>
            <Link to="/register">Create one</Link>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
};
