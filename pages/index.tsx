import Link from "next/link";
import { PIZZAS } from "@/lib/sampleData";

export default function HomePage() {
  return (
    <div className="space-y-10">
      <section className="grid gap-8 md:grid-cols-[1.4fr,1fr] items-center">
        <div className="space-y-6">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Forge your own{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              3D pizza
            </span>{" "}
            in real time.
          </h1>
          <p className="max-w-xl text-sm text-white/70">
            Craft visually perfect pies with live 3D previews, precision pricing, and lightning-fast
            checkout. Inspired by futuristic pizza labs like pizzaain.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/builder"
              className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-primary/40"
            >
              Build your pizza
            </Link>
            <Link
              href="/menu"
              className="rounded-full border border-white/20 px-5 py-2 text-sm font-semibold text-white/80 hover:border-primary/60"
            >
              Explore menu
            </Link>
          </div>
        </div>
        <div className="card">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-primary">
            Featured creations
          </p>
          <div className="space-y-3">
            {PIZZAS.map((pizza) => (
              <div
                key={pizza.id}
                className="flex items-center justify-between rounded-lg border border-white/5 bg-white/5 px-4 py-3"
              >
                <div>
                  <p className="text-sm font-semibold">{pizza.name}</p>
                  <p className="text-xs text-white/60">{pizza.description}</p>
                </div>
                <p className="text-sm font-semibold text-secondary">
                  ${pizza.base.basePrice.toFixed(2)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="grid gap-6 md:grid-cols-3">
        <div className="card">
          <h2 className="mb-2 text-sm font-semibold">Real-time 3D preview</h2>
          <p className="text-xs text-white/70">
            Every topping you add instantly appears on a 3D model of your pizza powered by Three.js.
          </p>
        </div>
        <div className="card">
          <h2 className="mb-2 text-sm font-semibold">Smart pricing engine</h2>
          <p className="text-xs text-white/70">
            Transparent pricing updates as you customize, including size, crust and premium toppings.
          </p>
        </div>
        <div className="card">
          <h2 className="mb-2 text-sm font-semibold">Live order tracking</h2>
          <p className="text-xs text-white/70">
            Follow your pizza from forge to doorstep with real-time status updates in your account.
          </p>
        </div>
      </section>
    </div>
  );
}
