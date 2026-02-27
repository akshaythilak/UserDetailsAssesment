import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Divider,
  Stack,
  Chip,
  CircularProgress,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import type { User } from "../types/user.types";
import { UsersService } from "../api/user.service";

const UserDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    UsersService.getUserById(Number(id))
      .then(setUser)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading)
    return (
      <Box display="flex" justifyContent="center" mt={10}>
        <CircularProgress />
      </Box>
    );

  if (!user) return <Typography>User not found</Typography>;



  return (
    <Box maxWidth={900} mx="auto" mt={5} px={2}>
      <Button
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate(-1)}
        sx={{ mb: 3 }}
      >
        Back
      </Button>

      <Card sx={{ borderRadius: 4, boxShadow: 5 }}>
        <CardContent>
          <Stack direction="row" spacing={3} alignItems="center">
            <Box>
              <Typography variant="h4" fontWeight={600}>
                {user.name}
              </Typography>
              <Typography color="text.secondary">
                @{user.username}
              </Typography>
              <Chip
                label={user.company.name}
                sx={{ mt: 1 }}
                color="primary"
                variant="outlined"
              />
            </Box>
          </Stack>
          <Divider sx={{ my: 3 }} />
          <Box
            display="flex"
            flexDirection={{ xs: "column", md: "row" }}
            gap={5}
          >
            <Stack spacing={2} flex={1}>
              <Typography variant="h6">Contact Info</Typography>
              <Typography>Email: {user.email}</Typography>
              <Typography>Phone: {user.phone}</Typography>
              <Typography>Website: {user.website}</Typography>
            </Stack>

            <Stack spacing={2} flex={1}>
              <Typography variant="h6">Address</Typography>
              <Typography>
                {user.address.street}, {user.address.suite}
              </Typography>
              <Typography>
                {user.address.city} - {user.address.zipcode}
              </Typography>
              <Typography>
                Geo: {user.address.geo.lat}, {user.address.geo.lng}
              </Typography>
            </Stack>
          </Box>
          <Divider sx={{ my: 4 }} />
          <Stack spacing={1}>
            <Typography variant="h6">Company</Typography>
            <Typography fontWeight={500}>
              {user.company.name}
            </Typography>
            <Typography color="text.secondary">
              "{user.company.catchPhrase}"
            </Typography>
            <Typography>{user.company.bs}</Typography>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
};

export default UserDetailsPage;