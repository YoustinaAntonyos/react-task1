
import Home from "./pages/Home/Home"
import MoveDetails from "./pages/MoveDetails/MoveDetails"
import { BrowserRouter, Route, Routes } from 'react-router'
import Blog from "./pages/Blog/Blog"
import AboutUs from "./pages/AboutUs/AboutUs"
import NotFound from "./pages/NotFound/NotFound"

function App(post) {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/blog' element={<Blog />} />
          <Route path='/blog/:slug' element={<MoveDetails />} />
          <Route post={post} element={<MoveDetails />} />
          <Route path="/aboutus" element={<AboutUs />} />
          <Route path='*' element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
