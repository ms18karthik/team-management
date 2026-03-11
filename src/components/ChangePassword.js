import React from "react";
import "../styles/profile.scss";
import InputWrapper from "phoenix-common/InputWrapper";
import { Button, ButtonAppearance } from "@unbxd-ui/unbxd-react-components";
import useChangePassword from "../hooks/useChangePassword";

const ChangePassword = ({ modalRef }) => {
  const {
    formData,
    showPasswords,
    isLoading,
    togglePasswordVisibility,
    handleInputChange,
    handleSave,
  } = useChangePassword({ modalRef });

  return (
    <div className="change-password-container">
      <div className="profile-form-grid-block">
        <div className="password-form-group">
          <label>Current Password</label>
          <div className="password-input-wrapper">
            <span className="password-lock-icon" />
            <InputWrapper
              type={showPasswords.currentPassword ? "text" : "password"}
              value={formData.currentPassword}
              onChange={(e) => handleInputChange("currentPassword", e)}
              appearance="block"
              placeholder="Current Password"
            />
            <span
              className={`password-toggle-icon ${showPasswords.currentPassword ? "read-only-icon" : "hide-icon"}`}
              onClick={() => togglePasswordVisibility("currentPassword")}
            />
          </div>
        </div>
        <div className="password-form-group">
          <label>New Password</label>
          <div className="password-input-wrapper">
            <span className="password-lock-icon" />
            <InputWrapper
              type={showPasswords.newPassword ? "text" : "password"}
              value={formData.newPassword}
              onChange={(e) => handleInputChange("newPassword", e)}
              appearance="block"
              placeholder="New Password"
            />
            <span
              className={`password-toggle-icon ${showPasswords.newPassword ? "read-only-icon" : "hide-icon"}`}
              onClick={() => togglePasswordVisibility("newPassword")}
            />
          </div>
        </div>
        <div className="password-form-group">
          <label>Confirm Password</label>
          <div className="password-input-wrapper">
            <span className="password-lock-icon" />
            <InputWrapper
              type={showPasswords.confirmNewPassword ? "text" : "password"}
              value={formData.confirmNewPassword}
              onChange={(e) => handleInputChange("confirmNewPassword", e)}
              appearance="block"
              placeholder="Confirm Password"
            />
            <span
              className={`password-toggle-icon ${showPasswords.confirmNewPassword ? "read-only-icon" : "hide-icon"}`}
              onClick={() => togglePasswordVisibility("confirmNewPassword")}
            />
          </div>
        </div>
        <div className="profile-form-actions change-password-button">
          <Button
            appearance={ButtonAppearance.PRIMARY}
            onClick={handleSave}
            disabled={isLoading}
          >
            {isLoading ? "Saving..." : "Change password"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ChangePassword;
