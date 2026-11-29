
import {categoryEditorial} from '@/content/indus-editorial-research';
import styles from './CategoryEditorial.module.css';

export default function CategoryEditorial({kind}:{kind:string}){
 const data=categoryEditorial[kind];

 if(!data)return null;

 return (
  <section className={styles.section} aria-labelledby="editorial-heading">
   <div className={styles.wrap}>
    <p className={styles.eyebrow}>{data.eyebrow}</p>
    <h2 id="editorial-heading" data-indus-centered-title="true">
     {data.title} <span>{data.accent}</span>
    </h2>
    <div className={styles.articles}>
     {data.articles.map((article,i)=>(
      <article className={styles.article} key={article.title}>
       <span className={styles.number}>
        {String(i+1).padStart(2,'0')}
       </span>
       <h3>{article.title}</h3>
       <p>{article.text}</p>
       <a href={article.url} target="_blank" rel="noopener noreferrer">
        Read the original research: {article.source}
       </a>
      </article>
     ))}
    </div>
   </div>
  </section>
 );
}
