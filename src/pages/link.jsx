import {useEffect, useRef} from "react";
import {Link, useNavigate, useParams} from "react-router-dom";
import {BarLoader} from "react-spinners";
import {ArrowLeft} from "lucide-react";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import Breakdown from "@/components/breakdown";
import Error from "@/components/error";
import {LinkActions, LinkQr} from "@/components/link-actions";
import useFetch from "@/hooks/use-fetch";
import {getUrl} from "@/db/apiUrls";
import {getClicks} from "@/db/apiClicks";
import {shortLink, withoutScheme} from "@/lib/links";

async function loadLink(id) {
  const link = await getUrl(id);
  return {link, clicks: link ? await getClicks([link.id]) : []};
}

const LinkPage = () => {
  const {id} = useParams();
  const navigate = useNavigate();
  const qrRef = useRef();
  const {loading, data, error, fn: load} = useFetch(loadLink, {initialLoading: true});

  useEffect(() => {
    load(id);
  }, [load, id]);

  if (loading) return <BarLoader width="100%" color="#36d7b7" />;

  const back = (
    <Link to="/dashboard" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground">
      <ArrowLeft size={16} /> Your links
    </Link>
  );

  if (error || !data?.link)
    return (
      <div className="flex flex-col gap-4">
        {back}
        <Error message={error?.message ?? "This link doesn't exist, or it isn't yours."} />
      </div>
    );

  const {link, clicks} = data;
  return (
    <div className="flex flex-col gap-8">
      {back}
      <div className="grid gap-8 md:grid-cols-[2fr_3fr]">
        <div className="flex flex-col items-start gap-5 min-w-0">
          <h1 className="text-4xl font-bold break-words max-w-full">{link.title}</h1>
          <a href={shortLink(link)} target="_blank" className="text-2xl text-blue-400 font-semibold hover:underline break-all">
            {withoutScheme(shortLink(link))}
          </a>
          <a href={link.original_url} target="_blank" className="text-muted-foreground hover:underline break-all">
            {link.original_url}
          </a>
          <LinkActions link={link} qrRef={qrRef} onDeleted={() => navigate("/dashboard")} />
          <LinkQr link={link} size={220} qrRef={qrRef} />
        </div>
        <Card className="self-start">
          <CardHeader>
            <CardTitle className="text-2xl font-bold">
              {clicks.length} {clicks.length === 1 ? "click" : "clicks"}
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-8">
            {clicks.length ? (
              <>
                <Breakdown title="Cities" rows={clicks} field="city" />
                <Breakdown title="Devices" rows={clicks} field="device" />
              </>
            ) : (
              <p className="text-muted-foreground">Share the link. Clicks show up here by city and device.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default LinkPage;
