import { redirect } from "next/navigation";
import { Title } from "@/app/components";
import { getPaginatedUsers } from "@/app/actions";
import { UsersTable } from "./ui/UsersTable";

export default async function Home() {
  const { ok, users = [] } = await getPaginatedUsers();

  if (!ok) {
    redirect("/auth/login");
  }

  return (
    <>
      <Title title="Usuarios" />

      <div className="mb-10">
        <UsersTable users={users} />

        {/* <Pagination totalPages={3} /> */}
      </div>
    </>
  );
}
