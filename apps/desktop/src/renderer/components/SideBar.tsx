import { Button, Drawer } from '@mui/material'
import { useState } from 'react'
import { useTranslation } from '@refinedev/core'

const SideBar = () => {
  const { translate , getLocale , changeLocale  } = useTranslation()
  const [locale, setLocale] = useState(getLocale())
  const switchLang = async (lang: string) => {
    await changeLocale(lang)
    setLocale(getLocale())
  }
  return (
    <>
      <Drawer
        anchor="left"
        open={true}
        variant='permanent'
        className='w-32'
      >
        <div>Current locale: {locale}</div>
        <div>{translate('welcome')}</div>
        <Button onClick={() => switchLang("en")}>English</Button>
        <Button onClick={() => switchLang("mm")}>Myanmar</Button>
      </Drawer>
    </>
  )
}

export default SideBar
