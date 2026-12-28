import AssassinsList from '../features/assassins/AssassinsList'
import { templars } from '../features/templars/data'

const copy = {
  pageTitle: 'Templars',
  description: "The Templars of Assassin's Creed and the orders that came before them.",
  eyebrow: 'The Order',
  title: 'Know the Templars',
  intro: 'The other side of the war: Templar Grand Masters, their agents and the orders that came before them.',
  noun: 'Templars',
}

const TemplarsPage = () => <AssassinsList assassins={templars} basePath="/templars" copy={copy} />

export default TemplarsPage
