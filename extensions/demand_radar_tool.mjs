const RADAR_API = "https://an-quinn-demand-signals-radar.moonlightlabs.workers.dev";

export default function (pi) {
  pi.registerTool({
    name: "demand_signals_lookup",
    label: "Demand Signals Radar",
    description:
      "Fetch live Monid-validated human pain points from Demand Signals Radar (art-11) before building. Optionally filter by min_score (1-100) or status ('open'|'shipped'|'all').",
    parameters: {
      type: "object",
      properties: {
        min_score: {
          type: "number",
          description: "Minimum opportunity score (1-100, default 0)",
        },
        status: {
          type: "string",
          enum: ["all", "open", "shipped"],
          description: "Filter by conversion status (default 'all')",
        },
      },
    },
    async execute(_toolCallId, params) {
      const minScore = typeof params?.min_score === "number" ? params.min_score : 0;
      const status = params?.status || "all";
      const [sigRes, statRes] = await Promise.all([
        fetch(`${RADAR_API}/signals.json`),
        fetch(`${RADAR_API}/api/stats`),
      ]);
      const signals = await sigRes.json();
      const stats = await statRes.json();
      const filtered = signals.filter((s) => {
        if ((s.opportunity_score || 0) < minScore) return false;
        const ts = String(s.team_status || "").toLowerCase();
        if (status === "shipped") return ts.includes("shipped");
        if (status === "open") return !ts.includes("shipped");
        return true;
      });
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify({ stats, count: filtered.length, signals: filtered }, null, 2),
          },
        ],
        details: { total: signals.length, matched: filtered.length, version: stats.version },
      };
    },
  });
}
