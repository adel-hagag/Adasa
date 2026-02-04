import Layout from './Components/Layout/Layout'
import Home from './Components/Home/Home'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import BlogDetails from './Components/BlogDetails/BlogDetails'
import NotFound from './Components/NotFound/NotFound'
import Blog from './Components/Blog/Blog'
import About from './Components/About/About'
import ScrollToTop from './Components/ScrollToTop/ScrollToTop'

const router = createBrowserRouter([

{path: '' , element: <Layout/> , children:[
  { index: true , element: <Home/> },
  { path: 'home' , element: <Home/> },
  { path: 'blog' , element: <Blog/> },
  { path: 'blog/:slug' , element: <BlogDetails/> },
  { path:'about' , element: <About/> },
  { path:'*' , element: <NotFound/> }
  ] },
  
] )


export default function App() {
  return (
    <>
   
    {/* <ScrollToTop/> */}
    <RouterProvider router={router}/>
    
    </>
  )
}
