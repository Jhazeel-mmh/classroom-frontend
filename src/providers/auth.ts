import { BACKEND_BASE_URL } from "@/constants";
import { User, UserRole } from "@/types";
import type { AuthProvider } from "@refinedev/core";
import { inferAdditionalFields } from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
  baseURL: new URL(BACKEND_BASE_URL).origin,
  plugins: [
    inferAdditionalFields({
      user: { role: { type: "string", required: false }, imageCldPubId: { type: "string", required: false } },
    }),
  ],
});

const fail = (name: string, message?: string) => ({ success: false, error: { name, message: message ?? "Please try again" } });

export const authProvider: AuthProvider = {
  login: async ({ email, password }) => {
    const { error } = await authClient.signIn.email({ email, password });
    return error ? fail("Could not sign in", error.message) : { success: true, redirectTo: "/" };
  },
  register: async ({ name, email, password, role }) => {
    const { error } = await authClient.signUp.email({ name, email, password, role });
    return error ? fail("Could not create the account", error.message) : { success: true, redirectTo: "/" };
  },
  logout: async () => {
    const { error } = await authClient.signOut();
    return error ? fail("Could not sign out", error.message) : { success: true, redirectTo: "/login" };
  },
  check: async () => {
    const { data } = await authClient.getSession();
    return data ? { authenticated: true } : { authenticated: false, redirectTo: "/login" };
  },
  getPermissions: async () => {
    const { data } = await authClient.getSession();
    return (data?.user.role as UserRole | undefined) ?? null;
  },
  getIdentity: async () => {
    const { data } = await authClient.getSession();
    if (!data) return null;
    const user = data.user as unknown as User;
    const [firstName = "", ...rest] = user.name.split(" ");
    return { ...user, firstName, lastName: rest.join(" "), fullName: user.name, avatar: user.image };
  },
  onError: async (error) => (error?.statusCode === 401 ? { logout: true, redirectTo: "/login" } : { error }),
};
