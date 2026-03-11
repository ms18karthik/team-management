import { useState, useEffect } from "react";
import { dataLoader } from "@unbxd-ui/unbxd-react-components";
import { AUTH_PREFIX } from "phoenix-core/Constants";

dataLoader.addRequestConfig("get2FAStatus", {
  method: "GET",
  url: () => `${AUTH_PREFIX}v2/auth/login/status`,
});

dataLoader.addRequestConfig("get2FASetup", {
  method: "GET",
  url: () => `${AUTH_PREFIX}v2/auth/login/2fa-setup`,
});

dataLoader.addRequestConfig("register2FA", {
  method: "POST",
  url: () => `${AUTH_PREFIX}v2/auth/login/register-2fa`,
});

dataLoader.addRequestConfig("validate2FA", {
  method: "POST",
  url: () => `${AUTH_PREFIX}v2/auth/login/validate-2fa`,
});

const useTwoFactorAuthentication = () => {
  const [status, setStatus] = useState({
    enrolled: false,
    required: false,
  });
  const [qrCode, setQrCode] = useState("");
  const [otpCode, setOtpCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSettingUp, setIsSettingUp] = useState(false);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    setIsLoading(true);
    const def = dataLoader.getRequestDef({ requestId: "get2FAStatus" });

    def.done((response) => {
      const { data = {} } = response;
      setStatus((prev) => ({ ...prev, ...data }));
      setIsLoading(false);
    });

    def.catch((err) => {
      console.error("Failed to fetch 2FA status:", err);
      setError(err);
      setIsLoading(false);
    });
  }, []);

  const handleStartSetup = () => {
    setIsLoading(true);
    const def = dataLoader.getRequestDef({ requestId: "get2FASetup" });

    def.done((response) => {
      const { data = {} } = response;
      setQrCode(data.qrCode || data.qr_code || "");
      setIsSettingUp(true);
      setIsLoading(false);
    });

    def.catch((err) => {
      console.error("Failed to fetch 2FA setup:", err);
      setError(err);
      setIsLoading(false);
    });
  };

  const handleOtpChange = (value) => {
    setOtpCode(value);
    setError(null);
  };

  const handleRegister = () => {
    setIsLoading(true);
    const def = dataLoader.getRequestDef({
      requestId: "register2FA",
      requestBody: { otp_code: otpCode },
    });

    def.done(() => {
      setStatus((prev) => ({ ...prev, enrolled: true }));
      setIsSettingUp(false);
      setOtpCode("");
      setSuccessMessage("Two-factor authentication enabled successfully.");
      setIsLoading(false);
    });

    def.catch((err) => {
      console.error("Failed to register 2FA:", err);
      setError("Invalid OTP code. Please try again.");
      setIsLoading(false);
    });
  };

  const handleValidate = () => {
    setIsLoading(true);
    const def = dataLoader.getRequestDef({
      requestId: "validate2FA",
      requestBody: { otp_code: otpCode },
    });

    def.done(() => {
      setSuccessMessage("Authentication successful.");
      setOtpCode("");
      setIsLoading(false);
    });

    def.catch((err) => {
      console.error("Failed to validate 2FA:", err);
      setError("Invalid OTP code. Please try again.");
      setIsLoading(false);
    });
  };

  const handleCancelSetup = () => {
    setIsSettingUp(false);
    setOtpCode("");
    setQrCode("");
    setError(null);
  };

  return {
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
  };
};

export default useTwoFactorAuthentication;
