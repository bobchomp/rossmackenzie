export default function Home() {
  return (
    <>
      <main>
        <div className="quote-wrap">
          <span className="mark" aria-hidden="true">&ldquo;</span>
          <blockquote>
            Only one life, twill soon be past,<br />
            Only what&rsquo;s done for Christ will last.<br />
            And when I am dying, how happy, I&rsquo;ll be,<br />
            If the lamp of my life has been burned out for Thee.
          </blockquote>
          <cite>Charles Studd</cite>
        </div>
      </main>

      <footer>
        <a className="pill" href="mailto:info@rossmackenzie.co.uk">Email me</a>
        <span>Quotations are the property of their respective authors</span>
      </footer>
    </>
  );
}
