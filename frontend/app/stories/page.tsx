import InfoPage, { getInfoPageMetadata } from "../components/InfoPage";

export const metadata = getInfoPageMetadata("stories");

export default function StoriesPage() {
  return <InfoPage page="stories" />;
}
