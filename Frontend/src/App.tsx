import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { SignIn } from './Pages/SignIn'
import { SignUp } from './Pages/SignUp'
import { Blog } from './Pages/Blog'
import { Blogs } from './Pages/Blogs'
import { Layout } from './Pages/Layout'
import { Publish } from './Pages/Publish'
import { GetStarted } from './Pages/GetStarted'
// import { SignupDialog } from './components/Signup-Dialog'
import { Library } from './Pages/Library'
import { ThemeProvider } from './context/ThemeContext'
import { Book } from './Pages/Book'

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/publish" element={<Publish />} />
          <Route path="/getstarted" element={<GetStarted />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/signin" element={<SignIn />} />
          <Route element={<Layout />}>
            <Route path="/library/:id" element={<Book />} />
            <Route path="/library" element={<Library />} />
            <Route path="/blog/:id" element={<Blog />} />
            <Route path="/blogs" element={<Blogs />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App