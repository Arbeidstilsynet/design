import { Tag } from "@arbeidstilsynet/design-react";
import { Markdown } from "@storybook/addon-docs/blocks";
import changelogJson from "../../../changelog.json";
import { CHANGELOG_PACKAGES } from "../../../scripts/changelog-packages";
import {
  CHANGE_HEADINGS,
  type Changelog as ChangelogData,
  type ChangeType,
  NO_CHANGES,
} from "../../../scripts/changelog-types";
import classes from "./Changelog.module.css";

const changelog = changelogJson as ChangelogData;

const PACKAGES = new Map(
  CHANGELOG_PACKAGES.map((pkg) => [pkg.packageName as string, pkg]),
);

const CHANGE_TYPES = Object.keys(CHANGE_HEADINGS) as ChangeType[];

// Like GitHub shows the release, e.g. one line per updated dependency
const hardBreaks = (markdown: string) => markdown.replaceAll("\n", "  \n");

/** changelog.json, newest version first, with a tag for each package a change affects */
export function Changelog() {
  return (
    <div className={classes.changelog}>
      {changelog.releases.map(({ version, date, changes }) => (
        <section key={version}>
          <h2 id={`v${version.replaceAll(".", "-")}`}>{version}</h2>
          <p>Released: {date}</p>
          {changes.length === 0 && <p>{NO_CHANGES}</p>}
          {CHANGE_TYPES.map((type) => {
            const ofType = changes.filter((change) => change.type === type);
            if (ofType.length === 0) return null;
            return (
              <div key={type}>
                <h3 className="skip-toc">{CHANGE_HEADINGS[type]}</h3>
                <ul>
                  {ofType.map((change) => (
                    <li key={change.markdown}>
                      <Markdown>{hardBreaks(change.markdown)}</Markdown>
                      <span data-tags>
                        {change.packages.map((name) => {
                          const pkg = PACKAGES.get(name);
                          return (
                            <Tag
                              key={name}
                              data-size="sm"
                              data-color={pkg?.color}
                            >
                              {pkg?.label ?? name}
                            </Tag>
                          );
                        })}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </section>
      ))}
    </div>
  );
}
