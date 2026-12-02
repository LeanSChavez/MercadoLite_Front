import { useEffect } from "react"

export const useOnInit = (initialCallback: () => void) => {
  // biome-ignore lint/correctness/useExhaustiveDependencies: It's only meant to run once
  useEffect(() => {
    initialCallback()
  }, [])
}

export const safe = async <T,>(task: () => Promise<T>): Promise<T | undefined> => {
  try{
    return await task()
  } catch (error: unknown){
      console.error("Error de operacion ", error)
  }
}

