import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Home from './componet/home/home';
import About from './componet/about/about';
import Contact from './componet/contact/contact';
import Layout from './componet/layout/layout';
import Skills from './componet/skills/skills';
import Portfolio from './componet/portfolio/portfolio';
export default function App() {
  
  let routes = createBrowserRouter([
    {
      path: "",
      element: <Layout />,
      children: [
        { path: "/", element: <Home /> },
        { path: "/home", element: <Home /> },
        { path: "/about", element: <About /> },
        { path: "/contact", element: <Contact /> },
        { path: "/skills", element: <Skills /> },
        { path: "/portfolio", element: <Portfolio /> }
      ]
    }
  ]);

  return <RouterProvider router={routes} />
}