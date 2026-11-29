import { quote } from '../data.js';

export default function Quote() {
  return (
    <section className="quote-strip" aria-label="My focus">
      <div className="wrap quote-inner">
        <figure className="quote reveal">
          <blockquote>{quote.text}</blockquote>
          <figcaption className="mono">
            <cite>{quote.by}</cite> · {quote.role}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
