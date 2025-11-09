import React from 'react';
import Layout from '../../components/Layout';
import {
  Card,
  CardBody,
  CardHeader,
  Typography,
} from "@material-tailwind/react";
import Chart from "react-apexcharts";

// Line Chart – Appels mensuels
const lineChartConfig = {
  type: "line",
  height: 240,
  series: [
    {
      name: "Appels mensuels",
      data: [30, 42, 50, 38, 60, 75, 90, 85, 95, 80, 70, 60],
    },
  ],
  options: {
    chart: { toolbar: { show: false } },
    dataLabels: { enabled: false },
    colors: ["#0ea5e9"],
    stroke: { curve: "smooth", lineCap: "round" },
    markers: { size: 4 },
    xaxis: {
      categories: [
        "Jan", "Feb", "Mar", "Apr", "May", "Jun",
        "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
      ],
      labels: { style: { colors: "#6b7280", fontSize: "12px" } },
    },
    yaxis: {
      labels: { style: { colors: "#6b7280", fontSize: "12px" } },
    },
    grid: {
      borderColor: "#e5e7eb",
      strokeDashArray: 4,
      padding: { top: 5, right: 20 },
    },
    tooltip: { theme: "dark" },
  },
};

// Bar Chart – Appels par statut
const callChartConfig = {
  type: "bar",
  height: 240,
  series: [
    {
      name: "Nombre d'appels",
      data: [5, 8, 12],
    },
  ],
  options: {
    chart: { toolbar: { show: false } },
    plotOptions: { bar: { columnWidth: "40%", borderRadius: 6 } },
    dataLabels: { enabled: false },
    colors: ["#f59e0b", "#3b82f6", "#22c55e"],
    xaxis: {
      categories: ['En attente', 'En cours', 'Terminé'],
      labels: { style: { colors: "#6b7280", fontSize: "12px" } },
    },
    yaxis: {
      labels: { style: { colors: "#6b7280", fontSize: "12px" } },
    },
    grid: {
      borderColor: "#e5e7eb",
      strokeDashArray: 4,
      padding: { top: 5, right: 20 },
    },
    tooltip: { theme: "dark" },
  },
};

// Pie Chart – Priorité des tickets
const ticketChartConfig = {
  type: "pie",
  width: 280,
  height: 280,
  series: [4, 6, 3],
  options: {
    labels: ['Basse', 'Moyenne', 'Haute'],
    colors: ['#86efac', '#fdba74', '#f87171'],
    chart: { toolbar: { show: false } },
    legend: {
      position: 'bottom',
      labels: { colors: '#6b7280' },
    },
    tooltip: { theme: "dark" },
  },
};

export default function AgentDashboard() {
  return (
    <Layout className="bg-gray-50 min-h-screen p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-gray-900">
          Tableau de bord de supervisseur
        </h1>
        <p className="text-gray-500 mt-1 text-sm">
          Vue d’ensemble des appels et tickets
        </p>
      </div>

      {/* Line Chart */}
      <Card className="mb-6 shadow-sm rounded-lg border border-gray-100 bg-white">
        <CardHeader
          floated={false}
          shadow={false}
          color="transparent"
          className="flex items-center gap-4 px-4 py-4"
        >
          <div>
            <Typography variant="h6" color="blue-gray">
              Appels mensuels
            </Typography>
            <Typography variant="small" color="gray" className="font-normal">
              Tendance des appels sur l’année
            </Typography>
          </div>
        </CardHeader>
        <CardBody className="px-4 pb-4">
          <Chart {...lineChartConfig} />
        </CardBody>
      </Card>

      {/* Bar + Pie Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Bar Chart */}
        <Card className="shadow-sm rounded-lg border border-gray-100 bg-white">
          <CardHeader
            floated={false}
            shadow={false}
            color="transparent"
            className="flex items-center gap-4 px-4 py-4"
          >
            <div>
              <Typography variant="h6" color="blue-gray">
                Statut des appels
              </Typography>
              <Typography variant="small" color="gray" className="font-normal">
                Volume par statut
              </Typography>
            </div>
          </CardHeader>
          <CardBody className="px-4 pb-4">
            <Chart {...callChartConfig} />
          </CardBody>
        </Card>

        {/* Pie Chart */}
        <Card className="shadow-sm rounded-lg border border-gray-100 bg-white">
          <CardHeader
            floated={false}
            shadow={false}
            color="transparent"
            className="flex items-center gap-4 px-4 py-4"
          >
            <div>
              <Typography variant="h6" color="blue-gray">
                Priorité des tickets
              </Typography>
              <Typography variant="small" color="gray" className="font-normal">
                Répartition par priorité
              </Typography>
            </div>
          </CardHeader>
          <CardBody className="flex justify-center items-center py-4">
            <Chart {...ticketChartConfig} />
          </CardBody>
        </Card>
      </div>
    </Layout>
  );
}
