import Home from "./home";
import { metadataFor, type MetadataProps } from "./page-metadata";

export function generateMetadata(props: MetadataProps) { return metadataFor("/", props); }
export default function Page() { return <Home />; }
