import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";

export default async function Home() {
  const data = await authClient.getSession();
  console.log(data)
  return (
    <div>
      <Button variant={"secondary"}>Clicke me</Button>
    </div>
  );
}
