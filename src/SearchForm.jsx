import { useGlobalContext } from './context'

function SearchForm() {
  const { setSearchValue } = useGlobalContext()

  const handleSubmit = (e) => {
    e.preventDefault()
    const search = e.target.elements.search.value
    
    if (!search) return
    setSearchValue(search)
  }

  return (
    <section>
      <h1 className="title">unsplash images</h1>
      <form className="search-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="search"
          placeholder="dog"
          className="form-input search-input"
        />
        <button type="submit" className="btn">
          search
        </button>
      </form>
    </section>
  )
}

export default SearchForm
