// Picking the right metric when an account has several with the same name. Reconnecting Shopify (or a
// second store/integration) leaves a duplicate "Placed Order" etc. that has no events; taking the first
// match then breaks reporting ("conversion metric does not support querying for values data"), order
// pulls ("no orders") and segments built on it. With more than one match, use the one with the most events
// in the last 90 days; ties go to Shopify, then the oldest (the original integration).
import { klaviyo, klaviyoAll } from "./api";

async function eventCount(key: string, metricId: string): Promise<number> {
  const end = new Date(), start = new Date(end.getTime() - 90 * 864e5);
  try {
    const r: any = await klaviyo(key, "/metric-aggregates/", { method: "POST", body: { data: { type: "metric-aggregate", attributes: {
      metric_id: metricId, measurements: ["count"], interval: "month", timezone: "UTC",
      filter: [`greater-or-equal(datetime,${start.toISOString().slice(0, 19)})`, `less-than(datetime,${end.toISOString().slice(0, 19)})`] } } } });
    return (r.data?.attributes?.data?.[0]?.measurements?.count ?? []).reduce((a: number, b: number) => a + b, 0);
  } catch { return -1; }
}

/** The live metric among same-named candidates (undefined if none). */
export async function pickActiveMetric(key: string, candidates: any[]): Promise<any | undefined> {
  if (candidates.length <= 1) return candidates[0];
  const counts = new Map<string, number>();
  for (const m of candidates) counts.set(m.id, await eventCount(key, m.id)); // one at a time: metric-aggregates is rate limited
  const shopify = (m: any) => (/shopify/i.test(m.attributes.integration?.name ?? "") ? 1 : 0);
  return [...candidates].sort((a, b) => counts.get(b.id)! - counts.get(a.id)! || shopify(b) - shopify(a) || Date.parse(a.attributes.created ?? "") - Date.parse(b.attributes.created ?? ""))[0];
}

/** The account's live metric with this exact name. */
export async function metricByName(key: string, name: string, metrics?: any[]): Promise<any | undefined> {
  const all = metrics ?? (await klaviyoAll<any>(key, "/metrics/")).data;
  return pickActiveMetric(key, all.filter((m) => m.attributes.name === name));
}

// The client's order metric. Most accounts use the live "Placed Order"; some (e.g. a custom store sending
// "Ordered Product" over the API) record revenue on a different metric. An admin sets it per client with
// `/fluid order-metric`, stored in profile_answers as question "order_metric" = { id, name, integration }.
// Used by the reporting sync (conversion + revenue), purchase-based segments and the flow "hasn't ordered" filter.
export const ORDER_METRIC_QUESTION = "order_metric";
export type OrderMetricSetting = { id: string; name: string; integration?: string };

export async function orderMetricSetting(db: { from: (t: string) => any }, clientId: string): Promise<OrderMetricSetting | null> {
  const { data } = await db.from("profile_answers").select("answer").eq("client_id", clientId).eq("question_id", ORDER_METRIC_QUESTION).maybeSingle();
  const a = data?.answer as OrderMetricSetting | undefined;
  return a?.id ? a : null;
}

/** The metric that counts as an order for this client (the admin's choice if set, else the live "Placed Order"). */
export async function orderMetric(db: { from: (t: string) => any }, clientId: string, key: string, metrics?: any[]): Promise<any | undefined> {
  const all = metrics ?? (await klaviyoAll<any>(key, "/metrics/")).data;
  const set = await orderMetricSetting(db, clientId);
  if (set) {
    const m = all.find((x) => x.id === set.id);
    if (m) return m;
    throw new Error(`The order metric set for this client ("${set.name}", ${set.id}) is no longer in its Klaviyo account. An admin can pick another with /fluid order-metric.`);
  }
  return metricByName(key, "Placed Order", all);
}

/** Events and summed value of a metric over the last 90 days (for choosing an order metric). */
export async function metricActivity(key: string, metricId: string): Promise<{ count: number; value: number } | null> {
  const end = new Date(), start = new Date(end.getTime() - 90 * 864e5);
  try {
    const r: any = await klaviyo(key, "/metric-aggregates/", { method: "POST", body: { data: { type: "metric-aggregate", attributes: {
      metric_id: metricId, measurements: ["count", "sum_value"], interval: "month", timezone: "UTC",
      filter: [`greater-or-equal(datetime,${start.toISOString().slice(0, 19)})`, `less-than(datetime,${end.toISOString().slice(0, 19)})`] } } } });
    const ms = r.data?.attributes?.data?.[0]?.measurements ?? {};
    const sum = (a?: number[]) => (a ?? []).reduce((x, y) => x + y, 0);
    return { count: sum(ms.count), value: sum(ms.sum_value) };
  } catch { return null; }
}
