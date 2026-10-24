import { useContext } from 'react'
import { ProjectFormContext } from '../context/ProjectFormContext'

export function useOpenProjectForm() {
  return useContext(ProjectFormContext)
}

export default useOpenProjectForm
