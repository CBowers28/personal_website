const PATHS = { plus: "M8 2v12M2 8h12", arrow: "M2 8h12M9 3l5 5-5 5" };

/** The mark at the end of a row: an arrow goes somewhere, a plus opens in place. */
export default function Icon({ name }: { name: keyof typeof PATHS }) {
  return <svg className={`fw-icon fw-${name}`} viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d={PATHS[name]} /></svg>;
}
