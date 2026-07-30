import HomePageClient from "@/components/HomePageClient";
import StructuredData from "@/components/StructuredData";
import { homepageMetadata } from "@/lib/homepage-metadata";

export const metadata = homepageMetadata;

export default function Home() {
  return (
    <>
      <StructuredData />
      <HomePageClient />
    </>
  );
}
