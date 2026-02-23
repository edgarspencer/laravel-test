import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import BlogCard from '~/components/BlogCard.vue'

const mockBlog = {
  id: 1,
  title: 'Test Blog Title',
  content: 'This is the content of the test blog post.',
  created_at: '2026-01-15T10:00:00.000000Z',
  updated_at: '2026-01-15T12:00:00.000000Z',
}

describe('BlogCard', () => {
  it('renders the blog title', () => {
    const wrapper = mount(BlogCard, {
      props: { blog: mockBlog },
      global: {
        stubs: { NuxtLink: { template: '<a><slot /></a>' } },
      },
    })

    expect(wrapper.text()).toContain('Test Blog Title')
  })

  it('renders a link to the blog detail page', () => {
    const wrapper = mount(BlogCard, {
      props: { blog: mockBlog },
      global: {
        stubs: {
          NuxtLink: {
            props: ['to'],
            template: '<a :href="to"><slot /></a>',
          },
        },
      },
    })

    const link = wrapper.find('a')
    expect(link.attributes('href')).toBe('/blogs/1')
  })

  it('truncates long content at 150 characters', () => {
    const longContent = 'A'.repeat(200)
    const wrapper = mount(BlogCard, {
      props: {
        blog: { ...mockBlog, content: longContent },
      },
      global: {
        stubs: { NuxtLink: { template: '<a><slot /></a>' } },
      },
    })

    const paragraph = wrapper.find('p')
    expect(paragraph.text()).toHaveLength(153) // 150 chars + "..."
  })

  it('does not truncate short content', () => {
    const shortContent = 'Short post'
    const wrapper = mount(BlogCard, {
      props: {
        blog: { ...mockBlog, content: shortContent },
      },
      global: {
        stubs: { NuxtLink: { template: '<a><slot /></a>' } },
      },
    })

    const paragraph = wrapper.find('p')
    expect(paragraph.text()).toBe('Short post')
  })

  it('displays the formatted creation date', () => {
    const wrapper = mount(BlogCard, {
      props: { blog: mockBlog },
      global: {
        stubs: { NuxtLink: { template: '<a><slot /></a>' } },
      },
    })

    expect(wrapper.find('small').exists()).toBe(true)
  })

  it('uses article element as root', () => {
    const wrapper = mount(BlogCard, {
      props: { blog: mockBlog },
      global: {
        stubs: { NuxtLink: { template: '<a><slot /></a>' } },
      },
    })

    expect(wrapper.find('article').exists()).toBe(true)
  })
})
