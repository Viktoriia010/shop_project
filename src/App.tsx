
import './App.css'
import {RouterProvider} from "react-router-dom";
import {routes} from "@/routes.tsx";
// import {useState} from "react";
// import Modal from "@/components/another/Modal.tsx";

function App() {
    // const [open, setOpen] = useState(false);
    //
    // const closeModal = () => setOpen(!open);

  return (
      <div>
        <RouterProvider router={routes}></RouterProvider>
          {/*<button onClick={() => setOpen(!open)}>Show Modal</button>*/}
          {/*<Modal open={open} closeModal={closeModal}>*/}
          {/*    <h2>Info from modal window</h2>*/}
          {/*</Modal>*/}
      </div>

  )
}

export default App
