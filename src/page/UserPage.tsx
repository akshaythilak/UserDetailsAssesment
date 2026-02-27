import { useEffect, useState } from "react";
import { UsersService } from "../api/user.service";
import type { User } from "../types/user.types";
import UsersList from "../component/UsersList";

const UsersPage = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    UsersService.getUsers()
      .then(setUsers)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div style={{ padding: 30 }}>
      <UsersList users={users} loading={loading} />
    </div>
  );
};

export default UsersPage;