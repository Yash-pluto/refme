import InfoPage, { getInfoPageMetadata } from "../components/InfoPage";

export const metadata = getInfoPageMetadata("philosophy");

export default function PhilosophyPage() {
  return <InfoPage page="philosophy" />;
}
