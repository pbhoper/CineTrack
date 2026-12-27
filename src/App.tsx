import './App.css'
import {RouterProvider} from "@tanstack/react-router";
import {router} from "./app/router.tsx";

function App() {

  return (
    <RouterProvider router={router}/>
  )
}

export default App
