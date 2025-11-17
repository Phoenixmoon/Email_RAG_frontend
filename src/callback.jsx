import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { sendDataToBackend } from "./api";

export default function Callback() {
  const [params] = useSearchParams();
  const code = params.get("code");

  useEffect(() => {
    if (code) {
      sendDataToBackend({ code }); // send to Lambda for token exchange
    }
  }, [code]);

  return <div>Authorizing Gmail access...</div>;
}
