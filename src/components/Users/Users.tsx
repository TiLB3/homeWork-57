import type {IUser} from "../../types";
import UserItem from "./UserItem/UserItem.tsx";
import type {PropsWithChildren} from "react";

interface Props extends PropsWithChildren {
  users: IUser[];
}

const Users: React.FC<Props> = ({users, children}) => {
  return (
    <div className={"col-6 px-5"}>
      {children}
      {users.map((user: IUser) => (
        <UserItem
          key={user.id}
          userName={user.username}
          email={user.email}
          isActive={user.isActive}
          role={user.role}
        />
      ))}
    </div>
  );
};

export default Users;