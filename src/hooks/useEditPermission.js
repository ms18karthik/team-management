import { useState, useEffect } from "react";

const ROLE_OPTIONS = [
  { id: "analyst", name: "Analyst" },
  { id: "admin", name: "Admin" },
  { id: "not_invited", name: "Not Invited" },
];

const useEditPermission = ({ selectedUser, isEditing } = {}) => {
  const [siteRoles, setSiteRoles] = useState([]);
  const [email, setEmail] = useState("");

  useEffect(() => {
    // TODO: Replace with real API call to fetch sites
    const dummySiteData = [
      {
        siteName: "1.18featuresTestingV4Site",
        siteKey: "ss-unbxd-aapac-dev-testing-LandMark48741706891693",
        environment: "dev",
        role: "Analyst"
      },
      {
        siteName: "testV4mimir",
        siteKey: "ss-unbxd-aapac-prod-mimir-LandMark98234756123455",
        environment: "prod",
        role: "Not Invited"
      },
      {
        siteName: "henryfeed",
        siteKey: "ss-unbxd-aapac-dev-henryfeed-LandMark19283746556473",
        environment: "dev",
        role: "Not Invited"
      },
      {
        siteName: "kookaifeed",
        siteKey: "ss-unbxd-aapac-prod-kookai-LandMark91827364554621",
        environment: "prod",
        role: "Not Invited"
      },
      {
        siteName: "1.19JiraTestSite",
        siteKey: "ss-unbxd-aapac-dev-jiratest-LandMark67483920123411",
        environment: "dev",
        role: "Not Invited"
      },
      {
        siteName: "campaign-update-test-site-name-2",
        siteKey: "ss-unbxd-aapac-prod-campaignupdate-LandMark78654321987612",
        environment: "prod",
        role: "Not Invited"
      },
      {
        siteName: "test123test",
        siteKey: "ss-unbxd-aapac-dev-test123-LandMark90817263546281",
        environment: "dev",
        role: "Not Invited"
      },
      {
        siteName: "varients feed(100)",
        siteKey: "ss-unbxd-aapac-prod-variantsfeed-LandMark34567891234567",
        environment: "prod",
        role: "Not Invited"
      },
      {
        siteName: "16623",
        siteKey: "ss-unbxd-aapac-dev-numeric-LandMark56789012345678",
        environment: "dev",
        role: "Not Invited"
      }
    ];

    if (isEditing && selectedUser) {
      setEmail(selectedUser.email);
      setSiteRoles(dummySiteData.map((s) => ({ ...s, id: s.siteName })));
    } else {
      setEmail("");
      setSiteRoles(
        dummySiteData.map((s) => ({
          siteName: s.siteName,
          role: "Not Invited",
          id: s.siteName,
        }))
      );
    }
  }, [selectedUser, isEditing]);

  const handleRoleChange = (siteId, newRole) => {
    setSiteRoles((prev) =>
      prev.map((site) =>
        site.id === siteId ? { ...site, role: newRole.name } : site
      )
    );
  };

  const handleEmailChange = (value) => {
    setEmail(value);
  };

  return {
    email,
    siteRoles,
    roleOptions: ROLE_OPTIONS,
    handleRoleChange,
    handleEmailChange,
  };
};

export default useEditPermission;
