import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { perItemRates, ratesPerKg } from "@/data/content";
import { formatPrice } from "@/lib/utils";

type ParamValue = string | string[] | undefined;
type CalculatorSearchParams = {
  kilos?: ParamValue;
  items?: ParamValue;
  itemType?: ParamValue;
  speed?: ParamValue;
};

function asValue(param: ParamValue) {
  return Array.isArray(param) ? param[param.length - 1] : param;
}

function deriveValues(params: CalculatorSearchParams) {
  const kilosEstimate = Number(asValue(params.kilos)) || 0;
  const itemsEstimate = Number(asValue(params.items)) || 0;
  const itemType = asValue(params.itemType) || perItemRates[0].label;
  const speed = (asValue(params.speed) as keyof typeof ratesPerKg) || "standard";
  const selectedItem = perItemRates.find((item) => item.label === itemType) ?? perItemRates[0];
  const kiloRate = ratesPerKg[speed] ?? ratesPerKg.standard;
  const kiloCost = kilosEstimate > 0 ? kilosEstimate * kiloRate : 0;
  const itemCost = itemsEstimate > 0 ? itemsEstimate * selectedItem.price : 0;
  const total = kiloCost + itemCost;
  return { kilosEstimate, itemsEstimate, itemType: selectedItem.label, speed, kiloRate, kiloCost, itemCost, total };
}

export function PriceCalculator({ searchParams }: { searchParams: CalculatorSearchParams }) {
  const { kilosEstimate, itemsEstimate, itemType, speed, kiloRate, kiloCost, itemCost, total } = deriveValues(
    searchParams
  );
  const selectedItem = perItemRates.find((item) => item.label === itemType) ?? perItemRates[0];

  return (
    <section className="page-section">
      <div className="container grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
        <div>
          <p className="section-heading">Instant Price Calculator</p>
          <p className="section-subheading">
            Estimate your wash by kilos or specific garments. Transparent pricing before we pick anything up.
          </p>
          <div className="mt-8 rounded-[32px] bg-gradient-to-br from-skyfoam-50 via-white to-white p-8 shadow-floating">
            <form className="grid gap-6 md:grid-cols-2" method="get">
              <div>
                <label className="text-sm font-medium text-midnight/70">Kilos</label>
                <Input
                  type="number"
                  name="kilos"
                  min={0}
                  step={0.5}
                  defaultValue={kilosEstimate || ""}
                  placeholder="e.g. 8"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-midnight/70">Garment Count</label>
                <Input
                  type="number"
                  name="items"
                  min={0}
                  defaultValue={itemsEstimate || ""}
                  placeholder="e.g. 5"
                />
              </div>
              <div>
                <label htmlFor="itemType" className="text-sm font-medium text-midnight/70">
                  Garment Type
                </label>
                <select
                  id="itemType"
                  name="itemType"
                  defaultValue={itemType || selectedItem.label}
                  className="h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-base text-midnight"
                >
                  {perItemRates.map((item) => (
                    <option key={item.label} value={item.label}>
                      {item.label} • {formatPrice(item.price)}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="turnaroundSpeed" className="text-sm font-medium text-midnight/70">
                  Speed
                </label>
                <select
                  id="turnaroundSpeed"
                  name="speed"
                  defaultValue={speed}
                  className="h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-base text-midnight"
                >
                  <option value="standard">Standard (24h turnaround)</option>
                  <option value="express">Express (6h rush)</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <Button type="submit" size="lg" className="w-full">
                  Calculate estimate
                </Button>
              </div>
            </form>
          </div>
        </div>
        <Card className="sticky top-32">
          <CardHeader>
            <CardTitle>Estimated Invoice</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 text-sm text-midnight/80">
              <p className="flex justify-between">
                <span>Kilos x {formatPrice(kiloRate)} </span>
                <span>{kiloCost > 0 ? formatPrice(kiloCost) : "—"}</span>
              </p>
              <p className="flex justify-between">
                <span>
                  {itemsEstimate || 0} × {selectedItem.label} ({formatPrice(selectedItem.price)})
                </span>
                <span>{itemCost > 0 ? formatPrice(itemCost) : "—"}</span>
              </p>
              <div className="border-t pt-4 text-lg font-semibold text-midnight">
                <div className="flex justify-between">
                  <span>Total Estimate</span>
                  <span>{total > 0 ? formatPrice(total) : "Enter details"}</span>
                </div>
              </div>
              <p className="text-xs text-slatewash">
                Estimates include detergent, packaging, and basic stain treatment. Final invoice shared with your digital receipt after pickup.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
