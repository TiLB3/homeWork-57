import {useState} from "react";
import type {IUser, UserMutation} from "../../types";
import {toast} from "react-toastify";

interface Props {
  addUser: (user: IUser) => void;
}

const UserForm: React.FC<Props> = ({addUser}) => {
  const [form, setForm] = useState<UserMutation>({
    username: "",
    email: "",
    isActive: false,
    role: "User"
  });

  const onInputChange = (event: React.ChangeEvent<HTMLInputElement> | React.ChangeEvent<HTMLSelectElement>) => {
    setForm(prevState => ({
      ...prevState,
      [event.target.name]: event.target.value,
    }))
  }

  const onCheckBoxInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm(prevState => ({
      ...prevState,
      [e.target.name]: e.target.checked,
    }))
  }

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (form.username.trim().length > 0 && form.email.trim().length > 0 && form.role.trim().length > 0) {
      addUser({
        ...form,
        id: Date.now().toString(),
      });

      setForm({username: "", email: "", isActive: false, role: "User"});
      toast.success("User create successfully!");
    } else {

      toast.error("Please enter a valid Username,Email or Role");
    }
  }

  return (
    <div className="col-6 px-5 border-end border-2">
      <h4>User Form</h4>
      <form
        action="#"
        onSubmit={onSubmit}
      >
        <div className={"form-group my-3"}>
          <label htmlFor="name">User name</label>
          <input
            type="text"
            name="username"
            id="name"
            className="form-control"
            value={form.username}
            onChange={onInputChange}
          />
        </div>
        <div className={"form-group my-3"}>
          <label htmlFor="email">User email</label>
          <input
            type="email"
            name="email"
            id="email"
            className="form-control"
            value={form.email}
            onChange={onInputChange}
          />
        </div>
        <div className="form-check">
          <input
            className="form-check-input"
            type="checkbox"
            id="defaultCheck1"
            name="isActive"
            onChange={onCheckBoxInputChange}
          />
          <label
            className="form-check-label"
            htmlFor="defaultCheck1"
          >
            User state
          </label>
        </div>
        <div className={"form-group my-3"}>
          <select
            className="form-select"
            aria-label="Default select example"
            value={form.role}
            onChange={onInputChange}
            name="role"

          >
            <option value="User">User</option>
            <option value="Editor">Editor</option>
            <option value="Admin">Admin</option>
          </select>
        </div>
        <button
          type={"submit"}
          className={"btn btn-primary fs-4"}
        >Create
        </button>
      </form>
    </div>
  );
};

export default UserForm;