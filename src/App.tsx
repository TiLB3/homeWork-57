import './App.css'
import ToolBar from "./components/UI/ToolBar/ToolBar.tsx";
import UserForm from "./components/UserForm/UserForm.tsx";
import type {IUser} from "./types";
import {ToastContainer} from "react-toastify";

const App = () => {
  const addUser = (user: IUser) => {
    console.log(user);
  }

  return (
    <>
      <ToastContainer />
      <header className={"mb-5"}><ToolBar /></header>
      <main className={"container"}>
        <UserForm addUser={addUser} />
      </main>

    </>
  );
}

export default App
