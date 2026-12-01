import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home",
};

export default function Home() {
  return (
    <div className="flex flex-1 grow flex-col items-center justify-center">
      <main className="">Coming Soon</main>
    </div>
  );
}
