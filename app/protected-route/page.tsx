import { auth, currentUser } from "@clerk/nextjs/server";

export default async function ProtectedRoute() {
  const user = await currentUser();
  console.log("user", user);
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-3xl font-bold mb-4">Protected Route</h1>
      <p className="text-lg">
        You are successfully authenticated to view this page.
      </p>
    </div>
  );
}
