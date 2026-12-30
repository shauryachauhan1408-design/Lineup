import type { Metadata } from "next";
import { NewEqueue } from "./new-equeue";

export const metadata: Metadata = {
  title: "Lineup | New Equeue",
  description: "Managing e-queues for your guests is easy with Lineup",
};

export default function NewEqueuePage() {
  return <NewEqueue />;
}
