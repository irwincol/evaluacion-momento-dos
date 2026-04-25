const contactItems = [
  {
    title: "DIRECCION",
    lines: ["Calle Urban Style 123", "28001 Madrid, Espana"],
  },
  {
    title: "TELEFONO",
    lines: ["+34 91 123 45 67"],
  },
  {
    title: "EMAIL",
    lines: ["info@urbanthreads.com"],
  },
  {
    title: "HORARIO",
    lines: ["Lun - Vie: 9:00 - 18:00", "Sab: 10:00 - 14:00"],
  },
];

function ContactInfo() {
  return (
    <section className="contact-info">
      <h3>INFORMACION DE CONTACTO</h3>
      {contactItems.map((item) => (
        <article key={item.title} className="contact-info__item">
          <h4>{item.title}</h4>
          {item.lines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </article>
      ))}
    </section>
  );
}

export default ContactInfo;
