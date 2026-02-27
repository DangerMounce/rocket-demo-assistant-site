export default function Card({ title, body }) {
  return (
    <article className="card">
      <h3>{title}</h3>
      {body ? <p>{body}</p> : null}
    </article>
  );
}
