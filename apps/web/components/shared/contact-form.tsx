import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function ContactForm() {
  return (
    <form className="grid grid-cols-6 gap-4">
      <div className="col-span-3">
        <Input name="name" placeholder="Name" />
      </div>
      <div className="col-span-3">
        <Input name="email" placeholder="Email" />
      </div>
      <div className="col-span-6">
        <Input name="message" placeholder="Your message (optional)" />
      </div>
      <div className="col-span-2 grid mt-8">
        <Button>Submit</Button>
      </div>
    </form>
  );
}
