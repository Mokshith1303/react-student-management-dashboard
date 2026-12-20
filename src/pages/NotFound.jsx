import Button from '../components/common/Button'

function NotFound() {
  return (
    <section className="not-found">
      <span>404</span>
      <h1>Page Not Found</h1>
      <p>Sorry, the page you are looking for does not exist.</p>
      <Button to="/">Back to Home</Button>
    </section>
  )
}

export default NotFound
