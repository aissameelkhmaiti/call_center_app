import React, { useEffect, useState } from 'react';
import {
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper, Typography,
  IconButton, Tooltip, TablePagination
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTicketsAll, deleteTicket, updateTicket } from '../../redux/actions/ticketAction';
import Layout from '../../components/Layout';
import { Modal, Form, Input, Select } from 'antd';

const { TextArea } = Input;
const { Option } = Select;

export default function TicketPage() {
  const dispatch = useDispatch();
  const { tickets, loading } = useSelector((state) => state.ticket);

  // Modal édition ticket
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [currentTicket, setCurrentTicket] = useState(null);
  const [editForm] = Form.useForm();

  // Pagination state
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  useEffect(() => {
    dispatch(fetchTicketsAll());
  }, [dispatch]);

  const showEditModal = (ticket) => {
    setCurrentTicket(ticket);
    setIsEditModalVisible(true);
    editForm.setFieldsValue({
      title: ticket.title,
      description: ticket.description,
      priority: ticket.priority,
      status: ticket.status,
    });
  };

  const handleDelete = (id) => {
    if (window.confirm('Voulez-vous vraiment supprimer ce ticket ?')) {
      dispatch(deleteTicket(id));
    }
  };

  const handleUpdate = (values) => {
    const TicketUpdated = { ...currentTicket, ...values };
    dispatch(updateTicket(currentTicket.id, TicketUpdated));
    setIsEditModalVisible(false);
    setCurrentTicket(null);
    editForm.resetFields();
  };

  const handleCancel = () => {
    setIsEditModalVisible(false);
    setCurrentTicket(null);
    editForm.resetFields();
  };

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
        Liste des Tickets
      </Typography>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
               <TableCell>ID</TableCell>
              <TableCell>Titre</TableCell>
              <TableCell>Description</TableCell>
              <TableCell>Priorité</TableCell>
              <TableCell>Statut</TableCell>
               
            </TableRow>
          </TableHead>
          <TableBody>
            {(tickets || [])
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((ticket) => (
                <TableRow key={ticket.id}>
                   <TableCell>{ticket.id}</TableCell>
                  <TableCell>{ticket.title}</TableCell>
                  <TableCell>{ticket.description}</TableCell>
                  <TableCell>{ticket.priority}</TableCell>
                  <TableCell>{ticket.status}</TableCell>
                   
                </TableRow>
              ))}
          </TableBody>
        </Table>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={tickets ? tickets.length : 0}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          labelRowsPerPage="Lignes par page"
          labelDisplayedRows={({ from, to, count }) => `${from}-${to} sur ${count}`}
        />
      </TableContainer>

      {/* MODAL EDITION TICKET */}
      <Modal
        title="Modifier le ticket"
        open={isEditModalVisible}
        onCancel={handleCancel}
        onOk={() => editForm.submit()}
        okText="Mettre à jour"
        cancelText="Annuler"
      >
        <Form form={editForm} layout="vertical" onFinish={handleUpdate}>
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
            <Select placeholder="Sélectionnez la priorité">
              <Option value="basse">Basse</Option>
              <Option value="moyenne">Moyenne</Option>
              <Option value="haute">Haute</Option>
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
