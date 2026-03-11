import React from "react";
import "../styles/profile.scss";
import Table from "phoenix-common/Table";
import { CustomHeader, CustomPill } from "phoenix-common/TableCommonComponents";
import {
  Button,
  ButtonAppearance,
  InlineModalActivator,
  InlineModalBody,
  InlineModal,
  Modal,
} from "@unbxd-ui/unbxd-react-components";
import PageTitleComponent from "phoenix-common/PageTitleComponent";
import useTeamManagement from "../hooks/useTeamManagement";
import ChangePassword from "./ChangePassword";

/**
 * @param {Object} props
 * @param {function} props.onNavigateToAddUser  - called when "+ Add User" is clicked
 * @param {function} props.onNavigateToEditUser - called with (user) when "Edit Permission" is clicked
 */
const TeamManagement = ({ onNavigateToAddUser, onNavigateToEditUser }) => {
  const {
    tableRef,
    changePasswordRef,
    selectedUser,
    setSelectedUser,
    setIsEditing,
    responseFormatter,
    handleAddUser,
  } = useTeamManagement({ onNavigateToAddUser, onNavigateToEditUser });

  const columns = [
    {
      selector: (row) => row.name,
      name: <CustomHeader name="Name" />,
      cell: (row) => (
        <div className="tbl-content">
          <div className="profile-picture">
            {row.profilePicture ? (
              <img src={row.profilePicture} alt={row.name} />
            ) : (
              <div className="profile-picture-placeholder">
                {row.name.charAt(0).toUpperCase()}
              </div>
            )}
          </div>
          <div className="user-info">
            <div className="tbl-title-1">{row.name}</div>
            <div className="tbl-desc-2">{row.email}</div>
          </div>
        </div>
      ),
      minWidth: "400px",
    },
    {
      selector: (row) => row.role,
      name: <CustomHeader name="Role" />,
      cell: (row) => <div className="tbl-content">{row.role}</div>,
      minWidth: "200px",
    },
    {
      selector: (row) => row.created,
      name: <CustomHeader name="Created" />,
      cell: (row) => <div className="tbl-content">{row.created}</div>,
      minWidth: "200px",
    },
    {
      selector: (row) => row.lastLogin,
      name: <CustomHeader name="Last Login" />,
      cell: (row) => <div className="tbl-content">{row.lastLogin}</div>,
      minWidth: "200px",
    },
    {
      selector: (row) => row.status,
      name: <CustomHeader name="Status" />,
      cell: (row) => <CustomPill row={row.status} />,
      minWidth: "250px",
    },
    {
      name: <CustomHeader name="Actions" />,
      cell: (row) => (
        <div className="tbl-content user-actions">
          <span
            className="edit-icon-dark"
            onClick={() => onNavigateToEditUser(row)}
          />
        </div>
      ),
      minWidth: "30px",
    },
  ];

  return (
    <>
      <div className="profile-section-header">
        <PageTitleComponent
          heading={"Team Management"}
          subHeading={"Lorem ipsum dolor sit amet, consectetur adipiscing elit"}
        />
        <div className="profile-form-actions">
          <Button appearance={ButtonAppearance.PRIMARY} onClick={handleAddUser}>
            + Add User
          </Button>
        </div>
      </div>
      <section className="profile-section">
        <div className="team-table-wrapper">
          <Table
            ref={tableRef}
            apiInfo={{
              pageNoKey: "page_number",
              perPageKey: "per_page",
              requestId: "getTeamData",
              responseFormatter: responseFormatter,
            }}
            columnConfigs={columns}
            pagination={true}
            paginationType="SERVER"
            customClassName="sticky-table nutana-table"
          />
        </div>
      </section>
      <Modal
        title="Change password"
        ref={changePasswordRef}
        showClose={true}
        className="change-password-modal"
      >
        <ChangePassword modalRef={changePasswordRef} />
      </Modal>
    </>
  );
};

export const UserActions = ({
  row,
  changePasswordRef,
  setSelectedUser,
  setIsEditing,
  onNavigateToEditUser,
}) => {
  const changePassword = () => {
    if (changePasswordRef.current) {
      changePasswordRef.current.showModal();
    }
  };

  const editPermission = () => {
    setSelectedUser(row);
    setIsEditing(true);
    if (typeof onNavigateToEditUser === "function") {
      onNavigateToEditUser(row);
    }
  };

  return (
    <InlineModal>
      <InlineModalActivator>
        <span className="vertical-menu-icon"></span>
      </InlineModalActivator>
      <InlineModalBody>
        <ul>
          <li className="team-menu-item" onClick={changePassword}>
            <span className="password-lock-icon" />
            Change password
          </li>
          <li className="team-menu-item" onClick={editPermission}>
            <span className="edit-icon-dark" />
            Edit Permission
          </li>
        </ul>
      </InlineModalBody>
    </InlineModal>
  );
};

export default TeamManagement;
