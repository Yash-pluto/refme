import InfoPage, { getInfoPageMetadata } from "../components/InfoPage";

export const metadata = getInfoPageMetadata("tutorials");

export default function TutorialsPage() {
  return <InfoPage page="tutorials" />;
}
