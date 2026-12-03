import { articlePaths } from "../../articles";
import { markdownEdition } from "../../markdownEdition";

export const getStaticPaths = () => articlePaths("notes");
export const GET = markdownEdition;
