import React from "react";
import "../styles/profile.scss";
import { Button, ButtonAppearance } from "@unbxd-ui/unbxd-react-components";
import EditPermission from "./EditPermission";
import useEditPermission from "../hooks/useEditPermission";

/**
 * Full-page add/edit user with Save & Cancel in the segment-header.
 *
 * @param {Object}   props
 * @param {Object}   props.selectedUser  - user object when editing; null/undefined when adding
 * @param {boolean}  props.isEditing     - true = Edit mode, false = Add mode
 * @param {function} props.onCancel      - called when Cancel is clicked
 * @param {function} props.onSave        - called with ({ email, siteRoles }) on save
 */
const AddEditUser = ({ selectedUser, isEditing = false, onCancel, onSave }) => {
  const { email, siteRoles, roleOptions, handleRoleChange, handleEmailChange } =
    useEditPermission({ selectedUser, isEditing });

  if (isEditing && !selectedUser) {
    return null;
  }

  const handleSave = () => {
    if (typeof onSave === "function") {
      onSave({ email, siteRoles });
    }
  };

  const handleCancel = () => {
    if (typeof onCancel === "function") {
      onCancel();
    }
  };

  return (
    <div className="add-edit-user-page">
      <div className="segment-header">
        <div className="segment-header-title" onClick={handleCancel} style={{ cursor: "pointer" }}>
          <span className="unx-icon-chevron-left"></span>
          {isEditing ? "Edit User" : "Add User"}
        </div>
        <div className="profile-form-actions">
          <Button appearance={ButtonAppearance.SECONDARY} onClick={handleCancel}>
            Cancel
          </Button>
          <Button appearance={ButtonAppearance.PRIMARY} onClick={handleSave}>
            Save Changes
          </Button>
        </div>
      </div>
      <EditPermission
        email={email}
        siteRoles={siteRoles}
        roleOptions={roleOptions}
        isEditing={isEditing}
        handleRoleChange={handleRoleChange}
        handleEmailChange={handleEmailChange}
      />
    </div>
  );
};

export default AddEditUser;
