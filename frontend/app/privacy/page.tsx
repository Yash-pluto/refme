import InfoPage, { getInfoPageMetadata } from "../components/InfoPage";

export const metadata = getInfoPageMetadata("privacy");

export default function PrivacyPage() {
  return <InfoPage page="privacy" />;
}
