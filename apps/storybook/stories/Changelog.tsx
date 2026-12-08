import { Tag } from "@arbeidstilsynet/design-react";
import { Markdown } from "@storybook/addon-docs/blocks";
import changelogJson from "../../../changelog.json" with { type: "json" };
import { CHANGELOG_PACKAGES } from "../../../scripts/changelog-packages";
import {
  CHANGE_HEADINGS,
  type Change,
  type Changelog as ChangelogData,
  type ChangeType,
  NO_CHANGES,
} from "../../../scripts/changelog-types";
import classes from "./Changelog.module.css";

const changelog = changelogJson as ChangelogData;

/** Versions before it are added by `pnpm run version` for a preview */
const releasedIndex = changelog.releases.findIndex(
  ({ version }) => version === import.meta.env.STORYBOOK_RELEASED_VERSION,
);

const PACKAGES = new Map(
  CHANGELOG_PACKAGES.map((pkg) => [pkg.packageName as string, pkg]),
);

const CHANGE_TYPES = Object.keys(CHANGE_HEADINGS) as ChangeType[];

/**
 * Line breaks as GitHub shows them in the release, e.g. one line per updated dependency, except in
 * fenced code, which is shown as it is
 */
function hardBreaks(markdown: string) {
  let fence: string | undefined;
  const lines = markdown.split("\n");
  return lines
    .map((line, i) => {
      const marker = /^ *(`{3,}|~{3,})/.exec(line)?.[1];
      if (marker && (!fence || marker.startsWith(fence))) {
        fence = fence ? undefined : marker;
        return line;
      }
      return fence || i === lines.length - 1 ? line : `${line}  `;
    })
    .join("\n");
}

function PackageTags({ packages }: { packages: string[] }) {
  return (
    <span data-tags>
      {packages.map((name) => {
        const pkg = PACKAGES.get(name);
        return (
          <Tag key={name} data-size="sm" data-color={pkg?.color}>
            {pkg?.label ?? name}
          </Tag>
        );
      })}
    </span>
  );
}

function ChangeList({ changes }: { changes: Change[] }) {
  return (
    <ul>
      {changes.map((change) => (
        <li key={change.markdown}>
          <Markdown>{hardBreaks(change.markdown)}</Markdown>
          <PackageTags packages={change.packages} />
        </li>
      ))}
    </ul>
  );
}

/** changelog.json, newest version first, with a tag for each package a change affects */
export function Changelog() {
  return (
    <div className={classes.changelog}>
      {changelog.releases.map(({ version, date, changes }, index) => (
        <section key={version}>
          <h2 id={`v${version.replaceAll(".", "-")}`}>
            {version}
            {index < releasedIndex && " (unreleased)"}
          </h2>
          <p>
            {index < releasedIndex ? "Not released yet" : `Released: ${date}`}
          </p>
          {changes.length === 0 && <p>{NO_CHANGES}</p>}
          {CHANGE_TYPES.map((type) => {
            const ofType = changes.filter((change) => change.type === type);
            if (ofType.length === 0) return null;
            return (
              <div key={type}>
                <h3 className="skip-toc">{CHANGE_HEADINGS[type]}</h3>
                <ChangeList changes={ofType} />
              </div>
            );
          })}
        </section>
      ))}
    </div>
  );
}
