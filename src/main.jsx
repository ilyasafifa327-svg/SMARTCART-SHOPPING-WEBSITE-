import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import App from './App'
import ComparisonDrawer from './components/ComparisonDrawer'
import { CartProvider } from './context/CartContext'
import { store } from './redux/store'
import './styles/global.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <CartProvider>
          <App />
          <ComparisonDrawer />
        </CartProvider>
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
)
