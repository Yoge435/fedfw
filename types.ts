export type Course = {
  id: string
  code: string
  title: string
  credits: number
  schedule: { day: string, start: string, end: string }[]
}
