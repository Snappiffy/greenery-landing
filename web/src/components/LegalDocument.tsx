import { lexer, type Token, type Tokens } from "marked";
import { useEffect } from "react";
import { Page } from "./Page";
import { translateDraft } from "./translateDraft";

type Section = { id: string; heading: string; blocks: Token[] };

export function readDocument(markdown: string) {
  const sections: Section[] = [];
  const introduction: Token[] = [];
  let blocks = introduction;
  for (const token of lexer(translateDraft(markdown), { breaks: true, gfm: true })) {
    if (token.type === "heading" && (token as Tokens.Heading).depth <= 2) {
      const { depth, text } = token as Tokens.Heading;
      if (depth === 1) continue;
      const slug = text
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/-$/, "");
      const section = { id: `section-${slug}`, heading: text, blocks: [] };
      sections.push(section);
      blocks = section.blocks;
    } else {
      blocks.push(token);
    }
  }
  return { introduction, sections };
}

function Inline({ tokens }: { tokens: Token[] }) {
  return tokens.map((token, index) => {
    switch (token.type) {
      case "strong":
        return (
          <strong key={index}>
            <Inline tokens={(token as Tokens.Strong).tokens} />
          </strong>
        );
      case "em":
        return (
          <em key={index}>
            <Inline tokens={(token as Tokens.Em).tokens} />
          </em>
        );
      case "link": {
        const { href, tokens: children } = token as Tokens.Link;
        if (!/^(https?:|mailto:|tel:)/i.test(href)) return <Inline key={index} tokens={children} />;
        return (
          <a key={index} href={href}>
            <Inline tokens={children} />
          </a>
        );
      }
      case "br":
        return <br key={index} />;
      default: {
        const { text, tokens: children } = token as Tokens.Text;
        return children ? <Inline key={index} tokens={children} /> : text;
      }
    }
  });
}

function Blocks({ blocks }: { blocks: Token[] }) {
  return blocks.map((token, index) => {
    switch (token.type) {
      case "space":
      case "hr":
        return null;
      case "heading":
        return (
          <h3 key={index}>
            <Inline tokens={(token as Tokens.Heading).tokens} />
          </h3>
        );
      case "list": {
        const list = token as Tokens.List;
        const items = list.items.map((item, itemIndex) => (
          <li key={itemIndex}>
            <Blocks blocks={item.tokens} />
          </li>
        ));
        return list.ordered ? (
          <ol key={index} start={Number(list.start)}>
            {items}
          </ol>
        ) : (
          <ul key={index}>{items}</ul>
        );
      }
      case "table": {
        const table = token as Tokens.Table;
        return (
          <div
            key={index}
            className="table-scroll"
            tabIndex={0}
            role="region"
            aria-label="Scrollable data table"
          >
            <table>
              <thead>
                <tr>
                  {table.header.map((cell, i) => (
                    <th key={i} scope="col">
                      <Inline tokens={cell.tokens} />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {table.rows.map((row, i) => (
                  <tr key={i}>
                    {row.map((cell, j) => (
                      <td key={j}>
                        <Inline tokens={cell.tokens} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      }
      default: {
        const text = token as Tokens.Paragraph | Tokens.Text;
        return (
          <p key={index}>
            <Inline tokens={text.tokens ?? [token]} />
          </p>
        );
      }
    }
  });
}

function Contents({ sections }: { sections: Section[] }) {
  const links = (
    <ul className="contents-list">
      {sections.map(({ id, heading }) => (
        <li key={id}>
          <a href={`#${id}`}>{heading}</a>
        </li>
      ))}
    </ul>
  );

  return (
    <aside className="sidebar">
      <nav className="contents panel" aria-label="On this page">
        <div className="contents-desktop">
          <h2 className="contents-title">On this page</h2>
          {links}
        </div>
        <details className="contents-mobile">
          <summary className="contents-title">On this page</summary>
          {links}
        </details>
      </nav>
      <div className="help panel">
        <h2>Have a question?</h2>
        <a href="/support">Contact support →</a>
      </div>
    </aside>
  );
}

export function LegalDocument({
  route,
  title,
  description,
  document,
}: {
  route: "/terms" | "/privacy";
  title: string;
  description: string;
  document: ReturnType<typeof readDocument>;
}) {
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) window.document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <Page route={route} title={title} description={description}>
      <div className="legal-layout">
        <Contents sections={document.sections} />
        <article className="document panel">
          <div className="introduction">
            <Blocks blocks={document.introduction} />
          </div>
          {document.sections.map(({ id, heading, blocks }) => (
            <section key={id} className="document-section">
              <h2 id={id} tabIndex={-1}>
                {heading}
              </h2>
              <Blocks blocks={blocks} />
            </section>
          ))}
        </article>
      </div>
    </Page>
  );
}
