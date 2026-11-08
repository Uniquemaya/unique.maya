// Merges language-independent media (lib/assets.js) with the per-language
// copy (lib/i18n/translations.js) by `slug`, so section components can keep
// mapping over one flat, already-bilingual array.
import { photoProjectsMedia, individualVideosMedia, videoCollectionsMedia, servicesMedia } from '../assets.js'
import { dictionaries } from './translations.js'

export function getPhotoProjects(lang) {
  const copy = dictionaries[lang].portfolio.projects
  return photoProjectsMedia.map((media) => ({ ...media, ...copy[media.slug] }))
}

export function getIndividualVideos(lang) {
  const copy = dictionaries[lang].individualVideos.items
  return individualVideosMedia.map((media) => ({ ...media, ...copy[media.slug] }))
}

export function getVideoCollections(lang) {
  const copy = dictionaries[lang].videoCollections.collections
  return videoCollectionsMedia.map((media) => ({ ...media, ...copy[media.slug] }))
}

export function getServices(lang) {
  const copy = dictionaries[lang].services.items
  return servicesMedia.map((media) => ({ ...media, ...copy[media.slug] }))
}
