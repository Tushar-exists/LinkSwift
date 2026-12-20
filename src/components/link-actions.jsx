/* eslint-disable react/prop-types */
import {useRef, useState} from "react";
import {Check, Copy, Download, Trash} from "lucide-react";
import {QRCode} from "react-qrcode-logo";
import {BeatLoader} from "react-spinners";
import {Button} from "@/components/ui/button";
import Error from "@/components/error";
import useFetch from "@/hooks/use-fetch";
import {deleteUrl} from "@/db/apiUrls";
import {shortLink, slugOf} from "@/lib/links";

const small = "h-10 min-w-0 px-3 shadow-none";

// The QR code holds the short link, so scans are counted as clicks too.
export function LinkQr({link, size, qrRef}) {
  return (
    <div className="rounded-lg bg-white p-1 self-start shrink-0">
      <QRCode ref={qrRef} value={shortLink(link)} size={size} quietZone={8} style={{display: "block"}} />
    </div>
  );
}

export function LinkActions({link, qrRef, onDeleted}) {
  const [copied, setCopied] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const timer = useRef();
  const {loading, error, fn: remove} = useFetch(deleteUrl);

  const copy = async () => {
    await navigator.clipboard.writeText(shortLink(link));
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="flex flex-col items-start gap-1">
      <div className="flex gap-1">
        <Button variant="ghost" className={small} onClick={copy} aria-label="Copy short link">
          {copied ? <Check size={18} /> : <Copy size={18} />}
        </Button>
        <Button
          variant="ghost"
          className={small}
          aria-label="Download QR code"
          onClick={() => qrRef.current?.download("png", `linkswift-${slugOf(link)}`)}
        >
          <Download size={18} />
        </Button>
        {confirming ? (
          <>
            <Button
              variant="destructive"
              className={`${small} text-sm`}
              disabled={loading}
              onClick={async () => (await remove(link.id)) && onDeleted()}
            >
              {loading ? <BeatLoader size={5} color="white" /> : "Delete link"}
            </Button>
            <Button variant="ghost" className={`${small} text-sm`} onClick={() => setConfirming(false)}>
              Keep
            </Button>
          </>
        ) : (
          <Button variant="ghost" className={small} aria-label="Delete link" onClick={() => setConfirming(true)}>
            <Trash size={18} />
          </Button>
        )}
      </div>
      {error && <Error message={error.message} />}
    </div>
  );
}
