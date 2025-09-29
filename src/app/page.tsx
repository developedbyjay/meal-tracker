import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <Button>
      <Link href="/login">Login</Link>
    </Button>
  );
}
