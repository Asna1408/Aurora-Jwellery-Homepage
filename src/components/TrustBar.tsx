import {
  ShieldCheck,
  Truck,
  RefreshCcw,
  Gem,
} from "lucide-react";

const items = [
  {
    icon: ShieldCheck,
    title: "Certified Jewellery",
    text: "100% Hallmarked Gold",
  },
  {
    icon: Truck,
    title: "Free Shipping",
    text: "Across India",
  },
  {
    icon: RefreshCcw,
    title: "Easy Returns",
    text: "Within 15 Days",
  },
  {
    icon: Gem,
    title: "Premium Craftsmanship",
    text: "Designed For Luxury",
  },
];

export default function TrustBar() {
  return (
    <section className="border-y border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="grid gap-8 md:grid-cols-4">
          {items.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="flex items-center gap-4"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-50">
                  <Icon
                    size={24}
                    className="text-amber-700"
                  />
                </div>

                <div>
                  <h4 className="font-medium text-gray-900">
                    {item.title}
                  </h4>

                  <p className="text-sm text-gray-500">
                    {item.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}