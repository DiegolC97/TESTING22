import styles from './page.module.css';

export default function Home() {
  return (
    <div className={styles.container}>
      <main className={styles.main}>
        <h1 className={styles.title}>Welcome to TESTEST</h1>
        <p className={styles.description}>
          Get started by editing{' '}
          <code className={styles.code}>src/app/page.tsx</code>
        </p>
        <div className={styles.grid}>
          <a
            href="https://nextjs.org/docs"
            className={styles.card}
            target="_blank"
            rel="noopener noreferrer"
          >
            <h2>Documentation &rarr;</h2>
            <p>Find in-depth information about Next.js features and API.</p>
          </a>
          <a
            href="https://nextjs.org/learn"
            className={styles.card}
            target="_blank"
            rel="noopener noreferrer"
          >
            <h2>Learn &rarr;</h2>
            <p>Learn about Next.js in an interactive course with quizzes!</p>
          </a>
          <a
            href="https://vercel.com/templates?framework=next.js"
            className={styles.card}
            target="_blank"
            rel="noopener noreferrer"
          >
            <h2>Templates &rarr;</h2>
            <p>Explore starter templates for Next.js.</p>
          </a>
          <a
            href="https://vercel.com/new?utm_source=create-next-app"
            className={styles.card}
            target="_blank"
            rel="noopener noreferrer"
          >
            <h2>Deploy &rarr;</h2>
            <p>
              Instantly deploy your Next.js site to a shareable URL with
              Vercel.
            </p>
          </a>
        </div>
      </main>
    </div>
  );
}