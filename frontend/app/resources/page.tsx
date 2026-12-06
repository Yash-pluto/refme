import InfoPage, { getInfoPageMetadata } from "../components/InfoPage";

export const metadata = getInfoPageMetadata("resources");

export default function ResourcesPage() {
  return <InfoPage page="resources" />;
}
