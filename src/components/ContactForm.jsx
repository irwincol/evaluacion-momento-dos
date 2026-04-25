import { useState } from "react";

const initialForm = {
  name: "",
  lastName: "",
  email: "",
  subject: "Consulta general",
  message: "",
};

function ContactForm() {
  const [formData, setFormData] = useState(initialForm);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    localStorage.setItem("urbanThreadsContactForm", JSON.stringify(formData));
    console.log("Formulario Urban Threads:", formData);
    setIsSubmitted(true);
  };

  return (
    <section className="contact-form-section">
      <h3>ENVIANOS UN MENSAJE</h3>
      <p className="contact-form-section__notice">
        Demo: Este es un formulario de demostracion. Los mensajes no se enviaran
        realmente.
      </p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <label>
          NOMBRE
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Tu nombre"
            required
          />
        </label>

        <label>
          APELLIDOS
          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            placeholder="Tus apellidos"
            required
          />
        </label>

        <label>
          EMAIL
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="correo@ejemplo.com"
            required
          />
        </label>

        <label>
          ASUNTO
          <select name="subject" value={formData.subject} onChange={handleChange}>
            <option>Consulta general</option>
            <option>Informacion de producto</option>
            <option>Estado de pedido</option>
            <option>Devoluciones</option>
            <option>Otro</option>
          </select>
        </label>

        <label>
          MENSAJE
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows="6"
            placeholder="Escribe tu mensaje"
            required
          />
        </label>

        <button className="button-primary button-primary--full" type="submit">
          ENVIAR MENSAJE
        </button>

        {isSubmitted ? (
          <p className="contact-form__feedback">
            Mensaje capturado correctamente y guardado en localStorage.
          </p>
        ) : null}
      </form>
    </section>
  );
}

export default ContactForm;
