// import componenets
import Header from "./components/header.jsx"
import Entry from "./components/entry.jsx"

export default function app(){
  return (
    <>
      <Header/>
      <section className="section-container">
        <Entry/>
      </section>
    </>
  )
}