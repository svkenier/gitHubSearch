import React from 'react'

export const useSearchUser = () => {

    const [search, setSearch] = React.useState('')

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearch(e.target.value)
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        console.log(search)
    }

  return{
    search,
    handleSearch,
    handleSubmit
  }
}
