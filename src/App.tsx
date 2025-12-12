import './App.css'
import ToolBar from "./components/UI/ToolBar/ToolBar.tsx";
import UserForm from "./components/UserForm/UserForm.tsx";
import type {IUser} from "./types";
import {ToastContainer} from "react-toastify";
import {useState} from "react";
import Users from "./components/Users/Users.tsx";
import UserItem from "./components/Users/UserItem/UserItem.tsx";

const App = () => {
  const [users, setUsers] = useState<IUser[]>([]);

  const addUser = (user: IUser) => {
    setUsers([...users, user]);
  }

  return (
    <>
      <ToastContainer />
      <header className={"mb-5"}><ToolBar /></header>
      <main className={"container "}>
        <div className={"row"}>
          <UserForm addUser={addUser} />
          <Users users={users}>
            <UserItem userName={"Tim"} email={"tim@gmail.com"} role={"User"} isActive={false}/>
            <UserItem userName={"Dima"} email={"dima@gmail.com"} role={"Editor"} isActive={true}/>
            <UserItem userName={"Dina"} email={"dina@gmail.com"} role={"Admin"} isActive={true}/>
          </Users>
        </div>
      </main>

    </>
  );
}

export default App
