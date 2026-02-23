import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import BlogDetail from '~/components/BlogDetail.vue'

const mockBlog = {
  id: 1,
  title: 'Test Blog Title',
  content: 'Full blog content here.\n\nWith multiple paragraphs.',
  created_at: '2026-01-15T10:00:00.000000Z',
  updated_at: '2026-02-20T14:30:00.000000Z',
}

describe('BlogDetail', () => {
  it('renders the blog title in an h1', () => {
    const wrapper = mount(BlogDetail, {
      props: { blog: mockBlog },
    })

    expect(wrapper.find('h1').text()).toBe('Test Blog Title')
  })

  it('renders the full blog content', () => {
    const wrapper = mount(BlogDetail, {
      props: { blog: mockBlog },
    })

    expect(wrapper.text()).toContain('Full blog content here.')
    expect(wrapper.text()).toContain('With multiple paragraphs.')
  })

  it('displays created and updated dates', () => {
    const wrapper = mount(BlogDetail, {
      props: { blog: mockBlog },
    })

    const small = wrapper.find('small')
    expect(small.exists()).toBe(true)
    expect(small.text()).toContain('Created:')
    expect(small.text()).toContain('Updated:')
  })

  it('uses article element as root', () => {
    const wrapper = mount(BlogDetail, {
      props: { blog: mockBlog },
    })

    expect(wrapper.find('article').exists()).toBe(true)
  })

  it('preserves whitespace in content', () => {
    const wrapper = mount(BlogDetail, {
      props: { blog: mockBlog },
    })

    const contentP = wrapper.find('p')
    expect(contentP.attributes('style')).toContain('white-space: pre-wrap')
  })
})
