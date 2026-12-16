import * as React from "react"
import Link from "next/link"

function renderInline(text: string): React.ReactNode[] {
  const tokenRegex = /(\*\*[^*]+\*\*|\[[^\]]+\]\((?:https?:\/\/|\/)[^)]+\))/g
  const parts = text.split(tokenRegex)

  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={index} className="font-semibold text-foreground">
          {part.slice(2, -2)}
        </strong>
      )
    }

    const linkMatch = part.match(/^\[([^\]]+)\]\(((?:https?:\/\/|\/)[^)]+)\)$/)
    if (linkMatch) {
      const href = linkMatch[2]
      if (href.startsWith("/")) {
        return (
          <Link
            key={index}
            href={href}
            className="font-medium text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:text-primary/80 hover:decoration-primary"
          >
            {linkMatch[1]}
          </Link>
        )
      }

      return (
        <a
          key={index}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:text-primary/80 hover:decoration-primary"
        >
          {linkMatch[1]}
        </a>
      )
    }

    return <React.Fragment key={index}>{part}</React.Fragment>
  })
}

export function ArticleContent({ blocks }: { blocks: readonly string[] }) {
  const nodes: React.ReactNode[] = []
  let listItems: string[] = []

  function flushList(keyPrefix: string) {
    if (listItems.length === 0) return
    nodes.push(
      <ul
        key={`${keyPrefix}-list`}
        className="my-1 flex list-disc flex-col gap-2 pl-5 marker:text-primary"
      >
        {listItems.map((item, idx) => (
          <li key={idx} className="pl-1">
            {renderInline(item)}
          </li>
        ))}
      </ul>
    )
    listItems = []
  }

  blocks.forEach((block, index) => {
    const trimmed = block.trim()

    if (trimmed.startsWith("- ")) {
      listItems.push(trimmed.slice(2))
      return
    }

    flushList(`block-${index}`)

    if (trimmed.startsWith("## ")) {
      nodes.push(
        <h2
          key={index}
          className="mt-5 font-heading text-xl font-bold tracking-tight text-foreground sm:text-2xl"
        >
          {renderInline(trimmed.slice(3))}
        </h2>
      )
      return
    }

    if (trimmed.startsWith("### ")) {
      nodes.push(
        <h3
          key={index}
          className="mt-3 font-heading text-base font-semibold tracking-tight text-foreground sm:text-lg"
        >
          {renderInline(trimmed.slice(4))}
        </h3>
      )
      return
    }

    nodes.push(<p key={index}>{renderInline(trimmed)}</p>)
  })

  flushList("end")

  return (
    <div className="flex max-w-4xl flex-col gap-4 text-sm leading-7 text-foreground/90 sm:text-base sm:leading-8">
      {nodes}
    </div>
  )
}
