import { useAuth } from "../context/AuthContext"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function Welcome() {
  const { user, logout } = useAuth()

  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10 bg-gradient-to-br from-slate-50 to-slate-100">
      <Card className="w-full max-w-md shadow-lg border-0">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-bold text-center">
            Welcome, {user?.fullname || user?.username || "User"}!
          </CardTitle>
          <CardDescription className="text-center">
            You have successfully logged in to your account
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-lg bg-slate-50 p-4 space-y-2">
            <p className="text-sm"><strong>Email:</strong> {user?.email}</p>
            <p className="text-sm"><strong>Username:</strong> {user?.username}</p>
            <p className="text-sm"><strong>Location:</strong> {user?.location || "Not specified"}</p>
            {user?.birthDate && (
              <p className="text-sm"><strong>Birth Date:</strong> {user?.birthDate}</p>
            )}
          </div>
          <Button onClick={logout} variant="outline" className="w-full">
            Logout
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}