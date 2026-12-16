import styles from './ContentBlocks.module.css'

const List = ({ list }) => {
  const Tag = list.ordered ? 'ol' : 'ul'
  return (
    <Tag className={styles.list}>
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

const ContentBlocks = ({ blocks, headingIds = {} }) => (
  <div className={styles.blocks}>
    {blocks.map((block, index) => {
      switch (block.type) {
        case 'heading':
          return (
            <h3 key={index} id={headingIds[index]} className={styles.heading}>
              {block.text}
            </h3>
          )
        case 'paragraph':
          return <p key={index}>{block.label && <b>{block.label}</b>}{block.text}</p>
        case 'list':
          return <List key={index} list={block} />
        default:
          return null
      }
    })}
  </div>
)

export default ContentBlocks
