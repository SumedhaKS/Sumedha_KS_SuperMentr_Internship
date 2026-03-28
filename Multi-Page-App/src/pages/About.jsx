import './Page.css'

export default function About() {
  return (
    <div className="page">
      <div className="page-content">
        <h1>About</h1>
        <p>This app was built as part of an internship assignment to demonstrate multi-page navigation using React Router in a Vite-based React project.</p>
        <h2>Tech Stack</h2>
        <ul>
          <li>React 18</li>
          <li>React Router v6</li>
          <li>Vite</li>
          <li>Plain CSS</li>
        </ul>
      </div>
    </div>
  )
}
