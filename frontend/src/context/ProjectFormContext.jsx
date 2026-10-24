import { createContext } from 'react'

export const ProjectFormContext = createContext(() => {})

export function ProjectFormProvider({ children, value }) {
  return (
    <ProjectFormContext.Provider value={value}>
      {children}
    </ProjectFormContext.Provider>
  )
}

export { useOpenProjectForm } from '../hooks/useOpenProjectForm'
