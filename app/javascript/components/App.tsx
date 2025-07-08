import React from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { GoogleOAuthProvider } from '@react-oauth/google';
import { GoogleLogin } from '@react-oauth/google';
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
              <GoogleLogin
                onSuccess={credentialResponse => {
                  console.log(credentialResponse);
                }}
                onError={() => {
                  console.log('Login Failed');
                }}
              />
            </header>
            <div className="container">
              <Routes>
                <Route path="/" element={<h1>Home</h1>} />
                <Route path="/posts" element={<PostsPage />} />
              </Routes>
            </div>
          </div>
        </BrowserRouter>
      </QueryClientProvider>
    </GoogleOAuthProvider>
  );
};

export default App;
