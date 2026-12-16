const List = ({ list }) => {
  const Tag = list.ordered ? 'ol' : 'ul'
  return (
    <Tag>
      {list.items.map((item, index) => (
        <li key={index}>
          {item.label && <b>{item.label}</b>}
          {item.text}
          {item.list && <List list={item.list} />}
        </li>
      ))}
    </Tag>
  )
}

const ContentBlocks = ({ blocks }) =>
  blocks.map((block, index) => {
    switch (block.type) {
      case 'heading':
        return <p key={index}><b>{block.text}</b></p>
      case 'paragraph':
        return <p key={index}>{block.label && <b>{block.label}</b>}{block.text}</p>
      case 'break':
        return <br key={index} />
      case 'list':
        return <List key={index} list={block} />
      default:
        return null
    }
  })

export default ContentBlocks
