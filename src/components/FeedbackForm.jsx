import { useState } from "react";
import { useInput } from "../hooks/useInput";
import { checkEmail, checkName } from "../utils/validators";
import "./FeedbackForm.css";

export default function FeedbackForm() {
  const nameField = useInput("", checkName);
  const emailField = useInput("", checkEmail);
  const [submittedNote, setSubmittedNote] = useState("");

  const handleFormSubmit = (e) => {
    e.preventDefault();

    const formLooksValid = nameField.isValid && emailField.isValid;
    if (!formLooksValid) {
      nameField.touch();
      emailField.touch();
      setSubmittedNote("");
      return;
    }

    setSubmittedNote(`Thanks ${nameField.value.trim()}, your feedback is recorded.`);
    nameField.reset();
    emailField.reset();
  };

  return (
    <section className="feedback-shell">
      <div className="feedback-card">
        <p className="feedback-eyebrow">Community Note</p>
        <h2>Share Feedback</h2>
        <p className="feedback-sub">
          Quick note for the team. Blur either field to check formatting.
        </p>

        <form onSubmit={handleFormSubmit} noValidate className="feedback-form">
          <div className="field-group">
            <label htmlFor="fb-name">Name</label>
            <input
              id="fb-name"
              type="text"
              placeholder="e.g. Aarti Kulkarni"
              value={nameField.value}
              onChange={nameField.onChange}
              onBlur={nameField.onBlur}
              className={nameField.hasError ? "input-invalid" : ""}
            />
            {nameField.hasError && (
              <span className="error-copy">{nameField.error}</span>
            )}
          </div>

          <div className="field-group">
            <label htmlFor="fb-email">Email</label>
            <input
              id="fb-email"
              type="email"
              placeholder="name@example.com"
              value={emailField.value}
              onChange={emailField.onChange}
              onBlur={emailField.onBlur}
              className={emailField.hasError ? "input-invalid" : ""}
            />
            {emailField.hasError && (
              <span className="error-copy">{emailField.error}</span>
            )}
          </div>

          <button type="submit" className="submit-btn">
            Send Feedback
          </button>

          {submittedNote && <p className="success-copy">{submittedNote}</p>}
        </form>
      </div>
    </section>
  );
}