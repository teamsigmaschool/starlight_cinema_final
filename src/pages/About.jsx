// 🐞 BUG 3 (About page, file name case, only fails on Vercel): works on Windows and Mac, fails on Vercel.
//   The file is src/content/About.md (capital A). The import said ../content/about.md.
//   Windows and Mac ignore capital letters in file names, so it worked locally.
//   Vercel builds on Linux, which does not, so the build stopped with:
//     [UNRESOLVED_IMPORT] Could not resolve '../content/about.md?raw' in src/pages/About.jsx
//   Fix: write the name exactly as it is: ../content/About.md?raw
import aboutText from '../content/About.md?raw'

function About() {
  return (
    <section className="card">
      <h2>About Starlight Cinema</h2>
      <p className="about-text">{aboutText}</p>
    </section>
  )
}

export default About
