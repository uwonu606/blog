import { articlePaths } from "../../articles";
import { markdownEdition } from "../../markdownEdition";

export const getStaticPaths = () => articlePaths("work");
export const GET = markdownEdition;
