import React, { useEffect, useState } from 'react';
import {
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper, Typography,
  IconButton, Tooltip, Button, TablePagination
} from '@mui/material';
import AssignmentIcon from '@mui/icons-material/Assignment';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCalls, deleteCall, createCall, updateCall } from '../../redux/actions/callAction';
import { createTicket } from '../../redux/actions/ticketAction';
import Layout from '../../components/Layout';
import { Modal, Form, Input, DatePicker, Select } from 'antd';
import dayjs from 'dayjs';
import {  markNotificationsRead } from '../../redux/actions/notificationActions';
import { Snackbar, Alert } from '@mui/material';


const { TextArea } = Input;
const { Option } = Select;

export default function AgentDashboard() {
  const dispatch = useDispatch();
  const { calls, loading } = useSelector((state) => state.call);
  const user = useSelector((state) => state.auth.user);
  const [openNotification, setOpenNotification] = useState(false);


  // Pagination states
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  // Modal création appel
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();

  // Modal édition appel
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [editForm] = Form.useForm();
  const [editingCallId, setEditingCallId] = useState(null);

  // Modal création ticket
  const [isTicketModalVisible, setIsTicketModalVisible] = useState(false);
  const [selectedCallId, setSelectedCallId] = useState(null);
  const [ticketForm] = Form.useForm();

  useEffect(() => {
    dispatch(fetchCalls());
  }, [dispatch]);

  const handleDelete = (id) => {
    if (window.confirm('Voulez-vous vraiment supprimer cet appel ?')) {
      dispatch(deleteCall(id));
    }
  };

  const handleCreateTicket = (callId) => {
    setSelectedCallId(callId);
    setIsTicketModalVisible(true);
  };

  const handleTicketCreate = (values) => {
  const ticketData = {
    ...values,
    call_id: selectedCallId,
  };
  dispatch(createTicket(ticketData));
  ticketForm.resetFields();
  setIsTicketModalVisible(false);
  setOpenNotification(true);  // <-- ouvrir la notification
};

  // Ouvre modal d'édition + remplit formulaire
  const handleUpdate = (id) => {
    const callToEdit = calls.find((c) => c.id === id);
    if (!callToEdit) return;

    setEditingCallId(id);
    setIsEditModalVisible(true);

    editForm.setFieldsValue({
      client_name: callToEdit.client_name,
      client_phone: callToEdit.client_phone,
      status: callToEdit.status,
      notes: callToEdit.notes,
      start_time: callToEdit.start_time ? dayjs(callToEdit.start_time) : null,
      end_time: callToEdit.end_time ? dayjs(callToEdit.end_time) : null,
    });
  };

  const handleCreate = (values) => {
    const newCall = {
      ...values,
      start_time: values.start_time.format(),
      end_time: values.end_time.format(),
      user_id: user ? user.id : null,
    };

    dispatch(createCall(newCall));
    setIsModalVisible(false);
    form.resetFields();
  };

  // Gestion pagination
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <Layout>
      <Typography variant="h4" sx={{ mt: 2 }}>Liste des Appels</Typography>

      <Button
        type="primary"
        onClick={() => setIsModalVisible(true)}
        style={{ margin: '16px 0' }}
      >
        + Créer un appel
      </Button>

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
              <TableCell align="center">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {calls
              ?.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((call) => (
                <TableRow key={call.id}>
                  <TableCell>{call.id}</TableCell>
                  <TableCell>{call.client_name}</TableCell>
                  <TableCell>{call.client_phone}</TableCell>
                  <TableCell>{call.status}</TableCell>
                  <TableCell>{call.notes}</TableCell>
                  <TableCell>{call.start_time}</TableCell>
                  <TableCell>{call.end_time}</TableCell>
                  <TableCell align="center">
                    <Tooltip title="Modifier">
                      <IconButton onClick={() => handleUpdate(call.id)} color="primary">
                        <EditIcon />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Supprimer">
                      <IconButton onClick={() => handleDelete(call.id)} color="error">
                        <DeleteIcon />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Créer un ticket">
                      <IconButton onClick={() => handleCreateTicket(call.id)} color="success">
                        <AssignmentIcon />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={calls ? calls.length : 0}
        page={page}
        onPageChange={handleChangePage}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        rowsPerPageOptions={[5, 10, 25]}
      />

      {/* MODAL POUR AJOUTER UN NOUVEL APPEL */}
      <Modal
        title="Créer un nouvel appel"
        open={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        onOk={() => form.submit()}
        okText="Créer"
        cancelText="Annuler"
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleCreate}
        >
          <Form.Item name="client_name" label="Nom du client" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item name="client_phone" label="Téléphone" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item name="status" label="Statut" rules={[{ required: true }]}>
            <Select>
              <Option value="en_attente">En attente</Option>
              <Option value="en_cours">En cours</Option>
              <Option value="termine">Terminé</Option>
            </Select>
          </Form.Item>

          <Form.Item name="notes" label="Notes">
            <TextArea rows={3} />
          </Form.Item>

          <Form.Item name="start_time" label="Début" rules={[{ required: true }]}>
            <DatePicker showTime style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item name="end_time" label="Fin" rules={[{ required: true }]}>
            <DatePicker showTime style={{ width: '100%' }} />
          </Form.Item>
        </Form>
      </Modal>

      {/* MODAL POUR MODIFIER UN APPEL */}
      <Modal
        title="Modifier l'appel"
        open={isEditModalVisible}
        onCancel={() => setIsEditModalVisible(false)}
        onOk={() => editForm.submit()}
        okText="Mettre à jour"
        cancelText="Annuler"
      >
        <Form
          form={editForm}
          layout="vertical"
          onFinish={(values) => {
            const updatedCall = {
              ...values,
              start_time: values.start_time.format(),
              end_time: values.end_time.format(),
              user_id: user ? user.id : null,
            };
            dispatch(updateCall(editingCallId, updatedCall));
            setIsEditModalVisible(false);
          }}
        >
          <Form.Item name="client_name" label="Nom du client" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item name="client_phone" label="Téléphone" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item name="status" label="Statut" rules={[{ required: true }]}>
            <Select>
              <Option value="en_attente">En attente</Option>
              <Option value="en_cours">En cours</Option>
              <Option value="termine">Terminé</Option>
            </Select>
          </Form.Item>

          <Form.Item name="notes" label="Notes">
            <TextArea rows={3} />
          </Form.Item>

          <Form.Item name="start_time" label="Début" rules={[{ required: true }]}>
            <DatePicker showTime style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item name="end_time" label="Fin" rules={[{ required: true }]}>
            <DatePicker showTime style={{ width: '100%' }} />
          </Form.Item>
        </Form>
      </Modal>

      {/* MODAL POUR CREER UN TICKET */}
      <Modal
        title="Créer un ticket"
        open={isTicketModalVisible}
        onCancel={() => {
          ticketForm.resetFields();
          setIsTicketModalVisible(false);
        }}
        onOk={() => ticketForm.submit()}
        okText="Créer"
        cancelText="Annuler"
      >
        <Form
          form={ticketForm}
          layout="vertical"
          onFinish={handleTicketCreate}
        >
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
            initialValue="basse"
          >
            <Select >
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
            initialValue="ouvert"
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
