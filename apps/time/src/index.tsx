import './index.css'

import React from 'react'
import ReactDOM from 'react-dom/client'

import App from './App'
import { postOpen } from '@sawt/game'

const root = ReactDOM.createRoot(
	document.getElementById('root') as HTMLElement,
)
root.render(
	<React.StrictMode>
		<App />
	</React.StrictMode>,
)

// one anonymous "the app was opened" to sada — module scope, not a React
// effect, so StrictMode's second mount can never count a visit twice
postOpen('time')
