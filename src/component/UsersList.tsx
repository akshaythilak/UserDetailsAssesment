import {
  Card,
  CardContent,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TableContainer,
  Paper,
  Box,
  CircularProgress,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import type { User } from "../types/user.types";

interface Props {
  users: User[];
  loading?: boolean;
}

const UsersTable = ({ users, loading }: Props) => {
  const navigate = useNavigate();

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" mt={5}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Card
      sx={{
        borderRadius: 4,
        boxShadow: 4,
      }}
    >
      <CardContent>
        <Typography variant="h5" fontWeight={600} mb={3}>
          Users List
        </Typography>

        <TableContainer component={Paper} elevation={0}>
          <Table stickyHeader>
            <TableHead>
              <TableRow>
                <TableCell>#</TableCell>
                <TableCell>User</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Company</TableCell>
                <TableCell>City</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {users?.length ? (
                users.map((user, index) => {
                  return (
                    <TableRow
                      key={user.id}
                      hover
                      sx={{ cursor: "pointer" }}
                      onClick={() => navigate(`/users/${user.id}`)}
                    >
                      <TableCell>{index + 1}</TableCell>

                      <TableCell>{user.name}</TableCell>
                      <TableCell>{user.email}</TableCell>
                      <TableCell>{user.company.name}</TableCell>
                      <TableCell>{user.address.city}</TableCell>
                    </TableRow>
                  );
                })
              ) : (
                <TableRow>
                  <TableCell colSpan={5}>No Users Found</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent>
    </Card>
  );
};

export default UsersTable;
