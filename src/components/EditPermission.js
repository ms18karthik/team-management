import React from "react";
import "../styles/profile.scss";
import { Dropdown } from "@unbxd-ui/unbxd-react-components";
import Table from "phoenix-common/Table";
import InputWrapper from "phoenix-common/InputWrapper";
import { CustomHeader } from "phoenix-common/TableCommonComponents";

/**
 * Pure form — renders email input and site roles table.
 * Buttons are owned by the parent (AddEditUser segment-header).
 *
 * @param {Object}   props
 * @param {string}   props.email
 * @param {Array}    props.siteRoles
 * @param {Array}    props.roleOptions
 * @param {boolean}  props.isEditing
 * @param {function} props.handleRoleChange
 * @param {function} props.handleEmailChange
 */
const EditPermission = ({
  email,
  siteRoles,
  roleOptions,
  isEditing,
  handleRoleChange,
  handleEmailChange,
}) => {
  const columns = [
    {
      selector: (row) => row.siteName,
      name: <CustomHeader name="Site" />,
      cell: (row) => 
       <div className="tbl-content site-details-cell">
          <div className="tbl-title-1">{row.siteName}</div>
          <div className="site-details-cell-info">
            <div className="tbl-desc-2">{row.siteKey}</div>
            <div className="tbl-desc-2 site-tag">{row.environment}</div>
          </div>
      </div>,
      minWidth: "250px",
    },
    {
      selector: (row) => row.role,
      name: <CustomHeader name="Role" />,
      cell: (row) => (
        <div className="tbl-content">
          <Dropdown
            options={roleOptions}
            idAttribute="id"
            nameAttribute="name"
            value={roleOptions.find((o) => o.name === row.role)}
            onChange={(selectedOption) => handleRoleChange(row.id, selectedOption)}
          />
        </div>
      ),
      minWidth: "250px",
    },
  ];

  return (
    <div className="edit-permission-content">
      <div className="user-email-permissions">
        <InputWrapper
          label="Email"
          value={email}
          disabled={isEditing}
          onChange={(e) => handleEmailChange(e.target.value)}
        />
      </div>
      <Table
        columnConfigs={columns}
        data={siteRoles}
        pagination={false}
        customClassName="nutana-table"
      />
    </div>
  );
};

export default EditPermission;
