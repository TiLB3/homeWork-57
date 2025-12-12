interface Props {
  userName: string;
  email: string;
  isActive: boolean;
  role: string;
}


const UserItem: React.FC<Props> = ({userName, email, isActive, role}) => {
  return (
    <div className="d-flex align-items-center p-3 bg-white shadow-sm rounded-4 gap-4 my-3">
      <h6 className="m-0 fw-semibold">{userName}</h6>
      <div className="text-muted small">
        User role: {role}
      </div>
      <div className="text-muted small">
        User Email: {email}
      </div>
      {isActive ?
        <div className="text-muted small text-end text-opacity-50">Online</div> :
        <div className="text-muted small text-end text-opacity-50">Offline</div>
      }


    </div>
  );
};

export default UserItem;