import { useState, type FormEvent } from "react";
import { Button } from "../components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Spinner } from "../components/ui/spinner";
import { useNotification } from "../contexts/NotificationContext/useNotification";
import axios from "axios";
import { useAuth } from "../contexts/AuthContext/useAuth";
import useFetchTodos from "../hooks/useFetchTodos";

function Auth() {
  const [isSignIn, setIsSignIn] = useState<boolean>(true);
  const [loading, setLoading] = useState<boolean>(false);
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const { notify } = useNotification();
  const { login } = useAuth();
  const { fetchTodos } = useFetchTodos();

  const toggleSignIn = () => {
    setIsSignIn((prev) => !prev);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = isSignIn
        ? { email: email, password: password }
        : { name: name, email: email, password: password };
      // console.log(payload);
      const res = await axios.post(isSignIn ? "sign-in" : "sign-up", payload);

      // console.log(res.data);

      if (res.data.success) {
        notify(isSignIn ? "Login successful!" : "Account created!", {
          description: isSignIn ? "" : "Proceed to login",
          type: "success",
        });

        if (!isSignIn) {
          setIsSignIn(true);
          return;
        }
        login({
          userData: res.data.user,
          userToken: res.data.token,
        });
        fetchTodos();
      }
    } catch (error) {
      console.error(error);
      notify("There was an error", {
        description: `${error}`,
        type: "error",
      });
    } finally {
      setLoading(false);
      setEmail("");
      setPassword("");
      setName("");
      setIsSignIn(true);
    }
  };

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#2facd5",
      }}
    >
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>{isSignIn ? "Login to" : "Create"} your account</CardTitle>
          <CardDescription>
            {isSignIn ? "Sign in" : "Sign up"} below to login to your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <div className="flex flex-col gap-6">
              {!isSignIn && (
                <div className="grid gap-2">
                  <Label htmlFor="email">Name</Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="John M"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
              )}
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label htmlFor="password">Password</Label>
                </div>
                <Input
                  id="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <p className="ml-auto inline-block text-sm underline-offset-4 ">
                {isSignIn ? "Don't" : "Already"} have an account?{" "}
                <span
                  onClick={() => toggleSignIn()}
                  className="hover:underline cursor-pointer"
                >
                  {isSignIn ? "Sign up" : "Sign in"}
                </span>
              </p>
            </div>{" "}
            <div className="flex-col gap-2 py-3">
              <Button type="submit" className="w-full">
                {loading ? <Spinner /> : isSignIn ? "Login" : "Sign up"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

export default Auth;
