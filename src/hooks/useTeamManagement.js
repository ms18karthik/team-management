import { useState, useRef } from "react";
import { dataLoader } from "@unbxd-ui/unbxd-react-components";
import { MOCK_PREFIX } from "phoenix-core/Constants";

dataLoader.addRequestConfig("getTeamData", {
  method: "GET",
  url: () => `${MOCK_PREFIX}teamData`,
});

dataLoader.addRequestConfig("deleteTeamMember", {
  method: "DELETE",
  url: () => `${MOCK_PREFIX}teamMember`,
});

/**
 * @param {Object} params
 * @param {function} params.onNavigateToAddUser   - called when "+ Add User" is clicked
 * @param {function} params.onNavigateToEditUser  - called with (user) when "Edit Permission" is clicked
 */
const useTeamManagement = ({ onNavigateToAddUser, onNavigateToEditUser } = {}) => {
  const changePasswordRef = useRef();
  const tableRef = useRef();
  const [selectedUser, setSelectedUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  const responseFormatter = (response) => {
    const { data, total } = response;
    return { entries: data, total };
  };

  const handleAddUser = () => {
    setSelectedUser(null);
    setIsEditing(false);
    if (typeof onNavigateToAddUser === "function") {
      onNavigateToAddUser();
    }
  };

  const handleEditUser = (user) => {
    setSelectedUser(user);
    setIsEditing(true);
    if (typeof onNavigateToEditUser === "function") {
      onNavigateToEditUser(user);
    }
  };

  const handleDeleteUser = (userId, onSuccess) => {
    const def = dataLoader.getRequestDef({
      requestId: "deleteTeamMember",
      urlParams: { id: userId },
    });

    def.done(() => {
      if (typeof onSuccess === "function") onSuccess();
    });

    def.catch((error) => {
      console.error("Failed to delete team member:", error);
    });
  };

  const handleChangePassword = () => {
    if (changePasswordRef.current) {
      changePasswordRef.current.showModal();
    }
  };

  return {
    tableRef,
    changePasswordRef,
    selectedUser,
    setSelectedUser,
    isEditing,
    setIsEditing,
    responseFormatter,
    handleAddUser,
    handleEditUser,
    handleDeleteUser,
    handleChangePassword,
  };
};

export default useTeamManagement;
