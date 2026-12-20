import {useCallback, useEffect, useState} from "react";
import {BarLoader} from "react-spinners";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import {Input} from "@/components/ui/input";
import {CreateLink} from "@/components/create-link";
import LinkCard from "@/components/link-card";
import Error from "@/components/error";
import useFetch from "@/hooks/use-fetch";
import {getUrls} from "@/db/apiUrls";
import {getClicks} from "@/db/apiClicks";
import {slugOf} from "@/lib/links";

async function loadDashboard() {
  const links = await getUrls();
  const clicks = links.length ? await getClicks(links.map((link) => link.id)) : [];
  return {links, clicks};
}

const Stat = ({label, value}) => (
  <Card>
    <CardHeader className="pb-2">
      <CardTitle className="text-base font-medium text-muted-foreground">{label}</CardTitle>
    </CardHeader>
    <CardContent className="text-3xl font-bold tabular-nums">{value ?? "–"}</CardContent>
  </Card>
);

const Dashboard = () => {
  const [query, setQuery] = useState("");
  const {loading, error, data, fn: load} = useFetch(loadDashboard, {initialLoading: true});
  const refresh = useCallback(() => load(), [load]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const needle = query.trim().toLowerCase();
  const shown = data?.links.filter((link) =>
    [link.title, link.original_url, slugOf(link)].some((text) => text.toLowerCase().includes(needle))
  );

  return (
    <div className="flex flex-col gap-8">
      {loading && <BarLoader width="100%" color="#36d7b7" />}
      <div className="grid grid-cols-2 gap-4">
        <Stat label="Links" value={data?.links.length} />
        <Stat label="Clicks" value={data?.clicks.length} />
      </div>
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Your links</h1>
        <CreateLink />
      </div>
      {error && <Error message={error.message} />}
      {data?.links.length > 0 && (
        <Input
          type="search"
          aria-label="Filter links"
          placeholder="Filter by name or address"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      )}
      {data?.links.length === 0 && (
        <p className="text-muted-foreground border border-dashed rounded-xl p-10 text-center">
          No links yet. Make your first one with New link.
        </p>
      )}
      {data?.links.length > 0 && shown.length === 0 && (
        <p className="text-muted-foreground">Nothing matches “{query}”.</p>
      )}
      {shown?.map((link) => (
        <LinkCard
          key={link.id}
          link={link}
          clicks={data.clicks.filter((click) => click.url_id === link.id).length}
          onDeleted={refresh}
        />
      ))}
    </div>
  );
};

export default Dashboard;
