import React from 'react'
import { useGlobalContext } from './context'
import { useQuery } from '@tanstack/react-query'
import customFetch from './utils'

function Gallery() {
  const { searchValue } = useGlobalContext()

  const { data, isLoading, isError } = useQuery({
    queryKey: ['images', searchValue], // Unique key for caching
    queryFn: () =>
      customFetch
        .get(
          `/search/photos?query=${searchValue}&client_id=${
            import.meta.env.VITE_API_KEY
          }`
        )
        .then((res) => res.data),
  })

  if (isLoading) {
    return (
      <p
        style={{
          marginTop: '1rem',
          display: 'flex',
          justifySelf: 'center',
          alignSelf: 'center',
        }}
      >
        Loading...
      </p>
    )
  }

  if (isError) {
    return (
      <p
        style={{
          marginTop: '1rem',
          display: 'flex',
          justifySelf: 'center',
          alignSelf: 'center',
        }}
      >
        An error has occurred...
      </p>
    )
  }

  if (data.results.length < 1) {
    <p
        style={{
          marginTop: '1rem',
          display: 'flex',
          justifySelf: 'center',
          alignSelf: 'center',
        }}
      >
        No results found...
      </p>
    
  }

  return (
    <section className="image-container">
      {data?.results?.map((image) => {
        const { id, urls, alt_description } = image
        return <img key={id} src={urls?.regular} alt={alt_description} className='img'/>
      })}
      {/* <ul>
      {data?.results?.map((image) => {
        const {id,urls, alt_description} = image
        return <li key={id} >
          <img src={urls?.regular} alt={alt_description}/>
        </li>
      })}
    </ul> */}
    </section>
  )
}

export default Gallery
