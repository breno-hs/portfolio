import Portfolio from "@/components/Portfolio";

// Refaz a página uma vez por dia: "hoje" e o tempo no cargo atual não envelhecem.
export const revalidate = 86400;

export default function Page() {
  return <Portfolio lang="pt" />;
}
