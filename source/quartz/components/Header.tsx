import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { joinSegments, pathToRoot } from "../util/path"

const links = [
  { href: "https://leonardoferrisi.com/", label: "Home" },
  { href: "https://leonardoferrisi.com/#about", label: "About" },
  { href: "https://leonardoferrisi.com/#work", label: "Work" },
  { href: "https://leonardoferrisi.com/#contact", label: "Contact" },
  { href: "https://leonardoferrisi.com/manuscripts/", label: "Manuscripts" },
  { href: "https://github.com/LeonardoFerrisi", label: "Github" },
  { href: "https://www.linkedin.com/in/leonardo-ferrisi/", label: "LinkedIn" },
]

const Header: QuartzComponent = ({ fileData, children }: QuartzComponentProps) => {
  const baseDir = pathToRoot(fileData.slug!)
  return (
    <header id="header">
      <div class="header-container">
        <a href="https://leonardoferrisi.com/" class="logo" data-router-ignore>
          <img src={joinSegments(baseDir, "static/logo.webp")} alt="Leonardo Ferrisi" />
        </a>
        <nav class="navbar">
          <ul>
            {links.map(({ href, label }) => (
              <li>
                <a href={href} data-router-ignore>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        {children}
      </div>
    </header>
  )
}

Header.css = `
#header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 997;
  background: rgba(0, 0, 0, 0.9);
  padding: 12px 0;
}

@media (min-width: 801px) {
  .page > #quartz-body .sidebar.left {
    padding-top: 8rem !important;
  }

  .page > #quartz-body .page-header {
    margin-top: 8rem !important;
  }
}

@media (min-width: 1201px) {
  .page > #quartz-body .sidebar.right {
    padding-top: 8rem !important;
  }
}

#header .header-container {
  max-width: 1320px;
  margin: 0 auto;
  padding: 0 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
}

#header .logo img {
  max-height: 40px;
  width: auto;
  display: block;
}

#header .navbar ul {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1.75rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

#header .navbar a {
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 0.4px;
  text-transform: uppercase;
  text-decoration: none;
  position: relative;
}

#header .navbar a:hover {
  color: #fff !important;
}

#header .navbar a::before {
  content: "";
  position: absolute;
  height: 2px;
  bottom: -6px;
  left: 0;
  width: 0;
  background-color: #fff;
  visibility: hidden;
  transition: all 0.3s ease-in-out;
}

#header .navbar a:hover::before {
  visibility: visible;
  width: 80%;
}

@media (max-width: 800px) {
  #quartz-body {
    padding-top: 4.5rem !important;
  }
  #header .navbar ul {
    gap: 0.75rem;
  }
  #header .navbar a {
    font-size: 13px;
  }
}
`

export default (() => Header) satisfies QuartzComponentConstructor
