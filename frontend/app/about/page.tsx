import InfoPage, { getInfoPageMetadata } from "../components/InfoPage";

export const metadata = getInfoPageMetadata("about");

export default function AboutPage() {
  return <InfoPage page="about" />;
}
