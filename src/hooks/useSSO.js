import { useState, useEffect } from "react";
import { dataLoader } from "@unbxd-ui/unbxd-react-components";
import { AUTH_PREFIX } from "phoenix-core/Constants";

dataLoader.addRequestConfig("getSSOConfig", {
  method: "GET",
  url: () => `${AUTH_PREFIX}api/v2/auth/sso/config`,
});

dataLoader.addRequestConfig("updateSSOConfig", {
  method: "PUT",
  url: () => `${AUTH_PREFIX}api/v2/auth/sso/config`,
});

const useSSO = () => {
  const [ssoConfig, setSsoConfig] = useState({
    enabled: false,
    provider: "",
    domain: "",
    clientId: "",
    clientSecret: "",
  });
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setIsLoading(true);
    const def = dataLoader.getRequestDef({ requestId: "getSSOConfig" });

    def.done((response) => {
      const { data = {} } = response;
      setSsoConfig((prev) => ({ ...prev, ...data }));
      setIsLoading(false);
    });

    def.catch((err) => {
      console.error("Failed to fetch SSO config:", err);
      setError(err);
      setIsLoading(false);
    });
  }, []);

  const handleEdit = () => setIsEditing(true);

  const handleCancel = () => setIsEditing(false);

  const handleFieldChange = (field, value) => {
    setSsoConfig((prev) => ({ ...prev, [field]: value }));
  };

  const handleToggleEnabled = () => {
    setSsoConfig((prev) => ({ ...prev, enabled: !prev.enabled }));
  };

  const handleSave = () => {
    setIsLoading(true);
    const def = dataLoader.getRequestDef({
      requestId: "updateSSOConfig",
      requestBody: ssoConfig,
    });

    def.done(() => {
      setIsEditing(false);
      setIsLoading(false);
    });

    def.catch((err) => {
      console.error("Failed to save SSO config:", err);
      setError(err);
      setIsLoading(false);
    });
  };

  return {
    ssoConfig,
    isEditing,
    isLoading,
    error,
    handleEdit,
    handleCancel,
    handleFieldChange,
    handleToggleEnabled,
    handleSave,
  };
};

export default useSSO;
