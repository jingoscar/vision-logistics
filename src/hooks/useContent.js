import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import {
  DEFAULT_NOTICES,
  DEFAULT_SCHEDULES,
  DEFAULT_CONTACT,
  DEFAULT_DIRECTORY,
} from '../content/defaults'

/* ── Row → component-shape mappers (snake_case DB → camelCase UI) ── */

export function mapNotice(row) {
  return {
    id: row.id,
    date: row.date,
    category: row.category,
    categoryColor: row.category_color,
    title: row.title,
    body: row.body,
    urgent: row.urgent,
    published: row.published,
  }
}

export function mapSchedule(row) {
  const images =
    Array.isArray(row.images) && row.images.length > 0
      ? row.images.filter(Boolean)
      : row.file_url
        ? [row.file_url]
        : []
  return {
    id: row.id,
    title: row.title,
    desc: row.description,
    images,
    file: images[0] || row.file_url || '',
    tag: row.tag,
    tagColor: row.tag_color,
  }
}

export function mapContact(row) {
  return {
    address: row.address,
    phone: row.phone,
    phoneLabel: row.phone_label,
    phoneHref: row.phone_href,
    email: row.email,
    whatsappNumber: row.whatsapp_number,
    officeHours: row.office_hours,
    warehouseHours: row.warehouse_hours,
    facebookUrl: row.facebook_url,
  }
}

/* Contact directory: departments (with nested people) → grid/WhatsApp shape. */
export function mapDirectory(rows) {
  return rows.map((d) => ({
    id: d.id,
    dept: d.name,
    greeting: d.greeting || '',
    people: (d.contact_people || []).map((p) => ({
      id: p.id,
      name: p.name,
      phone: p.phone || '',
      email: p.email || '',
      wa: p.whatsapp || null,
    })),
  }))
}

/**
 * Public notices — only published rows, newest first.
 * Falls back to the built-in defaults when Supabase is not configured
 * or the request fails.
 */
export function useNotices() {
  const [notices, setNotices] = useState(DEFAULT_NOTICES)
  const [loading, setLoading] = useState(Boolean(supabase))

  useEffect(() => {
    if (!supabase) return
    let active = true
    ;(async () => {
      const { data, error } = await supabase
        .from('notices')
        .select('*')
        .eq('published', true)
        .order('date', { ascending: false })
      if (!active) return
      if (!error && data) setNotices(data.map(mapNotice))
      setLoading(false)
    })()
    return () => {
      active = false
    }
  }, [])

  return { notices, loading }
}

export function useSchedules() {
  const [schedules, setSchedules] = useState(DEFAULT_SCHEDULES)
  const [loading, setLoading] = useState(Boolean(supabase))

  useEffect(() => {
    if (!supabase) return
    let active = true
    ;(async () => {
      const { data, error } = await supabase
        .from('schedules')
        .select('*')
        .order('sort_order', { ascending: true })
      if (!active) return
      if (!error && data) setSchedules(data.map(mapSchedule))
      setLoading(false)
    })()
    return () => {
      active = false
    }
  }, [])

  return { schedules, loading }
}

export function useContact() {
  const [contact, setContact] = useState(DEFAULT_CONTACT)
  const [loading, setLoading] = useState(Boolean(supabase))

  useEffect(() => {
    if (!supabase) return
    let active = true
    ;(async () => {
      const { data, error } = await supabase
        .from('contact_details')
        .select('*')
        .eq('id', 1)
        .single()
      if (!active) return
      if (!error && data) setContact(mapContact(data))
      setLoading(false)
    })()
    return () => {
      active = false
    }
  }, [])

  return { contact, loading }
}

export function useContactDirectory() {
  const [directory, setDirectory] = useState(DEFAULT_DIRECTORY)
  const [loading, setLoading] = useState(Boolean(supabase))

  useEffect(() => {
    if (!supabase) return
    let active = true
    ;(async () => {
      const { data, error } = await supabase
        .from('contact_departments')
        .select('*, contact_people(*)')
        .order('sort_order', { ascending: true })
        .order('sort_order', { foreignTable: 'contact_people', ascending: true })
      if (!active) return
      if (!error && data) setDirectory(mapDirectory(data))
      setLoading(false)
    })()
    return () => {
      active = false
    }
  }, [])

  return { directory, loading }
}
