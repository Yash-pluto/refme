import InfoPage, { getInfoPageMetadata } from "../components/InfoPage";

export const metadata = getInfoPageMetadata("terms");

export default function TermsPage() {
  return <InfoPage page="terms" />;
}
