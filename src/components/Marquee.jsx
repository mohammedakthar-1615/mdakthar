import { marquee } from '../data.js';

function Row({ hidden }) {
  return (
    <ul aria-hidden={hidden || undefined}>
      {marquee.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default function Marquee() {
  return (
    <div className="marquee" aria-label="Tools and skills">
      <div className="track">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}
