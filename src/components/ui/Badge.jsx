import { BADGES } from "./icons";

export default function Badge({ icon, small = false }) {
  return <div className={`badge glass${small ? " small" : ""}`}>{BADGES[icon]}</div>;
}
