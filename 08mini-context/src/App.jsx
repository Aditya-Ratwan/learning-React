import './App.css'
import UserContextProvider from './context/userContextProvider'
import Login from './components/login'
import Profile from './components/Profile'

function App() {

  return (
    <UserContextProvider>
     <h1>hello</h1>
     <Login />
     <Profile />
    </ UserContextProvider>
  )
}

export default App
