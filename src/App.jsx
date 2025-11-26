import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools"
import { Login } from "./components/Login";
import { UserData } from "./models/userModelTanstack";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="card">
        <ReactQueryDevtools />
        <Login />
        <UserData />
      </div>
    </QueryClientProvider>
  );
}

export default App
