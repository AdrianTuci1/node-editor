import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import WorkflowView from './Views/WorkflowView.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <WorkflowView />
  </StrictMode>,
)
