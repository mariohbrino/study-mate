import { auth } from "@clerk/nextjs/server";

import Navigation from "@/components/Navigation";

export default async function AuthNavigation() {
  const { userId } = await auth();

  return <Navigation initialSignedIn={Boolean(userId)} />;
}
