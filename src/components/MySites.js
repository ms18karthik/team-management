import React from "react";
import "../styles/profile.scss";
import PageTitleComponent from "phoenix-common/PageTitleComponent";
import Table from "phoenix-common/Table";
import { CustomHeader } from "phoenix-common/TableCommonComponents";
import useMySites from "../hooks/useMySites";

const columns = [
  {
    selector: (row) => row.siteName,
    name: <CustomHeader name="Site Name" />,
    cell: (row) => <div className="tbl-content">{row.siteName}</div>,
    minWidth: "250px",
  },
  {
    selector: (row) => row.siteKey,
    name: <CustomHeader name="Site Key" />,
    cell: (row) => <div className="tbl-content">{row.siteKey}</div>,
    minWidth: "300px",
  },
  {
    selector: (row) => row.role,
    name: <CustomHeader name="Role" />,
    cell: (row) => <div className="tbl-content">{row.role || "-"}</div>,
    minWidth: "150px",
  },
  {
    selector: (row) => row.status,
    name: <CustomHeader name="Status" />,
    cell: (row) => <div className="tbl-content">{row.status || "-"}</div>,
    minWidth: "150px",
  },
];

const MySites = () => {
  const { sites, isLoading } = useMySites();

  return (
    <>
      <div className="profile-section-header">
        <PageTitleComponent
          heading="My Sites"
          subHeading="View all sites associated with your account"
        />
      </div>
      <div className="profile-card">
        <Table
          columns={columns}
          data={sites}
          progressPending={isLoading}
          noDataComponent="No sites found"
        />
      </div>
    </>
  );
};

export default MySites;
