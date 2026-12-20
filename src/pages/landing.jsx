import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { normaliseUrl } from "@/lib/links";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const LandingPage = () => {
  const [longUrl, setLongUrl] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Links belong to an account, so this carries the address through sign-in.
  const handleShorten = (e) => {
    e.preventDefault();
    const url = normaliseUrl(longUrl);
    if (!url) return setError("That doesn't look like a web address.");
    navigate(`/dashboard?createNew=${encodeURIComponent(url)}`);
  };

  return (
    <div className="flex flex-col items-center min-h-[calc(100vh-16rem)] justify-center py-8 px-4 font-sans">
      <h2 className="mt-12 mb-14 sm:my-16 text-3xl sm:text-6xl lg:text-7xl text-foreground text-center font-bold tracking-tight leading-tight font-sans">
        Short links that show <br className="hidden sm:inline" />
        you who clicked
      </h2>

      {/* Main Shortener Card */}
      <div className="w-full max-w-xl bg-card border rounded-2xl p-5 sm:p-6 flex flex-col gap-6">
        <form
          onSubmit={handleShorten}
          className="flex flex-col sm:flex-row w-full gap-4"
        >
          <Input
            type="text"
            inputMode="url"
            aria-label="Long link"
            placeholder="Paste a long link"
            value={longUrl}
            onChange={e => {
              setLongUrl(e.target.value);
              setError("");
            }}
            className="flex-1 h-12 "
          />
          <Button
            type="submit"
            variant="default"
            size="default"
            className="h-12 rounded-xl"
          >
            Shorten
          </Button>
        </form>

        {error && (
          <p className="text-red-400 text-sm mt-2 text-center font-medium">
            {error}
          </p>
        )}

      </div>

      {/* FAQ/Accordion section */}
      <Accordion type="multiple" className="w-full max-w-2xl mt-10 rounded-xl">
        <AccordionItem value="item-1" className="border-b border-border/40">
          <AccordionTrigger className="text-lg font-medium text-foreground hover:no-underline">
            How does it work?
          </AccordionTrigger>
          <AccordionContent className="text-muted-foreground">
            You get a short address and a QR code. Anyone who opens either one is sent to your long link, and the click is counted.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2" className="border-b border-border/40">
          <AccordionTrigger className="text-lg font-medium text-foreground hover:no-underline">
            Do I need an account?
          </AccordionTrigger>
          <AccordionContent className="text-muted-foreground">
            To make links, yes, so only you can see and delete them. Opening a link needs nothing.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-3" className="border-b border-border/40">
          <AccordionTrigger className="text-lg font-medium text-foreground hover:no-underline">
            What do I see about each click?
          </AccordionTrigger>
          <AccordionContent className="text-muted-foreground">
            The city, the country and the kind of device. No names and no IP addresses are stored.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
};

export default LandingPage;
