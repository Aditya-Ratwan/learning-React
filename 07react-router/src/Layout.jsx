import { useState } from 'react'
import './root.css'
import { Outlet } from 'react-router'
import Header from "./components/header/header"
import Footer from "./components/footer/footer"

function root() {
  const [count, setCount] = useState(0)

  return (
    <>
        <Header />
        <Outlet />
        <Footer />
    </>
  )
}

export default root
