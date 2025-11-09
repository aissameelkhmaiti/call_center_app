import React, { useEffect, useState } from 'react';
import {
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper, Typography,
  IconButton, Tooltip, TextField, Box, Pagination
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTickets, deleteTicket, updateTicket } from '../../redux/actions/ticketAction';
import Layout from '../../components/Layout';
import { Modal, Form, Input, Select, message } from 'antd';

const { TextArea } = Input;
const { Option } = Select;

export default function TicketPage() {
  const dispatch = useDispatch();
  const { tickets, loading, error } = useSelector((state) => state.ticket);

  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [currentTicket, setCurrentTicket] = useState(null);
  const [form] = Form.useForm();

  // Pagination et recherche
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const rowsPerPage = 6;

  useEffect(() => {
    dispatch(fetchTickets());
  }, [dispatch]);

  const showEditModal = (ticket) => {
    setCurrentTicket(ticket);
    setIsEditModalVisible(true);
    form.setFieldsValue({
      title: ticket.title,
      description: ticket.description,
      priority: ticket.priority,
      status: ticket.status,
    });
  };

  const handleDelete = (id) => {
    Modal.confirm({
      title: 'Confirmer la suppression',
      content: 'Voulez-vous vraiment supprimer ce ticket ?',
      okText: 'Supprimer',
      okType: 'danger',
      cancelText: 'Annuler',
      onOk() {
        dispatch(deleteTicket(id));
        message.success('Ticket supprimé');
      },
    });
  };

  const handleUpdate = (values) => {
    const updatedTicket = { ...currentTicket, ...values };
    dispatch(updateTicket(currentTicket.id, updatedTicket));
    setIsEditModalVisible(false);
    setCurrentTicket(null);
    form.resetFields();
    message.success('Ticket mis à jour');
  };

  const handleCancel = () => {
    setIsEditModalVisible(false);
    setCurrentTicket(null);
    form.resetFields();
  };

  // Filtrer les tickets selon la recherche
  const filteredTickets = tickets?.filter((t) =>
    t.title.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  // Pagination
  const pageCount = Math.ceil(filteredTickets.length / rowsPerPage);
  const paginatedTickets = filteredTickets.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage
  );

  return (
    <Layout>
      <Typography variant="h4" sx={{ mt: 2, mb: 2 }}>
        Liste des Tickets
      </Typography>

      <Box sx={{ mb: 2, maxWidth: 300 }}>
        <TextField
          label="Rechercher par titre"
          variant="outlined"
          size="small"
          fullWidth
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setPage(1); 
          }}
        />
      </Box>

      {loading ? (
        <Typography sx={{ mt: 4, textAlign: 'center' }}>Chargement des tickets...</Typography>
      ) : error ? (
        <Typography sx={{ mt: 4, textAlign: 'center', color: 'red' }}>
          Erreur : {error}
        </Typography>
      ) : filteredTickets.length === 0 ? (
        <Typography sx={{ mt: 4, textAlign: 'center' }}>Aucun ticket trouvé.</Typography>
      ) : (
        <>
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>ID</TableCell>
                  <TableCell>Titre</TableCell>
                  <TableCell>Description</TableCell>
                  <TableCell>Priorité</TableCell>
                  <TableCell>Statut</TableCell>
                  <TableCell align="center">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {paginatedTickets.map((ticket) => (
                  <TableRow key={ticket.id}>
                     <TableCell>{ticket.id}</TableCell>
                    <TableCell>{ticket.title}</TableCell>
                    <TableCell>{ticket.description}</TableCell>
                    <TableCell>{ticket.priority}</TableCell>
                    <TableCell>{ticket.status}</TableCell>
                    <TableCell align="center">
                      <Tooltip title="Modifier">
                        <IconButton onClick={() => showEditModal(ticket)} color="primary" aria-label={`Modifier ${ticket.title}`}>
                          <EditIcon />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Supprimer">
                        <IconButton onClick={() => handleDelete(ticket.id)} color="error" aria-label={`Supprimer ${ticket.title}`}>
                          <DeleteIcon />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          {pageCount > 1 && (
            <Box sx={{ mt: 2, display: 'flex', justifyContent: 'center' }}>
              <Pagination
                count={pageCount}
                page={page}
                onChange={(_, value) => setPage(value)}
                color="primary"
              />
            </Box>
          )}
        </>
      )}

      {/* MODAL EDITION TICKET */}
      <Modal
        title="Modifier le ticket"
        open={isEditModalVisible}
        onCancel={handleCancel}
        onOk={() => form.submit()}
        okText="Mettre à jour"
        cancelText="Annuler"
         destroyOnHidden
      >
        <Form form={form} layout="vertical" onFinish={handleUpdate}>
          <Form.Item
            name="title"
            label="Titre"
            rules={[{ required: true, message: 'Veuillez entrer un titre' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="description"
            label="Description"
            rules={[{ required: true, message: 'Veuillez entrer une description' }]}
          >
            <TextArea rows={4} />
          </Form.Item>

          <Form.Item
            name="priority"
            label="Priorité"
            rules={[{ required: true, message: 'Veuillez sélectionner une priorité' }]}
          >
            <Select>
              <Option value="basse">Basse</Option>
              <Option value="normale">Normale</Option>
              <Option value="haute">Haute</Option>
              <Option value="critique">Critique</Option>
            </Select>
          </Form.Item>

          <Form.Item
            name="status"
            label="Statut"
            rules={[{ required: true, message: 'Veuillez sélectionner un statut' }]}
          >
            <Select>
              <Option value="ouvert">Ouvert</Option>
              <Option value="en cours">En cours</Option>
              <Option value="fermé">Fermé</Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </Layout>
  );
}
