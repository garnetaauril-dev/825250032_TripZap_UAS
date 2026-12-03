import { useState } from "react";

const EMPTY_FORM = { name: "", email: "", subject: "", message: "" };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values) {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = "Nama minimal 2 karakter.";
  if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = "Format email tidak valid.";
  if (values.subject.trim().length < 3) errors.subject = "Subject minimal 3 karakter.";
  if (values.message.trim().length < 10) errors.message = "Pesan minimal 10 karakter.";
  return errors;
}

export default function ContactForm() {
  const [values, setValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    // hapus pesan error field yang sedang diperbaiki
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }));
    if (isSent) setIsSent(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateForm(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    // Simulasi pengiriman (belum ada backend)
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);
      setValues(EMPTY_FORM);
    }, 900);
  };

  const renderError = (field) =>
    errors[field] ? <span className="form-error" role="alert">{errors[field]}</span> : null;

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <h3>Contact form</h3>

      <div className="row g-3">
        <div className="col-md-6">
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={values.name}
            onChange={handleChange}
            className={errors.name ? "has-error" : ""}
            aria-label="Name"
          />
          {renderError("name")}
        </div>
        <div className="col-md-6">
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={values.email}
            onChange={handleChange}
            className={errors.email ? "has-error" : ""}
            aria-label="Email"
          />
          {renderError("email")}
        </div>
        <div className="col-12">
          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={values.subject}
            onChange={handleChange}
            className={errors.subject ? "has-error" : ""}
            aria-label="Subject"
          />
          {renderError("subject")}
        </div>
        <div className="col-12">
          <textarea
            name="message"
            rows="5"
            placeholder="Message"
            value={values.message}
            onChange={handleChange}
            className={errors.message ? "has-error" : ""}
            aria-label="Message"
          />
          {renderError("message")}
        </div>
        <div className="col-12">
          <button type="submit" className="contact-submit" disabled={isSubmitting}>
            {isSubmitting ? "Sending..." : "Submit Message"}
          </button>
        </div>
      </div>

      {isSent && (
        <div className="form-success" role="status">
          <i className="fa-solid fa-circle-check" /> Terima kasih! Pesan Anda sudah terkirim.
        </div>
      )}
    </form>
  );
}
