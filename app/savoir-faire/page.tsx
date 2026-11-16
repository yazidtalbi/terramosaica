import { Craftsmanship } from "./savoir-faire";
import { metadataFor, type MetadataProps } from "../page-metadata";

export function generateMetadata(props: MetadataProps) { return metadataFor("/savoir-faire", props); }
export default function Page() { return <Craftsmanship />; }
