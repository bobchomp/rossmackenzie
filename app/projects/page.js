import Link from 'next/link';

export const metadata = {
  title: 'My Projects — rossmackenzie.co.uk',
  description: 'A list of projects by Ross Mackenzie.',
};

export default function Projects() {
  return (
    <main>
      <div className="projects-wrap">
        <h1>My Projects</h1>
        <p>A full list of projects is coming soon.</p>
        <Link className="back-home" href="/">&larr; Back home</Link>
      </div>
    </main>
  );
}
