import { GoogleOAuthProvider } from "@react-oauth/google";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { TodoProvider } from "../hooks/useTodoContext";
import CallbackPage from "../pages/CallbackPage";
import ContextPage from "../pages/ContextPage";
import ContextPages from "../pages/ContextPages";
import PostsPage from "../pages/PostsPage";
import ReducerPage from "../pages/ReducerPage";
import RefPage from "../pages/RefPage";

const App = () => {
  const queryClient = new QueryClient();

  return (
    <GoogleOAuthProvider clientId="432305635190-kpl92bmj7f41h7482aoen4keslugcvo8.apps.googleusercontent.com">
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <TodoProvider>
            <div className="container">
              <header className="flex justify-between">
                <Link to="/">
                  <p>Google Login</p>
                </Link>
                <Link to="/posts">
                  <p>Posts</p>
                </Link>
                <Link to="/callback">
                  <p>Use Callback Hook</p>
                </Link>
                <Link to="/ref">
                  <p>Use Ref Hook</p>
                </Link>
                <Link to="/reducer">
                  <p>Use Reducer Hook</p>
                </Link>
                <Link to="/context">
                  <p>Use Context Hook</p>
                </Link>
                <Link to="/context2">
                  <p>Use Context Hook 2</p>
                </Link>
              </header>
              <div className="container">
                <Routes>
                  <Route path="/" element={<h1>Home</h1>} />
                  <Route path="/posts" element={<PostsPage />} />
                  <Route path="/callback" element={<CallbackPage />} />
                  <Route path="/ref" element={<RefPage />} />
                  <Route path="/reducer" element={<ReducerPage />} />
                  <Route path="/context" element={<ContextPage />} />
                  <Route path="/context2" element={<ContextPages />} />
                </Routes>
              </div>
            </div>
          </TodoProvider>
        </BrowserRouter>
      </QueryClientProvider>
    </GoogleOAuthProvider>
  );
};

export default App;
