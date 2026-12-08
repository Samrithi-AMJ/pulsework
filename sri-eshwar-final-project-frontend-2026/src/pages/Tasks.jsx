import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  HeaderRow,
  Title,
  Muted,
  Button,
  TaskGrid,
  Card,
  Badge,
  Row,
  Select,
  SecondaryButton,
  Empty,
  ErrorText,
} from "../styles";
import api, { getApiError, getStoredUser } from "../services/api";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const role = getStoredUser()?.role || "user";
  const [error, setError] = useState("");
  const nav = useNavigate();

  async function load() {
    setError("");
    try {
      const { data } = await api.get("/task/getAllTasks");
      setTasks(data.data);
    } catch (requestError) {
      setError(getApiError(requestError));
    }
  }

  async function status(id, nextStatus) {
    setError("");
    try {
      await api.patch(`/task/${id}/status`, { status: nextStatus });
      await load();
    } catch (requestError) {
      setError(getApiError(requestError));
    }
  }

  async function remove(id) {
    setError("");
    try {
      await api.delete("/task/deleteTask", { data: { id } });
      await load();
    } catch (requestError) {
      setError(getApiError(requestError));
    }
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <>
      <HeaderRow>
        <div>
          <Title>{role === "admin" ? "All Tasks" : "My Tasks"}</Title>
          <Muted>View and manage task progress.</Muted>
        </div>
        {role === "admin" && (
          <Button onClick={() => nav("/tasks/create")}>+ Create Task</Button>
        )}
      </HeaderRow>
      {error && <ErrorText>{error}</ErrorText>}
      {tasks.length === 0 ? (
        <Empty>No tasks found.</Empty>
      ) : (
        <TaskGrid>
          {tasks.map((task) => (
            <Card key={task._id}>
              <Row>
                <Badge $type={task.priority}>
                  {task.priority?.toUpperCase()}
                </Badge>
                <Badge>{task.status?.replace("-", " ").toUpperCase()}</Badge>
              </Row>
              <h3>{task.title}</h3>
              <p>{task.description}</p>
              <Muted>Assigned to: {task.assignedTo?.name || "—"}</Muted>
              {role === "admin" ? (
                <Row style={{ marginTop: 14 }}>
                  <SecondaryButton onClick={() => remove(task._id)}>
                    Delete
                  </SecondaryButton>
                </Row>
              ) : (
                <Row style={{ marginTop: 14 }}>
                  <Select
                    value={task.status}
                    onChange={(event) => status(task._id, event.target.value)}
                  >
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </Select>
                </Row>
              )}
            </Card>
          ))}
        </TaskGrid>
      )}
    </>
  );
}
