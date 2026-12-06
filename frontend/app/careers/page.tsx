import InfoPage, { getInfoPageMetadata } from "../components/InfoPage";

export const metadata = getInfoPageMetadata("careers");

export default function CareersPage() {
  return <InfoPage page="careers" />;
}
