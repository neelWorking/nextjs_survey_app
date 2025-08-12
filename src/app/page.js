// app/page.js (Server Component by default)
import { cookies } from "next/headers";
import HomePage from "../Components/HomePage";

export default function Page() {
  const cookieStore = cookies();
  const authToken = cookieStore.get("authToken");
  const userLoggedIn = Boolean(authToken);

  return <HomePage userLoggedIn={userLoggedIn} />;
}
