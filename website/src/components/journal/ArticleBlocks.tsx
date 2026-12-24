import type {JournalBlock} from '@/content/indus-journal';
import ArticleImage from './ArticleImage';
import EmbeddedVideo from './EmbeddedVideo';
import styles from './ImmersiveArticle.module.css';
export default function ArticleBlocks({blocks}:{blocks:JournalBlock[]}){
 return <>{blocks.map((b,i)=>{
  switch(b.type){
   case 'paragraph':return <p className={styles.prose} key={i}>{b.text}</p>;
   case 'heading':return <h3 key={i}>{b.text}</h3>;
   case 'quote':return <blockquote className={styles.articleQuote} key={i}>{b.text}</blockquote>;
   case 'image':return <ArticleImage key={i} photo={b}/>;
   case 'gallery':return <div className={styles.articleGallery} key={i}>{b.images.map((photo,j)=><ArticleImage key={j} photo={photo}/>)}</div>;
   case 'video':return <div key={i}>{b.description&&<p className={styles.prose}>{b.description}</p>}<EmbeddedVideo title={b.title} embed={b.embed} thumbnail={b.thumbnail} caption={b.caption}/></div>;
   case 'link':return <p className={styles.prose} key={i}><a href={b.href}>{b.text}</a></p>;
   case 'list':{const Tag=b.ordered?'ol':'ul';return <Tag key={i} className={styles.articleList}>{b.items.map((s,j)=><li key={j}>{s}</li>)}</Tag>}
   case 'table':return <div className={styles.tableScroll} key={i}><table><thead><tr>{b.rows[0].map((s,j)=><th scope="col" key={j}>{s}</th>)}</tr></thead><tbody>{b.rows.slice(1).map((r,j)=><tr key={j}>{r.map((s,k)=><td key={k}>{s}</td>)}</tr>)}</tbody></table></div>;
  }
 })}</>;
}
