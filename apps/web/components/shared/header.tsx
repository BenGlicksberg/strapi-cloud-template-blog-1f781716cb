import Link from "next/link";

export function Header() {
  return (
    <header className="py-5 absolute top-0 z-50 w-full bg-primary text-foreground-light">
      <div className="container">
        <div className="flex justify-between items-start">
          <Link href="/" className="leading-4 text-lg">
            Glicksberg
            <br />
            Lab
          </Link>

          <nav className="items-center gap-16 font-medium hidden md:flex">
            <Link className="nav-link" href="/#problem">
              The Problem
            </Link>
            <Link className="nav-link" href="/#solution">
              The Solution
            </Link>
            <Link className="nav-link" href="/#lab">
              The Lab
            </Link>
            <Link className="nav-link" href="/#news">
              News
            </Link>
            <Link className="nav-link" href="/#contact">
              Contact
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
