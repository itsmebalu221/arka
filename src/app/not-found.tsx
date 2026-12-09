import { Action } from "@/components/common/Action";

export default function NotFound() {
  return <section className="inner-hero not-found"><div className="shell">
    <p className="eyebrow">Error 404</p>
    <h1>Page not found.</h1>
    <p className="inner-description">The page you’re looking for may have moved.</p>
    <Action href="/">Back to home</Action>
  </div></section>;
}
