import { ContactPage } from "./contact";
import { metadataFor, type MetadataProps } from "../page-metadata";

export function generateMetadata(props: MetadataProps) { return metadataFor("/contact", props); }
export default function Page() { return <ContactPage />; }
