import {useEffect, useRef} from "react";
import {Link, useParams} from "react-router-dom";
import {BarLoader} from "react-spinners";
import {visitLink} from "@/db/apiClicks";
import useFetch from "@/hooks/use-fetch";

const RedirectLink = () => {
  const {id} = useParams();
  const counted = useRef(null);
  const {loading, data: destination, error, fn: visit} = useFetch(visitLink, {initialLoading: true});

  useEffect(() => {
    if (counted.current === id) return; // React runs effects twice in development
    counted.current = id;
    visit(id);
  }, [id, visit]);

  useEffect(() => {
    if (destination) window.location.replace(destination);
  }, [destination]);

  if (loading || destination)
    return (
      <div className="flex flex-col gap-4">
        <BarLoader width="100%" color="#36d7b7" />
        <p>Taking you there…</p>
      </div>
    );

  return (
    <div className="flex flex-col items-center gap-4 py-24 text-center">
      <h1 className="text-4xl font-bold">{error ? "Something went wrong" : "No link here"}</h1>
      <p className="text-muted-foreground">
        {error ? `${error.message}. Please try again.` : "It may have been deleted, or the address has a typo."}
      </p>
      <Link to="/" className="text-blue-400 hover:underline">
        Go to LinkSwift
      </Link>
    </div>
  );
};

export default RedirectLink;
