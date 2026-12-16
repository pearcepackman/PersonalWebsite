import { LOGOS } from "./logos";

export default function Logo({ name }) {
  return (
    <svg className="logo" viewBox="0 0 128 128" aria-hidden="true">
      <path d={LOGOS[name]} />
    </svg>
  );
}
