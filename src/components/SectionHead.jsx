export default function SectionHead({ kicker, title }) {
  return (
    <div className="sec-head reveal">
      <span className="mono">{kicker}</span>
      <h2>
        {title.before}
        <em>{title.em}</em>
        {title.after}
      </h2>
    </div>
  );
}
