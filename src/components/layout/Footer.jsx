const currentYear = new Date().getFullYear()

function Footer() {
  return (
    <footer className="footer">
      <p>Student Hub</p>
      <p>React Mini Project &copy; {currentYear}</p>
    </footer>
  )
}

export default Footer
