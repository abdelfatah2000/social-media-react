import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";
import NotFound from "./routers/NotFound";
import Feed from "../features/posts/components/Feed";
import MainLayout from "../components/layouts/MainLayout";
import Profile from "../features/auth/components/Profile";
import AuthLayout from "../components/layouts/AuthLayout";
import LoginForm from "../features/auth/components/LoginForm";
import RegisterForm from "../features/auth/components/RegisterForm";
import ProtectedRoute from "../components/guards/ProtectedRoute";
import GuestRoute from "../components/guards/GuestRoute";
import PostDetails from "../features/posts/components/PostDetails";
import FeedLayout from "../components/layouts/FeedLayout";
import SuggestedUsers from "../features/users/components/SuggestedUsers";

const router = createBrowserRouter([
  {
    path: "",
    element: <ProtectedRoute />,
    children: [
      {
        element: <MainLayout />,
        children: [
          {
            element: <FeedLayout />,
            children: [
              {
                path: "feed",
                element: <Feed only={"following"} />,
              },
              {
                path: "my-posts",
                element: <Feed only={"me"} />,
              },
              {
                path: "community",
                element: <Feed only={"all"} />,
              },
            ],
          },
          {
            index: true,
            element: <Navigate to="/feed" replace />,
          },
          {
            path: "post/:postId",
            element: <PostDetails />,
          },
          {
            path: "profile",
            element: <Profile />,
          },
          {
            path: "suggestions",
            element: <SuggestedUsers />,
          },
          {
            path: "*",
            element: <NotFound />,
          },
        ],
      },
    ],
  },
  {
    path: "auth",
    element: <GuestRoute />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          {
            index: true,
            element: <Navigate to="/auth/login" replace />,
          },
          {
            path: "login",
            element: <LoginForm />,
          },
          {
            path: "register",
            element: <RegisterForm />,
          },
          {
            path: "*",
            element: <NotFound />,
          },
        ],
      },
    ],
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
