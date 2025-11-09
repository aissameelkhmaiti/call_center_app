import React, { useEffect, useState } from 'react';
import {
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper, Typography,
  TablePagination
} from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCallsAll } from '../../redux/actions/callAction';
import Layout from '../../components/Layout';

export default function AgentDashboard() {
  const dispatch = useDispatch();
  const { calls, loading, error } = useSelector((state) => state.call);

  // Pagination state
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  useEffect(() => {
    dispatch(fetchCallsAll());
  }, [dispatch]);

  // Gestion changement page
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  // Gestion changement nb lignes/page
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <Layout>
      <Typography variant="h4" sx={{ mt: 2, mb: 2 }}>
        Liste des Appels
      </Typography>

      {loading ? (
        <Typography>Chargement...</Typography>
      ) : error ? (
        <Typography color="error">Erreur : {error}</Typography>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>Client</TableCell>
                <TableCell>Téléphone</TableCell>
                <TableCell>Statut</TableCell>
                <TableCell>Notes</TableCell>
                <TableCell>Début</TableCell>
                <TableCell>Fin</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {(calls || [])
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((call) => (
                  <TableRow key={call.id}>
                     <TableCell>{call.id}</TableCell>
                    <TableCell>{call.client_name}</TableCell>
                    <TableCell>{call.client_phone}</TableCell>
                    <TableCell>{call.status}</TableCell>
                    <TableCell>{call.notes}</TableCell>
                    <TableCell>{call.start_time}</TableCell>
                    <TableCell>{call.end_time}</TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
          <TablePagination
            rowsPerPageOptions={[5, 10, 25]}
            component="div"
            count={calls ? calls.length : 0}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
            labelRowsPerPage="Lignes par page"
            labelDisplayedRows={({ from, to, count }) => `${from}-${to} sur ${count}`}
          />
        </TableContainer>
      )}
    </Layout>
  );
}
