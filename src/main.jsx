import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Auth0Provider } from '@auth0/auth0-react'


createRoot(document.getElementById('root')).render(
  <Auth0Provider
      domain="dev-zshnsw8ddullegfy.us.auth0.com"
      clientId="m76gacA776Hl3PgjUdxEcrQzfHcoy19Q"
      authorizationParams={{
        audience: "https://dev-zshnsw8ddullegfy.us.auth0.com/api/v2/",
        redirect_uri: window.location.origin
      }}
    >
    <App />
  </Auth0Provider>,
)
