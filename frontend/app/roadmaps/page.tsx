import InfoPage, { getInfoPageMetadata } from "../components/InfoPage";

export const metadata = getInfoPageMetadata("roadmaps");

export default function RoadmapsPage() {
  return <InfoPage page="roadmaps" />;
}
