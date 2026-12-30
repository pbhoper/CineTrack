import './App.css'
import {RouterProvider} from "@tanstack/react-router";
import {router} from "./app/router.tsx";
import { MediaCollectionsProvider } from "./context/MediaCollectionsContext.tsx";

function App() {

  return (
    <MediaCollectionsProvider>
    <RouterProvider router={router}/>
    </MediaCollectionsProvider>
  )
}

export default App
