import { useRef } from "react";
import { useI18n } from "../../i18n/context.ts";
import { cx } from "../../lib/hooks.ts";
import {
  BrushIcon,
  CubeIcon,
  LayersIcon,
  LayoutIcon,
  LockIcon,
  ShieldIcon,
  SparkIcon,
} from "../Icons/Icons.tsx";
import { MeshArt, TexturedArt, UvArt } from "./BeyondArt.tsx";
import styles from "./Sections.module.css";

const TOOL_ICONS = [CubeIcon, BrushIcon, LayersIcon];
const TOPIC_ICONS = [ShieldIcon, LockIcon, LayoutIcon, SparkIcon];
const REF_ART = [MeshArt, UvArt, TexturedArt];

/** Supplementary interests: kept quieter than the software work on purpose. */
export function Beyond() {
  const { m } = useI18n();
  const ref = useRef<HTMLElement>(null);
  const { threeD, learning } = m.beyond;
  return (
    <section
      ref={ref}
      id="beyond"
      className={cx(styles.section, styles.beyond)}
      aria-labelledby="beyond-title"
    >
      <div className="container">
        <div className={styles.beyondPanel}>
          <div className={styles.beyondHead}>
            <h2 id="beyond-title" className={styles.beyondTitle}>
              {m.beyond.title}
            </h2>
            <p className={styles.beyondSubtitle}>{m.beyond.subtitle}</p>
          </div>
          <div className={styles.beyondColumns}>
            <div>
              <h3 className={styles.subTitle}>{threeD.title}</h3>
              <p className={styles.muted}>{threeD.intro}</p>
              <dl className={styles.tools}>
                {threeD.tools.map((tool, index) => {
                  const ToolIcon = TOOL_ICONS[index] ?? CubeIcon;
                  return (
                    <div key={tool.name}>
                      <dt>
                        <ToolIcon className={styles.itemIcon} />
                        {tool.name}
                      </dt>
                      <dd>{tool.level}</dd>
                    </div>
                  );
                })}
              </dl>
              <h4 className={styles.refsTitle}>{threeD.refsTitle}</h4>
              <ul className={styles.refs}>
                {threeD.refs.map((item, index) => {
                  const Art = REF_ART[index] ?? MeshArt;
                  return (
                    <li key={item.name} className={styles.ref}>
                      <figure>
                        <Art />
                        <figcaption>
                          <strong>{item.name}</strong>
                          <span>{item.note}</span>
                        </figcaption>
                      </figure>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div>
              <h3 className={styles.subTitle}>{learning.title}</h3>
              <p className={styles.muted}>{learning.intro}</p>
              <dl className={styles.topics}>
                {learning.topics.map((topic, index) => {
                  const TopicIcon = TOPIC_ICONS[index] ?? SparkIcon;
                  return (
                    <div key={topic.name}>
                      <dt>
                        <TopicIcon className={styles.itemIcon} />
                        {topic.name}
                      </dt>
                      <dd>{topic.detail}</dd>
                    </div>
                  );
                })}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
