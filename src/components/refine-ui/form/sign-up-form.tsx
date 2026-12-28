import { InputPassword } from "@/components/refine-ui/form/input-password";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { USER_ROLES } from "@/constants";
import { cn } from "@/lib/utils";
import { useLink, useRegister } from "@refinedev/core";
import { GraduationCap, School } from "lucide-react";
import { FormEvent, useState } from "react";

const ROLES = [
  { value: USER_ROLES.STUDENT, label: "Student", icon: GraduationCap },
  { value: USER_ROLES.TEACHER, label: "Teacher", icon: School },
];

export const SignUpForm = () => {
  const [role, setRole] = useState<string>(USER_ROLES.STUDENT);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const Link = useLink();
  const { mutate: register, isPending } = useRegister();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    register({ name: name.trim(), email, password, role });
  };

  return (
    <div className="sign-up">
      <Card className="card">
        <CardHeader className="header">
          <CardTitle className="title">Sign up</CardTitle>
          <CardDescription className="description">Create your Classroom account.</CardDescription>
        </CardHeader>
        <CardContent className="content">
          <form onSubmit={handleSubmit} className="form">
            <div className="roles" role="group" aria-label="I am a">
              {ROLES.map(({ value, label, icon: Icon }) => (
                <button
                  key={value}
                  type="button"
                  className={cn("role-button", role === value && "is-active")}
                  aria-pressed={role === value}
                  onClick={() => setRole(value)}
                >
                  <Icon />
                  <span>{label}</span>
                </button>
              ))}
            </div>
            <div className="field">
              <Label htmlFor="name">Full name</Label>
              <Input id="name" autoComplete="name" required minLength={2} value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="field">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className="field">
              <Label htmlFor="password">Password (8 characters or more)</Label>
              <InputPassword id="password" autoComplete="new-password" required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            <Button type="submit" size="lg" className="submit" disabled={isPending}>
              {isPending ? "Creating account…" : "Create account"}
            </Button>
          </form>
        </CardContent>
        <CardFooter className="footer">
          <div>
            <span>Already have an account?</span>
            <Link to="/login">Sign in</Link>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
};
