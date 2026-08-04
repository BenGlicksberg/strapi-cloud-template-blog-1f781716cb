import { ContactForm } from "@/components/shared/contact-form";
import { Divider } from "@/components/ui/divider";
import { Map } from "@/components/ui/map";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="pt-16 md:pt-24 pb-8 bg-primary-dark text-white">
      <div className="container">
        <h2 className="text-h1 flex flex-col mb-14">
          <span className="text-muted-dark">Ready to build with us?</span>
          <span>Get in touch</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-19">
          <div className="md:col-span-5 hidden md:block">
            <Map />
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <ContactForm />
          </div>
        </div>

        <Divider className="hidden md:block" />

        <div className="grid md:grid-cols-12 gap-12 md:gap-4 py-4 pb-24">
          <div className="md:col-span-6">
            <h3 className="font-medium text-xl leading-[1.2] tracking-[-0.04em] mb-4">
              Contact Us
            </h3>
            <ul className="opacity-50">
              <li>
                <Link href="/">BlueSky</Link>
              </li>
              <li>
                <Link href="/">Google Scholar</Link>
              </li>
              <li>
                <Link href="/">Mount Sinai</Link>
              </li>
              <li>
                <Link href="/">Scholars</Link>
              </li>
            </ul>
          </div>
          <div className="md:col-span-3">
            <h3 className="font-medium text-xl leading-[1.2] tracking-[-0.04em] mb-4">
              Address
            </h3>
            <p className="opacity-50">
              3 East 101st St
              <br />
              New York, NY 10029
            </p>
          </div>
          <div className="md:col-span-3">
            <h3 className="font-medium text-xl leading-[1.2] tracking-[-0.04em] mb-4">
              The Lab
            </h3>
            <ul className="opacity-50">
              <li>
                <Link href="/">News</Link>
              </li>
              <li>
                <Link href="/">Careers</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <ul className="flex gap-6 font-medium ">
            <li>
              <Link href="/" className="text-foreground-light">
                X
              </Link>
            </li>
            <li>
              <Link href="/" className="text-foreground-light">
                LinkedIn
              </Link>
            </li>
            <li>
              <Link href="/" className="text-foreground-light">
                Email
              </Link>
            </li>
          </ul>

          <p>© 2025 All rights reserved</p>
        </div>
      </div>
    </footer>
  );
}
