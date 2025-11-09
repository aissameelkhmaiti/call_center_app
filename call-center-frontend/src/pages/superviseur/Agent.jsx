import React, { useEffect, useState } from 'react';
import {
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper, Typography,
  IconButton, Tooltip, Button,
  TablePagination
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useDispatch, useSelector } from 'react-redux';
import Layout from '../../components/Layout';
import { Modal, Form, Input, Select } from 'antd';
import {
  fetchAgents,
  updateAgent,
  deleteAgent,
} from '../../redux/actions/agentAction';

import { register } from '../../redux/actions/authAction';

const { Option } = Select;

export default function Agent() {
  const dispatch = useDispatch();
  const { agents } = useSelector((state) => state.agent);

  // États pour modals
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [isCreateModalVisible, setIsCreateModalVisible] = useState(false);

  const [currentAgent, setCurrentAgent] = useState(null);

  const [editForm] = Form.useForm();
  const [createForm] = Form.useForm();

  // États pour la pagination
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  useEffect(() => {
    dispatch(fetchAgents());
  }, [dispatch]);

  const showEditModal = (agent) => {
    setCurrentAgent(agent);
    setIsEditModalVisible(true);
    editForm.setFieldsValue({
      name: agent.name,
      email: agent.email,
      role: agent.role
    });
  };

  const handleUpdate = (values) => {
    const updatedAgent = { ...currentAgent, ...values };
    dispatch(updateAgent(currentAgent.id, updatedAgent));
    setIsEditModalVisible(false);
    editForm.resetFields();
  };

  const handleDelete = (id) => {
    if (window.confirm("Voulez-vous vraiment supprimer cet agent ?")) {
      dispatch(deleteAgent(id));
    }
  };

  const handleCancelEdit = () => {
    setIsEditModalVisible(false);
    editForm.resetFields();
  };

  // --- Fonctions modal création ---

  const showCreateModal = () => {
    setIsCreateModalVisible(true);
  };

  const handleCreate = (values) => {
    dispatch(register(values));  // action à créer dans Redux
    setIsCreateModalVisible(false);
    createForm.resetFields();
  };

  const handleCancelCreate = () => {
    setIsCreateModalVisible(false);
    createForm.resetFields();
  };

  // Gestion du changement de page
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  // Gestion du changement de lignes par page
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <Layout>
      <Typography variant="h4" sx={{ mt: 2, mb: 2 }}>
        Liste des Agents
      </Typography>

      <Button
        type="primary"
        onClick={showCreateModal}
        style={{ margin: '16px 0' }}
      >
        + Créer un Agent
      </Button>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Nom</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Rôle</TableCell>
              <TableCell align="center">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {(agents || [])
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((agent) => (
                <TableRow key={agent.id}>
                  <TableCell>{agent.id}</TableCell>
                  <TableCell>{agent.name}</TableCell>
                  <TableCell>{agent.email}</TableCell>
                  <TableCell>{agent.role}</TableCell>
                  <TableCell align="center">
                    <Tooltip title="Modifier">
                      <IconButton onClick={() => showEditModal(agent)} color="primary">
                        <EditIcon />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Supprimer">
                      <IconButton onClick={() => handleDelete(agent.id)} color="error">
                        <DeleteIcon />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={agents ? agents.length : 0}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          labelRowsPerPage="Lignes par page"
          labelDisplayedRows={({ from, to, count }) => `${from}-${to} sur ${count}`}
        />
      </TableContainer>

      {/* MODAL DE MODIFICATION */}
      <Modal
        title="Modifier l'agent"
        open={isEditModalVisible}
        onCancel={handleCancelEdit}
        onOk={() => editForm.submit()}
        okText="Mettre à jour"
        cancelText="Annuler"
      >
        <Form form={editForm} layout="vertical" onFinish={handleUpdate}>
          <Form.Item
            name="name"
            label="Nom"
            rules={[{ required: true, message: 'Veuillez entrer un nom' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="email"
            label="Email"
            rules={[{ required: true, type: 'email', message: 'Email invalide' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="role"
            label="Rôle"
            rules={[{ required: true, message: 'Sélectionnez un rôle' }]}
          >
            <Select disabled>
              <Option value="agent">Agent</Option>
              <Option value="superviseur">Superviseur</Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>

      {/* MODAL DE CRÉATION */}
      <Modal
        title="Créer un nouvel agent"
        open={isCreateModalVisible}
        onCancel={handleCancelCreate}
        onOk={() => createForm.submit()}
        okText="Créer"
        cancelText="Annuler"
      >
        <Form form={createForm} layout="vertical" onFinish={handleCreate}>
          <Form.Item
            name="name"
            label="Nom"
            rules={[{ required: true, message: 'Veuillez entrer un nom' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="email"
            label="Email"
            rules={[{ required: true, type: 'email', message: 'Email invalide' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="password"
            label="Mot de passe"
            rules={[{ required: true, message: 'Veuillez entrer un mot de passe' }]}
          >
            <Input.Password />
          </Form.Item>

          <Form.Item
            name="role"
            label="Rôle"
            rules={[{ required: true, message: 'Sélectionnez un rôle' }]}
          >
            <Select>
              <Option value="agent">Agent</Option>
              <Option value="superviseur">Superviseur</Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </Layout>
  );
}
