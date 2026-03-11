import React from "react";
import "../styles/profile.scss";
import InputWrapper from "phoenix-common/InputWrapper";
import { Button, ButtonAppearance } from "@unbxd-ui/unbxd-react-components";
import PageTitleComponent from "phoenix-common/PageTitleComponent";
import useTwoFactorAuthentication from "../hooks/useTwoFactorAuthentication";

const TwoFactorAuthentication = () => {
  const {
    status,
    qrCode,
    otpCode,
    isLoading,
    isSettingUp,
    error,
    successMessage,
    handleStartSetup,
    handleOtpChange,
    handleRegister,
    handleValidate,
    handleCancelSetup,
  } = useTwoFactorAuthentication();

  return (
    <>
      <div className="profile-section-header">
        <PageTitleComponent
          heading="Two-Factor Authentication"
          subHeading="Add an extra layer of security to your account"
        />
      </div>
      <div className="profile-card">
        <section className="profile-section">
          <div className="profile-form-vertical">

            <div className="tfa-status-row">
              <span className="tbl-desc-2">Status: </span>
              <span className={`tfa-status-badge ${status.enrolled ? "tfa-enabled" : "tfa-disabled"}`}>
                {status.enrolled ? "Enabled" : "Disabled"}
              </span>
            </div>

            {successMessage && (
              <div className="profile-success-message">{successMessage}</div>
            )}

            {!isSettingUp && !status.enrolled && (
              <div className="tfa-action-row">
                <p className="tbl-desc-3">
                  Protect your account by enabling two-factor authentication. You will
                  need an authenticator app (e.g. Google Authenticator, Authy).
                </p>
                <Button
                  appearance={ButtonAppearance.PRIMARY}
                  onClick={handleStartSetup}
                  disabled={isLoading}
                >
                  Enable 2FA
                </Button>
              </div>
            )}

            {isSettingUp && (
              <div className="tfa-setup-block">
                <p className="tbl-desc-3">
                  Scan the QR code below with your authenticator app, then enter the
                  6-digit code to complete setup.
                </p>
                {qrCode && (
                  <div className="tfa-qr-wrapper">
                    <img src={qrCode} alt="2FA QR Code" className="tfa-qr-code" />
                  </div>
                )}
                <div className="profile-form-row tfa-otp-row">
                  <label>Enter OTP Code</label>
                  <InputWrapper
                    type="text"
                    className="profile-input-field"
                    value={otpCode}
                    appearance="block"
                    maxLength={6}
                    placeholder="6-digit code"
                    onChange={(val) => handleOtpChange(val)}
                  />
                </div>
                {error && <div className="profile-error-message">{error}</div>}
                <div className="profile-form-actions">
                  <Button
                    appearance={ButtonAppearance.SECONDARY}
                    onClick={handleCancelSetup}
                  >
                    Cancel
                  </Button>
                  <Button
                    appearance={ButtonAppearance.PRIMARY}
                    onClick={handleRegister}
                    disabled={isLoading || otpCode.length !== 6}
                  >
                    Verify & Enable
                  </Button>
                </div>
              </div>
            )}

            {status.enrolled && !isSettingUp && (
              <div className="tfa-validate-block">
                <p className="tbl-desc-3">
                  Enter a code from your authenticator app to verify your 2FA is
                  working correctly.
                </p>
                <div className="profile-form-row tfa-otp-row">
                  <label>Enter OTP Code</label>
                  <InputWrapper
                    type="text"
                    className="profile-input-field"
                    value={otpCode}
                    appearance="block"
                    maxLength={6}
                    placeholder="6-digit code"
                    onChange={(val) => handleOtpChange(val)}
                  />
                </div>
                {error && <div className="profile-error-message">{error}</div>}
                <div className="profile-form-actions">
                  <Button
                    appearance={ButtonAppearance.PRIMARY}
                    onClick={handleValidate}
                    disabled={isLoading || otpCode.length !== 6}
                  >
                    Validate
                  </Button>
                </div>
              </div>
            )}

          </div>
        </section>
      </div>
    </>
  );
};

export default TwoFactorAuthentication;
