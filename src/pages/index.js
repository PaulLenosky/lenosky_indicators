import React from 'react';
import Layout from '@theme/Layout';
import styles from './index.module.css';
import Link from '@docusaurus/Link';

export default function Home() {
    return (
        <Layout title="Paul Lenosky indicators" description="Индикаторы нового поколения">
            <div className={styles.hero}>
                <div className={styles.stars}></div>
                <div className={styles.centerText}>
                    <h1 className={styles.title}>Paul Lenosky<br /><span>indicators</span></h1>
                    <Link className={styles.button} to="/docs/intro" >Go to documentation</Link>
                </div>
                <canvas id="space-canvas" className={styles.canvas}></canvas>
            </div>
        </Layout>
    );
}
