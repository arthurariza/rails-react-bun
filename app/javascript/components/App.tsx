import { GoogleLogin, GoogleOAuthProvider } from "@react-oauth/google";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import CallbackPage from "../pages/CallbackPage";
import PostsPage from "../pages/PostsPage";

const App = () => {
  const queryClient = new QueryClient();

  return (
    <GoogleOAuthProvider clientId="432305635190-kpl92bmj7f41h7482aoen4keslugcvo8.apps.googleusercontent.com">
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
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
              <GoogleLogin
                onSuccess={(credentialResponse) => {
                  console.log(credentialResponse);
                }}
                onError={() => {
                  console.log("Login Failed");
                }}
              />
            </header>
            <div className="container">
              <Routes>
                <Route path="/" element={<h1>Home</h1>} />
                <Route path="/posts" element={<PostsPage />} />
                <Route path="/callback" element={<CallbackPage />} />
              </Routes>
            </div>
          </div>
        </BrowserRouter>
      </QueryClientProvider>
    </GoogleOAuthProvider>
  );
};

export default App;
