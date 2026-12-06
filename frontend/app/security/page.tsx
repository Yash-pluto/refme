import InfoPage, { getInfoPageMetadata } from "../components/InfoPage";

export const metadata = getInfoPageMetadata("security");

export default function SecurityPage() {
  return <InfoPage page="security" />;
}
