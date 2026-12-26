import Logo from "./Logo.jsx";
import Icon from "./Icon.jsx";

export default function Header() {
  return (
    <header className="top"><div className="wrap">
      <Logo />
      <nav className="main" aria-label="Primary navigation"><a href="#plans">Plans</a><a href="#why">Why us</a><a href="#order">How to buy</a><a href="#faq">FAQ</a><a href="#contact">Contact</a></nav>
      <a className="btn btn-pri" href="#order">Order now <Icon n="arrow" /></a>
    </div></header>
  );
}
