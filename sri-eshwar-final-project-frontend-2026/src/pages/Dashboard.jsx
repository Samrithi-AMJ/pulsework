import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  HeaderRow,
  Title,
  Muted,
  Grid,
  Card,
  StatNumber,
  Button,
  ErrorText,
} from "../styles";
import api, { getApiError, getStoredUser } from "../services/api";

export default function Dashboard() {
  const [data, setData] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    completed: 0,
  });
  const nav = useNavigate();
  const [role] = useState(getStoredUser()?.role || "user");
  const [error, setError] = useState("");

  async function loadDashboard() {
    try {
      const { data } = await api.get("/task/getAllTaskStats");
      setData({
        total: data.data.totalTasks,
        pending: data.data.totalPendingTasks,
        inProgress: data.data.totalInProgressTasks,
        completed: data.data.totalCompletedTasks,
      });
    } catch (requestError) {
      setError(getApiError(requestError));
    }
  }

  useEffect(() => {
    loadDashboard();
  }, []);

  return (
    <>
      <HeaderRow>
        <div>
          <Title>Dashboard</Title>
          <Muted>Simple task management for your workspace.</Muted>
        </div>
        {role === "admin" && (
          <Button onClick={() => nav("/tasks/create")}>+ Create Task</Button>
        )}
      </HeaderRow>
      {error && <ErrorText>{error}</ErrorText>}
      <Grid>
        <Card>
          <Muted>Total Tasks</Muted>
          <StatNumber>{data.total}</StatNumber>
        </Card>
        <Card>
          <Muted>Pending</Muted>
          <StatNumber>{data.pending}</StatNumber>
        </Card>
        <Card>
          <Muted>In Progress</Muted>
          <StatNumber>{data.inProgress}</StatNumber>
        </Card>
        <Card>
          <Muted>Completed</Muted>
          <StatNumber>{data.completed}</StatNumber>
        </Card>
      </Grid>
      <Card>
        <h3>Quick overview</h3>
        <p>Use Tasks to manage work in your workspace.</p>
      </Card>
    </>
  );
}
