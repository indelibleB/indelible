import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="hero">
      <div className="wrap narrow center">
        <h1 className="h2">This page does not exist.</h1>
        <p className="lead">It may have moved when the site was rebuilt.</p>
        <Link className="btn btn-primary" to="/">Go to the home page</Link>
      </div>
    </section>
  )
}
