import { NuqsAdapter } from "nuqs/adapters/next/app";
import Header from "@/components/FirstPage/Header";
import HashSync from "@/components/HashSync";
import ModeScene from "@/components/ModeScene";
import PortfolioSections from "@/components/PortfolioSections";
import StructuredData from "@/components/StructuredData";
import { homeDescription, homeTitle } from "@/const/profile";
import { PortfolioProvider } from "@/context/PortfolioMode";
import { absoluteUrl, pageMetadata, person, website } from "@/utils/seo";

export const metadata = pageMetadata("/", homeTitle, homeDescription);

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-clip">
      <StructuredData
        graph={[
          website,
          person,
          {
            "@type": "ProfilePage",
            "@id": absoluteUrl("/#profile"),
            url: absoluteUrl("/"),
            name: homeTitle,
            description: homeDescription,
            inLanguage: "en",
            isPartOf: { "@id": website["@id"] },
            mainEntity: { "@id": person["@id"] },
          },
        ]}
      />
      <NuqsAdapter>
        <PortfolioProvider>
          <Header />
          <ModeScene
            dev={<PortfolioSections mode="dev" />}
            ml={<PortfolioSections mode="ml" />}
          />
          <HashSync />
        </PortfolioProvider>
      </NuqsAdapter>
    </main>
  );
}
