import { fetchData } from "./fetchData";
import { BASE_URL } from "./apiConfig";

export const getToken = () => localStorage.getItem('access_token')

export const resetPassword = (resetPasswordDTO) =>
  fetchData(`${BASE_URL}/users/me/password`, "PUT", resetPasswordDTO, true);

export const forgotPassword = (forgotPasswordDTO) =>
  fetchData(`${BASE_URL}/otp/email`, "POST", forgotPasswordDTO);

export const load = async () =>
  fetchData(`${BASE_URL}/users/me`, 'GET', undefined, true)

export const register = (registerDTO) =>
  fetchData(`${BASE_URL}/users`, "POST", registerDTO);

export const updateProfile = async (registerDTO) =>
  fetchData(`${BASE_URL}/users/me`, "PUT", registerDTO, true);

export const sendEmailOTP = (email) =>
  fetchData(`${BASE_URL}/otp/email`, "POST", { email });

export const sendPhoneOTP = (phone) =>
  fetchData(`${BASE_URL}/otp/phone`, "POST", { phone });

export const logIn = (loginDTO) =>
  fetch(`${BASE_URL}/token/email`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(loginDTO),
    }
  );

export const logOut = () =>
  Promise.resolve();

export const logInOtpPhone = (loginDTO) =>
  fetch(`${BASE_URL}/otp/phone/login`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(loginDTO),
    }
  );

export const logInOtpEmail = (loginDTO) =>
  fetch(`${BASE_URL}/otp/email/login`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(loginDTO),
    }
  );