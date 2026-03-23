import type { Route } from "./+types/home";
import { SiteShell } from "../components/site-shell";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Lucas Camanducci | Portfólio" },
    {
      name: "description",
      content:
        "Portfólio inicial de Lucas Camanducci com links para LinkedIn, GitHub e contato por email.",
    },
  ];
}

export default function Home() {
  return <SiteShell />;
}
