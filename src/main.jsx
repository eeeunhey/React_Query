import ReactDOM from "react-dom/client"; // ✅ 추가

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import "./index.css";
import App from "./App.jsx";
import HomePage from "./page/HomePage.jsx";
import ReactQueryPage from "./page/ReactQueryPage.jsx";

const router = createBrowserRouter([
  {
    path:"/",
    element:<App />,
    children:[
      {index:true, element: <HomePage/>},
      {path:"query", element:<ReactQueryPage />},
    ],
  }
]);

const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById("root")).render(
  <QueryClientProvider client={queryClient}>
    <RouterProvider router={router} />
    <ReactQueryDevtools initialIsOpen={false} buttonPosition="top-right"/>
  </QueryClientProvider>

);



// const queryClient = new QueryClient();
// createRoot(document.getElementById('root')).render(
//   <QueryClientProvider client={queryClient}>
//     <App />
//     <ReactQueryDevtools initialIsOpen={false} buttonPosition="top-right"/>
//   </QueryClientProvider >
// )
