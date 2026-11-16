import { Collections } from "./collections";
import { metadataFor, type MetadataProps } from "../page-metadata";

export function generateMetadata(props: MetadataProps) { return metadataFor("/collections", props); }
export default function Page() { return <Collections />; }
