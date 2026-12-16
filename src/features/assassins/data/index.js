import altair from './altair'
import ezio from './ezio'
import connor from './connor'
import aveline from './aveline'
import edward from './edward'
import adewale from './adewale'
import shay from './shay'
import arno from './arno'
import jacob from './jacob'
import evie from './evie'
import bayek from './bayek'
import aya from './aya'
import kassandra from './kassandra'
import eivor from './eivor'
import basim from './basim'
import yasuke from './yasuke'
import naoe from './naoe'
import lydia from './lydia'
import achilles from './achilles'
import almualim from './almualim'
import darius from './darius'
import giovanni from './giovanni'
import henry from './henry'
import hope from './hope'
import hytham from './hytham'
import kadar from './kadar'
import malik from './malik'
import liam from './liam'
import mario from './mario'
import mary from './mary'
import niccolo from './niccolo'
import pierre from './pierre'
import roshan from './roshan'
import tabai from './tabai'
import tahira from './tahira'
import yusuf from './yusuf'

export const assassins = [
  altair,
  ezio,
  connor,
  aveline,
  edward,
  adewale,
  shay,
  arno,
  jacob,
  evie,
  bayek,
  aya,
  kassandra,
  eivor,
  basim,
  yasuke,
  naoe,
  lydia,
  achilles,
  almualim,
  darius,
  giovanni,
  henry,
  hope,
  hytham,
  kadar,
  malik,
  liam,
  mario,
  mary,
  niccolo,
  pierre,
  roshan,
  tabai,
  tahira,
  yusuf,
]

export const getAssassinBySlug = (slug) => assassins.find((assassin) => assassin.hasDetail && assassin.slug === slug)
