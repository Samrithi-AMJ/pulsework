import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  LoginPage,
  LoginCard,
  Brand,
  Form,
  Field,
  Input,
  Button,
  ErrorText,
  Muted,
} from "../styles";
import api, { getApiError, storeUser } from "../services/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  async function submit(event) {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const { data } = await api.post("/auth/login", { email, password });
      storeUser(data.user);
      navigate("/dashboard", { replace: true });
    } catch (requestError) {
      setError(getApiError(requestError));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <LoginPage>
      <LoginCard>
        <Brand>
          Pulse<span>Works</span>
        </Brand>
        <h2>Welcome back</h2>
        <Muted>Sign in to manage your workspace.</Muted>
        {location.state?.notice && <ErrorText role="alert">{location.state.notice}</ErrorText>}
        <Form onSubmit={submit}>
          <Field>
            Email
            <Input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </Field>
          <Field>
            Password
            <Input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </Field>
          {error && <ErrorText>{error}</ErrorText>}
          <Button disabled={submitting}>{submitting ? "Signing in..." : "Login"}</Button>
        </Form>
      </LoginCard>
    </LoginPage>
  );
}
