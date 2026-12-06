import InfoPage, { getInfoPageMetadata } from "../components/InfoPage";

export const metadata = getInfoPageMetadata("docs");

export default function DocumentationPage() {
  return <InfoPage page="docs" />;
}
