import {useState} from "react";
import {useNavigate, useSearchParams} from "react-router-dom";
import {BeatLoader} from "react-spinners";
import {Button} from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {Input} from "@/components/ui/input";
import Error from "@/components/error";
import useFetch from "@/hooks/use-fetch";
import {createUrl} from "@/db/apiUrls";
import {customSlugError, normaliseUrl} from "@/lib/links";

export function CreateLink() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const longLink = searchParams.get("createNew") ?? "";
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({title: "", longUrl: longLink, customUrl: ""});
  const {loading, error, fn: create} = useFetch(createUrl);

  const change = (e) => {
    setForm({...form, [e.target.id]: e.target.value});
    setErrors({...errors, [e.target.id]: null});
  };

  const submit = async (e) => {
    e.preventDefault();
    const longUrl = normaliseUrl(form.longUrl);
    const customUrl = form.customUrl.trim();
    const found = {
      title: form.title.trim() ? null : "Give the link a name",
      longUrl: longUrl ? null : "That doesn't look like a web address",
      customUrl: customSlugError(customUrl),
    };
    setErrors(found);
    if (Object.values(found).some(Boolean)) return;
    const link = await create({title: form.title.trim(), longUrl, customUrl});
    if (link) navigate(`/link/${link.id}`);
  };

  return (
    <Dialog defaultOpen={Boolean(longLink)} onOpenChange={(open) => !open && longLink && setSearchParams({})}>
      <DialogTrigger asChild>
        <Button size="sm">New link</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <form onSubmit={submit} className="flex flex-col gap-4" noValidate>
          <DialogHeader>
            <DialogTitle className="font-bold text-2xl">New link</DialogTitle>
            <DialogDescription>The QR code is made for you.</DialogDescription>
          </DialogHeader>
          <label className="flex flex-col gap-1 text-sm">
            Name
            <Input id="title" maxLength={120} placeholder="Portfolio" value={form.title} onChange={change} />
            {errors.title && <Error message={errors.title} />}
          </label>
          <label className="flex flex-col gap-1 text-sm">
            Long link
            <Input id="longUrl" inputMode="url" placeholder="https://…" value={form.longUrl} onChange={change} />
            {errors.longUrl && <Error message={errors.longUrl} />}
          </label>
          <label className="flex flex-col gap-1 text-sm">
            Custom ending (optional)
            <span className="flex items-center gap-2">
              <span className="text-muted-foreground shrink-0">{window.location.host}/</span>
              <Input id="customUrl" placeholder="my-portfolio" value={form.customUrl} onChange={change} />
            </span>
            {errors.customUrl && <Error message={errors.customUrl} />}
          </label>
          {error && <Error message={error.message} />}
          <DialogFooter className="sm:justify-start">
            <Button type="submit" size="sm" disabled={loading}>
              {loading ? <BeatLoader size={8} /> : "Create link"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
