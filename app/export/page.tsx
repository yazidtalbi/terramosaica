import { ExportPage } from "./export";
import { metadataFor, type MetadataProps } from "../page-metadata";

export function generateMetadata(props: MetadataProps) { return metadataFor("/export", props); }
export default function Page() { return <ExportPage />; }
