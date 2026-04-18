import { useState } from "react";
import { toast } from "sonner";
import { Copy, ExternalLink, Loader2, Trash2, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { shortenUrl } from "@/services/api";
import { useLocalHistory } from "@/hooks/useLocalHistory";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const { history, addItem, clearHistory } = useLocalHistory();
  const navigate = useNavigate();

  const handleShorten = async () => {
    if (!url.trim()) {
      toast.error("Please enter a URL");
      return;
    }

    setLoading(true);
    setShortUrl("");
    try {
      const data = await shortenUrl(url.trim());
      setShortUrl(data.shortUrl);
      addItem(url.trim(), data.shortUrl);
      toast.success("URL shortened successfully!");
    } catch (err: any) {
      const msg =
        err?.response?.data?.error ||
        err?.response?.data?.message ||
        "Failed to shorten URL. Please try again.";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard!");
  };

  const extractId = (shortUrl: string) => {
    const parts = shortUrl.split("/");
    return parts[parts.length - 1];
  };

  return (
    <div className="container mx-auto max-w-2xl px-4 py-10 space-y-8">
      {/* Shorten Card */}
      <Card className="shadow-lg border-border">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">Shorten a URL</CardTitle>
          <CardDescription>Paste your long link and get a short one instantly</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              placeholder="https://example.com/very-long-url..."
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleShorten()}
              className="flex-1"
            />
            <Button onClick={handleShorten} disabled={loading} className="min-w-[120px]">
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Shorten"}
            </Button>
          </div>

          {shortUrl && (
            <div className="flex items-center gap-2 rounded-lg border border-border bg-accent/50 p-3">
              <a
                href={`http://${shortUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 truncate text-sm font-medium text-primary hover:underline"
              >
                {shortUrl}
              </a>
              <Button size="icon" variant="ghost" onClick={() => copyToClipboard(shortUrl)}>
                <Copy className="h-4 w-4" />
              </Button>
              <Button size="icon" variant="ghost" asChild>
                <a href={`http://${shortUrl}`} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-4 w-4" />
                </a>
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* History */}
      {history.length > 0 && (
        <Card className="shadow-sm border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg">Recent Links</CardTitle>
            <Button variant="ghost" size="sm" onClick={clearHistory} className="text-muted-foreground">
              <Trash2 className="mr-1 h-3.5 w-3.5" />
              Clear
            </Button>
          </CardHeader>
          <CardContent>
            <ul className="divide-y divide-border">
              {history.map((item, i) => (
                <li key={i} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-foreground">{item.shortUrl}</p>
                    <p className="truncate text-xs text-muted-foreground">{item.originalUrl}</p>
                  </div>
                  <div className="flex gap-1 shrink-0">
                    <Button size="icon" variant="ghost" onClick={() => copyToClipboard(item.shortUrl)}>
                      <Copy className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => navigate(`/analytics?id=${extractId(item.shortUrl)}`)}
                    >
                      <BarChart3 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
