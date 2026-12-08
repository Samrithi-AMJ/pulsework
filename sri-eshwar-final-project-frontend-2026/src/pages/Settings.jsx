import React, { useEffect, useState } from "react";
import {
  Title,
  Muted,
  Card,
  Form,
  Field,
  Input,
  Button,
  ErrorText,
} from "../styles";
import api, { getApiError, storeUser } from "../services/api";

export default function Settings() {
  const [user, setUser] = useState({ name: "", email: "" });
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadUser() {
    setError("");
    try {
      const { data } = await api.get("/user/me");
      setUser(data.data);
      setName(data.data.name);
      storeUser(data.data);
    } catch (requestError) {
      setError(getApiError(requestError));
    }
  }

  useEffect(() => {
    loadUser();
  }, []);

  async function save(event) {
    event.preventDefault();
    setError("");
    setMessage("");
    try {
      const { data } = await api.patch("/user/me", { name });
      setUser(data.data);
      setName(data.data.name);
      storeUser(data.data);
      setMessage(data.message);
    } catch (requestError) {
      setError(getApiError(requestError));
    }
  }

  return (
    <>
      <Title>Settings</Title>
      <Muted>Manage your basic profile details.</Muted>
      <Card style={{ marginTop: 20 }}>
        <Form onSubmit={save}>
          <Field>
            Name
            <Input
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
          </Field>
          <Field>
            Email
            <Input value={user.email} disabled />
          </Field>
          <Button>Save Changes</Button>
          {message && <div>{message}</div>}
          {error && <ErrorText>{error}</ErrorText>}
        </Form>
      </Card>
    </>
  );
}
