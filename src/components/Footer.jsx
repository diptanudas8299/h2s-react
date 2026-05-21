import Button from "./Button.jsx";

export default function Footer() {
  return (
    <footer id="register" className="footer">
      <div className="container text-center">
        <h3>
          Ready to <span className="text-gradient">build the future?</span>
        </h3>
        <p className="text-muted mt-4">
          Register your team and start your innovation journey today.
        </p>
        <div className="mt-8">
          <Button as="a" href="#" variant="primary">Register Now</Button>
        </div>
        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} H2S Hackathon. All rights reserved.</span>
          <span>Where Innovation Becomes Reality.</span>
        </div>
      </div>
    </footer>
  );
}
