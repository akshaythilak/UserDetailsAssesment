import { useEffect, useState } from "react";
import { UsersService } from "../api/user.service";
import type { User } from "../types/user.types";
import UsersList from "./UsersList";

const UsersPage = () => {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    UsersService.getUsers().then(setUsers);
  }, []);

  return (
    <div>
      <UsersList users={users} />
    </div>
  );
};

export default UsersPage;