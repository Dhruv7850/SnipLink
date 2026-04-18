import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { BarChart3, Loader2, MousePointerClick } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { getAnalytics } from "@/services/api";

export default function Analytics() {
  const [searchParams] = useSearchParams();
  const [shortId, setShortId] = useState(searchParams.get("id") || "");
  const [clicks, setClicks] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchAnalytics = async () => {
    if (!shortId.trim()) {
      toast.error("Please enter a short ID");
      return;
    }

    setLoading(true);
    setClicks(null);
    try {
      const data = await getAnalytics(shortId.trim());
      setClicks(data.clicks);
    } catch {
      toast.error("Could not fetch analytics. Check the ID and try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (shortId) fetchAnalytics();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="container mx-auto max-w-md px-4 py-10 space-y-6">
      <Card className="shadow-lg border-border">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold flex items-center justify-center gap-2">
            <BarChart3 className="h-6 w-6 text-primary" />
            Analytics
          </CardTitle>
          <CardDescription>Enter a short ID to see how many clicks it received</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              placeholder="e.g. abc123"
              value={shortId}
              onChange={(e) => setShortId(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && fetchAnalytics()}
              className="flex-1"
            />
            <Button onClick={fetchAnalytics} disabled={loading}>
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Fetch"}
            </Button>
          </div>

          {clicks !== null && (
            <div className="flex flex-col items-center gap-2 rounded-lg bg-accent/50 p-6">
              <MousePointerClick className="h-8 w-8 text-primary" />
              <p className="text-4xl font-bold text-foreground">{clicks}</p>
              <p className="text-sm text-muted-foreground">total clicks</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
