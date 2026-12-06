import InfoPage, { getInfoPageMetadata } from "../components/InfoPage";

export const metadata = getInfoPageMetadata("company");

export default function CompanyPage() {
  return <InfoPage page="company" />;
}
