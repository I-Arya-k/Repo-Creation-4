import { useSeo } from "../hooks/useSeo";

export default function SeoHead({ title, description, path, type, jsonLd }) {
  useSeo({ title, description, path, type, jsonLd });
  return null;
}
