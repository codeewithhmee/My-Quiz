import React, { useState } from "react";

const SignUp = () => {
  const BASE_URL = "http://localhost:5000";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [otp, setOTP] = useState("");
  const [otpmessage, setOtpmessage] = useState("");
  const [preview, setPreview] = useState("");
  const [image, setImage] = useState("");
  const[error,setError]=useState("");
  const[notice,setNotice]=useState("");
  const [otpLoading, setOtpLoading] = useState(false);
  const [signupLoading, setSignupLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const handleImage = function (e) {
    const file = e.target.files[0];
    const temp_url = URL.createObjectURL(file);
    setImage(file);
    setPreview(temp_url);
  };

  const sendOTP = async function () {
    setOtpLoading(true);
    try {
      const res = await fetch(`${BASE_URL}/api/auth/send-otp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: email }),
      });
      console.log("res",res)

      const result = await res.json();
      console.log("result",result)

      setOtpmessage(result ? result.message : "");
    } catch (error) {
      console.log(error);
      console.log("Error in Sigup.jx while sending otp");
      setOtpmessage("Failed to send OTP");
    } finally {
      setOtpLoading(false);
    }
  };
  const ContiueWithGoogle=async function(){
      setGoogleLoading(true);
      try {
      const res = await fetch(`${BASE_URL}/api/auth/OauthRedirect`, {
        method: "POST",
      });

      const result = await res.json();
    
       window.location.href=result.url;

    } catch (error) {
      console.log("Error in redirect google");

      console.log(error);
      setGoogleLoading(false);
    }
  }
  const MakeAccount = async function () {
    setSignupLoading(true);
    //lets make formdata first
    const formData = new FormData();

    formData.append("name", name);
    formData.append("email", email);
    formData.append("image", image);
    formData.append("password", password);
    formData.append("otp", otp);

    try {
      const res = await fetch(`${BASE_URL}/api/auth/local-signup`, {
        method: "POST",
        body: formData,
      });
      const result = await res.json();
      if(!result.success){
        setError(result.message);
      }else{
        setNotice(result.message);
      }
      console.log(result.message);
    } catch (error) {
      console.log(error);
      setOtpmessage("Failed to Make  Account");
    } finally {
      setSignupLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100";

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-slate-100 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl ring-1 ring-slate-200">
        <div className="mb-6 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Create account
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Fill in your details to get started
          </p>
        </div>

        <div className="space-y-4">
          <input
          
            placeholder="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
            }}
            type="text"
            className={inputClass}
          />
          <input
            placeholder="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
            }}
            type="text"
            className={inputClass}
          />
          <input
            placeholder="name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
            }}
            type="text"
            className={inputClass}
          />

          <div className="flex gap-2">
            <input
            required
              placeholder="otp"
              value={otp}
              onChange={(e) => {
                setOTP(e.target.value);
              }}
              type="text"
              className={inputClass}
            />
            <button
              onClick={sendOTP}
              disabled={otpLoading}
              className="flex shrink-0 items-center justify-center gap-2 rounded-lg border border-indigo-200 bg-indigo-50 px-4 text-sm font-medium text-indigo-700 transition hover:bg-indigo-100 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {otpLoading && (
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-indigo-300 border-t-indigo-700" />
              )}
              {otpLoading ? "Sending..." : "Send Otp"}
            </button>
          </div>

          {otpmessage && (
            <p className="rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-600">
              {otpmessage}
            </p>
          )}

          <input
            accept="image/*"
            onChange={handleImage}
            type="file"
            name=""
            id=""
            className="w-full text-sm text-slate-500 file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-slate-100 file:px-4 file:py-2 file:text-sm file:font-medium file:text-slate-700 hover:file:bg-slate-200"
          />

          {preview && (
            <img
              src={preview}
              className="mx-auto h-28 w-28 rounded-full object-cover ring-4 ring-indigo-100"
            />
          )}

          {error && (
            <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-600">
              {error}
            </p>
          )}

          {notice && (
            <p className="rounded-lg border border-green-200 bg-green-50 px-3 py-2 text-sm font-medium text-green-600">
              {notice}
            </p>
          )}

          <button
            onClick={MakeAccount}
            disabled={signupLoading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {signupLoading && (
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
            )}
            {signupLoading ? "Creating account..." : "Make Account"}
          </button>

          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-slate-200" />
            <span className="text-xs uppercase text-slate-400">or</span>
            <div className="h-px flex-1 bg-slate-200" />
          </div>

          <button
            onClick={ContiueWithGoogle}
            disabled={googleLoading}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {googleLoading && (
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-300 border-t-slate-700" />
            )}
            {googleLoading ? "Redirecting..." : "Continue with google"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SignUp;