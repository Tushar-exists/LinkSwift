/* eslint-disable react/prop-types */
import {useRef} from "react";
import {Link} from "react-router-dom";
import {LinkActions, LinkQr} from "@/components/link-actions";
import {shortLink, withoutScheme} from "@/lib/links";

const LinkCard = ({link, clicks, onDeleted}) => {
  const qrRef = useRef();
  return (
    <div className="flex flex-col md:flex-row gap-5 border p-4 bg-card rounded-xl">
      <LinkQr link={link} size={96} qrRef={qrRef} />
      <Link to={`/link/${link.id}`} className="flex flex-col flex-1 gap-1 min-w-0">
        <span className="text-2xl font-bold hover:underline truncate">{link.title}</span>
        <span className="text-lg text-blue-400 font-semibold truncate">{withoutScheme(shortLink(link))}</span>
        <span className="text-muted-foreground truncate">{link.original_url}</span>
        <span className="text-sm text-muted-foreground mt-auto">
          {new Date(link.created_at).toLocaleDateString(undefined, {dateStyle: "medium"})} · {clicks}{" "}
          {clicks === 1 ? "click" : "clicks"}
        </span>
      </Link>
      <LinkActions link={link} qrRef={qrRef} onDeleted={onDeleted} />
    </div>
  );
};

export default LinkCard;
