import InfoPage, { getInfoPageMetadata } from "../components/InfoPage";

export const metadata = getInfoPageMetadata("updates");

export default function UpdatesPage() {
  return <InfoPage page="updates" />;
}
