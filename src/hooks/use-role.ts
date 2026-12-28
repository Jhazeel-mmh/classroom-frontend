import { authClient } from "@/providers/auth";
import { UserRole } from "@/types";

/** The signed-in user's role. The API checks it too: this only decides what to show. */
export const useRole = () => {
  const { data } = authClient.useSession();
  return (data?.user.role as UserRole | undefined) ?? undefined;
};
