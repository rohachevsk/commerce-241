import { Route, Routes } from 'react-router'
import Layout from '../../widgets/layout/ui/Layout.tsx'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<h1>Home page</h1>} />
        <Route path="about" element={<h1>About</h1>} />
        <Route path="contact" element={<h1>Contact</h1>} />
        <Route path="catalog" element={<h1 lang="ru">Каталог</h1>} />
        <Route path="cart" element={<h1 lang="ru">Корзина</h1>} />
      </Route>
    </Routes>
  )
}

export default App
