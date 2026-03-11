import { useState, useEffect } from "react";
import { dataLoader } from "@unbxd-ui/unbxd-react-components";
import { AUTH_PREFIX } from "phoenix-core/Constants";

dataLoader.addRequestConfig("getMySites", {
  method: "GET",
  url: () => `${AUTH_PREFIX}api/v2/sites/user/sites`,
});

const useMySites = () => {
  const [sites, setSites] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setIsLoading(true);
    const def = dataLoader.getRequestDef({ requestId: "getMySites" });

    def.done((response) => {
      const { data = [] } = response;
      setSites(data);
      setIsLoading(false);
    });

    def.catch((err) => {
      console.error("Failed to fetch sites:", err);
      setError(err);
      setIsLoading(false);
    });
  }, []);

  return {
    sites,
    isLoading,
    error,
  };
};

export default useMySites;
